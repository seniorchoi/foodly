//
//  APIService.swift
//  foodlyFrontend
//
//  Created by Claude Code on 10/5/25.
//

import Foundation
import UIKit

enum APIError: Error {
    case invalidURL
    case networkError(Error)
    case invalidResponse
    case decodingError(Error)
    case serverError(String)

    var localizedDescription: String {
        switch self {
        case .invalidURL:
            return "잘못된 URL입니다"
        case .networkError(let error):
            return "네트워크 오류: \(error.localizedDescription)"
        case .invalidResponse:
            return "서버 응답이 올바르지 않습니다"
        case .decodingError(let error):
            return "데이터 처리 오류: \(error.localizedDescription)"
        case .serverError(let message):
            return message
        }
    }
}

class APIService {
    static let shared = APIService()

    private let baseURL = "https://159c2a058c8d.ngrok-free.app/api"
    private let session: URLSession

    private init() {
        let configuration = URLSessionConfiguration.default
        configuration.timeoutIntervalForRequest = 30
        configuration.timeoutIntervalForResource = 60
        // Add ngrok bypass header
        configuration.httpAdditionalHeaders = [
            "ngrok-skip-browser-warning": "true"
        ]
        self.session = URLSession(configuration: configuration)
    }

    // MARK: - Upload Image

    func uploadImage(_ image: UIImage) async throws -> FoodAnalysisResponse {
        guard let url = URL(string: "\(baseURL)/upload") else {
            throw APIError.invalidURL
        }

        // Compress image to JPEG
        guard let imageData = image.jpegData(compressionQuality: 0.8) else {
            throw APIError.serverError("이미지를 압축할 수 없습니다")
        }

        // Create multipart form data
        let boundary = UUID().uuidString
        var request = URLRequest(url: url)
        request.httpMethod = "POST"
        request.setValue("multipart/form-data; boundary=\(boundary)", forHTTPHeaderField: "Content-Type")

        var body = Data()

        // Add image data
        body.append("--\(boundary)\r\n".data(using: .utf8)!)
        body.append("Content-Disposition: form-data; name=\"image\"; filename=\"food.jpg\"\r\n".data(using: .utf8)!)
        body.append("Content-Type: image/jpeg\r\n\r\n".data(using: .utf8)!)
        body.append(imageData)
        body.append("\r\n".data(using: .utf8)!)
        body.append("--\(boundary)--\r\n".data(using: .utf8)!)

        request.httpBody = body

        do {
            let (data, response) = try await session.data(for: request)

            guard let httpResponse = response as? HTTPURLResponse else {
                throw APIError.invalidResponse
            }

            if httpResponse.statusCode != 200 {
                if let errorDict = try? JSONDecoder().decode([String: String].self, from: data),
                   let errorMessage = errorDict["error"] {
                    throw APIError.serverError(errorMessage)
                }
                throw APIError.serverError("서버 오류가 발생했습니다")
            }

            let result = try JSONDecoder().decode(FoodAnalysisResponse.self, from: data)
            return result

        } catch let error as APIError {
            throw error
        } catch let error as DecodingError {
            throw APIError.decodingError(error)
        } catch {
            throw APIError.networkError(error)
        }
    }

    // MARK: - Food Entries

    func createEntry(userId: Int, analysisResult: FoodAnalysisResponse) async throws -> FoodEntry {
        guard let url = URL(string: "\(baseURL)/entries") else {
            throw APIError.invalidURL
        }

        let requestBody: [String: Any] = [
            "user_id": userId,
            "image_url": analysisResult.imageUrl,
            "food_name_kr": analysisResult.foodNameKr,
            "calories": analysisResult.calories,
            "protein": analysisResult.protein,
            "carbs": analysisResult.carbs,
            "fats": analysisResult.fats
        ]

        var request = URLRequest(url: url)
        request.httpMethod = "POST"
        request.setValue("application/json", forHTTPHeaderField: "Content-Type")
        request.httpBody = try JSONSerialization.data(withJSONObject: requestBody)

        return try await performRequest(request)
    }

    func getEntries(userId: Int, limit: Int = 50) async throws -> [FoodEntry] {
        guard let url = URL(string: "\(baseURL)/entries?user_id=\(userId)&limit=\(limit)") else {
            throw APIError.invalidURL
        }

        var request = URLRequest(url: url)
        request.httpMethod = "GET"

        return try await performRequest(request)
    }

    func getEntriesByDate(userId: Int, date: Date) async throws -> [FoodEntry] {
        let dateFormatter = DateFormatter()
        dateFormatter.dateFormat = "yyyy-MM-dd"
        let dateString = dateFormatter.string(from: date)

        guard let url = URL(string: "\(baseURL)/entries/\(dateString)?user_id=\(userId)") else {
            throw APIError.invalidURL
        }

        var request = URLRequest(url: url)
        request.httpMethod = "GET"

        return try await performRequest(request)
    }

    func deleteEntry(id: Int) async throws {
        guard let url = URL(string: "\(baseURL)/entries/\(id)") else {
            throw APIError.invalidURL
        }

        var request = URLRequest(url: url)
        request.httpMethod = "DELETE"

        let (_, response) = try await session.data(for: request)

        guard let httpResponse = response as? HTTPURLResponse,
              httpResponse.statusCode == 200 else {
            throw APIError.invalidResponse
        }
    }

    // MARK: - Helper Methods

    private func performRequest<T: Decodable>(_ request: URLRequest) async throws -> T {
        do {
            let (data, response) = try await session.data(for: request)

            guard let httpResponse = response as? HTTPURLResponse else {
                throw APIError.invalidResponse
            }

            if httpResponse.statusCode != 200 && httpResponse.statusCode != 201 {
                if let errorDict = try? JSONDecoder().decode([String: String].self, from: data),
                   let errorMessage = errorDict["error"] {
                    throw APIError.serverError(errorMessage)
                }
                throw APIError.serverError("서버 오류가 발생했습니다")
            }

            let result = try JSONDecoder().decode(T.self, from: data)
            return result

        } catch let error as APIError {
            throw error
        } catch let error as DecodingError {
            throw APIError.decodingError(error)
        } catch {
            throw APIError.networkError(error)
        }
    }
}
