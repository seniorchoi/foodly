//
//  CameraView.swift
//  foodlyFrontend
//
//  Created by Claude Code on 10/5/25.
//

import SwiftUI
import PhotosUI

struct CameraView: View {
    @State private var selectedImage: UIImage?
    @State private var showingImagePicker = false
    @State private var isAnalyzing = false
    @State private var analysisResult: FoodAnalysisResponse?
    @State private var errorMessage: String?
    @State private var showingSuccess = false

    var body: some View {
        NavigationView {
            ZStack {
                if let image = selectedImage {
                    imagePreviewView(image)
                } else {
                    placeholderView
                }

                if isAnalyzing {
                    analysingOverlay
                }
            }
            .navigationTitle("음식 추가")
            .sheet(isPresented: $showingImagePicker) {
                ImagePicker(image: $selectedImage)
            }
            .alert("오류", isPresented: .constant(errorMessage != nil)) {
                Button("확인") {
                    errorMessage = nil
                }
            } message: {
                Text(errorMessage ?? "")
            }
            .alert("저장 완료", isPresented: $showingSuccess) {
                Button("확인") {
                    selectedImage = nil
                    analysisResult = nil
                }
            } message: {
                Text("음식이 성공적으로 기록되었습니다")
            }
        }
    }

    private var placeholderView: some View {
        VStack(spacing: 24) {
            Image(systemName: "camera.fill")
                .font(.system(size: 80))
                .foregroundColor(.orange)

            Text("음식 사진 촬영하기")
                .font(.title2)
                .fontWeight(.semibold)

            Text("사진을 촬영하거나 갤러리에서 선택하세요")
                .font(.subheadline)
                .foregroundColor(.secondary)
                .multilineTextAlignment(.center)

            Button(action: {
                showingImagePicker = true
            }) {
                Label("사진 선택", systemImage: "photo.on.rectangle")
                    .font(.headline)
                    .foregroundColor(.white)
                    .padding()
                    .background(Color.orange)
                    .cornerRadius(12)
            }
        }
        .padding()
    }

    private func imagePreviewView(_ image: UIImage) -> some View {
        VStack(spacing: 20) {
            Image(uiImage: image)
                .resizable()
                .scaledToFit()
                .cornerRadius(12)
                .padding()

            if let result = analysisResult {
                resultCard(result)
            }

            HStack(spacing: 16) {
                if analysisResult == nil {
                    Button("다시 선택") {
                        selectedImage = nil
                    }
                    .buttonStyle(.bordered)

                    Button("분석하기") {
                        Task { await analyzeImage(image) }
                    }
                    .buttonStyle(.borderedProminent)
                    .tint(.orange)
                } else {
                    Button("취소") {
                        selectedImage = nil
                        analysisResult = nil
                    }
                    .buttonStyle(.bordered)

                    Button("저장") {
                        Task { await saveEntry() }
                    }
                    .buttonStyle(.borderedProminent)
                    .tint(.orange)
                }
            }
            .padding()
        }
    }

    private func resultCard(_ result: FoodAnalysisResponse) -> some View {
        VStack(alignment: .leading, spacing: 12) {
            Text(result.foodNameKr)
                .font(.title2)
                .fontWeight(.bold)

            HStack {
                VStack(alignment: .leading, spacing: 8) {
                    HStack {
                        Text("칼로리:")
                            .foregroundColor(.secondary)
                        Text("\(result.calories.toKoreanString()) kcal")
                            .fontWeight(.semibold)
                    }

                    HStack {
                        Text("단백질:")
                            .foregroundColor(.secondary)
                        Text("\(result.protein.toKoreanString())g")
                    }

                    HStack {
                        Text("탄수화물:")
                            .foregroundColor(.secondary)
                        Text("\(result.carbs.toKoreanString())g")
                    }

                    HStack {
                        Text("지방:")
                            .foregroundColor(.secondary)
                        Text("\(result.fats.toKoreanString())g")
                    }
                }
                Spacer()
            }
        }
        .padding()
        .background(Color(.systemGray6))
        .cornerRadius(12)
        .padding(.horizontal)
    }

    private var analysingOverlay: some View {
        ZStack {
            Color.black.opacity(0.4)
                .ignoresSafeArea()

            VStack(spacing: 16) {
                ProgressView()
                    .scaleEffect(1.5)
                    .tint(.white)

                Text("AI가 음식을 분석 중입니다...")
                    .font(.headline)
                    .foregroundColor(.white)
            }
            .padding(32)
            .background(Color(.systemGray5))
            .cornerRadius(16)
        }
    }

    private func analyzeImage(_ image: UIImage) async {
        // Haptic feedback when starting analysis
        let generator = UIImpactFeedbackGenerator(style: .medium)
        generator.impactOccurred()

        isAnalyzing = true
        defer { isAnalyzing = false }

        do {
            let result = try await APIService.shared.uploadImage(image)
            analysisResult = result

            // Success haptic
            let successGenerator = UINotificationFeedbackGenerator()
            successGenerator.notificationOccurred(.success)
        } catch {
            // Error haptic
            let errorGenerator = UINotificationFeedbackGenerator()
            errorGenerator.notificationOccurred(.error)
            errorMessage = (error as? APIError)?.localizedDescription ?? error.localizedDescription
        }
    }

    private func saveEntry() async {
        guard let result = analysisResult else { return }

        isAnalyzing = true
        defer { isAnalyzing = false }

        do {
            _ = try await APIService.shared.createEntry(userId: User.mock.id, analysisResult: result)

            // Success haptic
            let generator = UINotificationFeedbackGenerator()
            generator.notificationOccurred(.success)

            showingSuccess = true
        } catch {
            // Error haptic
            let errorGenerator = UINotificationFeedbackGenerator()
            errorGenerator.notificationOccurred(.error)
            errorMessage = (error as? APIError)?.localizedDescription ?? error.localizedDescription
        }
    }
}

// Simple Image Picker
struct ImagePicker: UIViewControllerRepresentable {
    @Binding var image: UIImage?
    @Environment(\.presentationMode) var presentationMode

    func makeUIViewController(context: Context) -> UIImagePickerController {
        let picker = UIImagePickerController()
        picker.delegate = context.coordinator
        picker.sourceType = .photoLibrary
        return picker
    }

    func updateUIViewController(_ uiViewController: UIImagePickerController, context: Context) {}

    func makeCoordinator() -> Coordinator {
        Coordinator(self)
    }

    class Coordinator: NSObject, UIImagePickerControllerDelegate, UINavigationControllerDelegate {
        let parent: ImagePicker

        init(_ parent: ImagePicker) {
            self.parent = parent
        }

        func imagePickerController(_ picker: UIImagePickerController, didFinishPickingMediaWithInfo info: [UIImagePickerController.InfoKey: Any]) {
            if let image = info[.originalImage] as? UIImage {
                parent.image = image
            }
            parent.presentationMode.wrappedValue.dismiss()
        }

        func imagePickerControllerDidCancel(_ picker: UIImagePickerController) {
            parent.presentationMode.wrappedValue.dismiss()
        }
    }
}

#Preview {
    CameraView()
}
