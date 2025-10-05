//
//  ImageLoader.swift
//  foodlyFrontend
//
//  Created by Claude Code on 10/5/25.
//

import Foundation
import UIKit
import SwiftUI

class ImageLoader: ObservableObject {
    @Published var image: UIImage?
    @Published var isLoading = false

    private let cache = NSCache<NSString, UIImage>()
    private let baseURL = "https://6111049af4e3.ngrok-free.app"

    func loadImage(from urlString: String) async {
        // Check cache first
        let cacheKey = urlString as NSString
        if let cachedImage = cache.object(forKey: cacheKey) {
            await MainActor.run {
                self.image = cachedImage
            }
            return
        }

        await MainActor.run {
            self.isLoading = true
        }

        defer {
            Task { @MainActor in
                self.isLoading = false
            }
        }

        // Construct full URL
        let fullURLString: String
        if urlString.hasPrefix("http") {
            fullURLString = urlString
        } else {
            fullURLString = baseURL + urlString
        }

        guard let url = URL(string: fullURLString) else {
            return
        }

        do {
            var request = URLRequest(url: url)
            request.setValue("true", forHTTPHeaderField: "ngrok-skip-browser-warning")

            let (data, _) = try await URLSession.shared.data(for: request)

            if let loadedImage = UIImage(data: data) {
                // Cache the image
                cache.setObject(loadedImage, forKey: cacheKey)

                await MainActor.run {
                    self.image = loadedImage
                }
            }
        } catch {
            print("Error loading image: \(error)")
        }
    }
}

struct RemoteImage: View {
    let urlString: String
    @StateObject private var loader = ImageLoader()

    var body: some View {
        Group {
            if let image = loader.image {
                Image(uiImage: image)
                    .resizable()
            } else if loader.isLoading {
                ZStack {
                    Color.gray.opacity(0.2)
                    ProgressView()
                }
            } else {
                ZStack {
                    Color.gray.opacity(0.2)
                    Image(systemName: "photo")
                        .font(.system(size: 40))
                        .foregroundColor(.gray)
                }
            }
        }
        .task {
            await loader.loadImage(from: urlString)
        }
    }
}
