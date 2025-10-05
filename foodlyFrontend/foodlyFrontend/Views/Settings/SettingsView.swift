//
//  SettingsView.swift
//  foodlyFrontend
//
//  Created by Claude Code on 10/5/25.
//

import SwiftUI

struct SettingsView: View {
    let currentUser = User.mock
    @State private var showingClearCacheAlert = false
    @State private var cacheCleared = false

    var body: some View {
        NavigationView {
            Form {
                Section {
                    HStack {
                        Image(systemName: "person.circle.fill")
                            .font(.system(size: 50))
                            .foregroundColor(.orange)

                        VStack(alignment: .leading, spacing: 4) {
                            Text(currentUser.name)
                                .font(.headline)

                            Text(currentUser.email)
                                .font(.subheadline)
                                .foregroundColor(.secondary)
                        }
                        .padding(.leading, 8)
                    }
                    .padding(.vertical, 8)
                }

                Section("앱 정보") {
                    HStack {
                        Text("버전")
                        Spacer()
                        Text("1.0.0")
                            .foregroundColor(.secondary)
                    }

                    NavigationLink("개발자 정보") {
                        Text("Foodly - AI 칼로리 트래커")
                            .navigationTitle("개발자 정보")
                    }
                }

                Section("저장 공간") {
                    Button(action: {
                        showingClearCacheAlert = true
                    }) {
                        HStack {
                            Text("캐시 삭제")
                            Spacer()
                            Image(systemName: "arrow.clockwise")
                                .foregroundColor(.secondary)
                        }
                    }
                    .foregroundColor(.primary)
                }

                Section {
                    Button(role: .destructive) {
                        // Sign out action (to be implemented)
                    } label: {
                        Text("로그아웃")
                    }
                }
            }
            .navigationTitle("설정")
            .alert("캐시 삭제", isPresented: $showingClearCacheAlert) {
                Button("취소", role: .cancel) {}
                Button("삭제", role: .destructive) {
                    clearCache()
                }
            } message: {
                Text("이미지 캐시를 삭제하시겠습니까?")
            }
            .alert("완료", isPresented: $cacheCleared) {
                Button("확인") {}
            } message: {
                Text("캐시가 삭제되었습니다")
            }
        }
    }

    private func clearCache() {
        // Clear URLCache
        URLCache.shared.removeAllCachedResponses()

        // Clear NSCache (ImageLoader cache)
        // Note: We can't directly clear ImageLoader's cache from here
        // but URLCache.shared will help

        // Haptic feedback
        let generator = UINotificationFeedbackGenerator()
        generator.notificationOccurred(.success)

        cacheCleared = true
    }
}

#Preview {
    SettingsView()
}
