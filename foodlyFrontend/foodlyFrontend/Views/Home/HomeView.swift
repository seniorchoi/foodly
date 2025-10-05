//
//  HomeView.swift
//  foodlyFrontend
//
//  Created by Claude Code on 10/5/25.
//

import SwiftUI

struct HomeView: View {
    @State private var entries: [FoodEntry] = []
    @State private var isLoading = false
    @State private var errorMessage: String?
    @State private var entryToDelete: FoodEntry?
    @State private var showDeleteConfirmation = false

    // Group entries by date
    private var groupedEntries: [Date: [FoodEntry]] {
        Dictionary(grouping: entries) { entry in
            entry.date.startOfDay
        }
    }

    private var sortedDates: [Date] {
        groupedEntries.keys.sorted(by: >)
    }

    var body: some View {
        NavigationView {
            ZStack {
                if entries.isEmpty && !isLoading {
                    emptyStateView
                } else {
                    ScrollView {
                        LazyVStack(spacing: 20) {
                            ForEach(sortedDates, id: \.self) { date in
                                VStack(alignment: .leading, spacing: 12) {
                                    // Date header
                                    Text(date.toKoreanDateString())
                                        .font(.headline)
                                        .foregroundColor(.primary)
                                        .padding(.horizontal)

                                    // Entries for this date
                                    ForEach(groupedEntries[date] ?? []) { entry in
                                        FoodEntryCard(entry: entry)
                                            .padding(.horizontal)
                                            .swipeActions(edge: .trailing, allowsFullSwipe: true) {
                                                Button(role: .destructive) {
                                                    entryToDelete = entry
                                                    showDeleteConfirmation = true
                                                } label: {
                                                    Label("삭제", systemImage: "trash")
                                                }
                                            }
                                    }
                                }
                            }
                        }
                        .padding(.vertical)
                    }
                    .refreshable {
                        await loadEntries()
                    }
                }

                if isLoading {
                    ProgressView("로딩 중...")
                }
            }
            .navigationTitle("푸들리")
            .toolbar {
                ToolbarItem(placement: .navigationBarTrailing) {
                    Button(action: {
                        Task { await loadEntries() }
                    }) {
                        Image(systemName: "arrow.clockwise")
                    }
                }
            }
            .task {
                await loadEntries()
            }
            .alert("오류", isPresented: .constant(errorMessage != nil)) {
                Button("확인") {
                    errorMessage = nil
                }
            } message: {
                Text(errorMessage ?? "")
            }
            .alert("삭제 확인", isPresented: $showDeleteConfirmation) {
                Button("취소", role: .cancel) {
                    entryToDelete = nil
                }
                Button("삭제", role: .destructive) {
                    if let entry = entryToDelete {
                        Task { await deleteEntry(entry) }
                    }
                }
            } message: {
                Text("이 음식 기록을 삭제하시겠습니까?")
            }
        }
    }

    private var emptyStateView: some View {
        VStack(spacing: 16) {
            Image(systemName: "photo.on.rectangle.angled")
                .font(.system(size: 60))
                .foregroundColor(.gray)

            Text("아직 기록이 없습니다")
                .font(.title3)
                .foregroundColor(.secondary)

            Text("+ 버튼을 눌러 첫 식사를 기록해보세요")
                .font(.subheadline)
                .foregroundColor(.secondary)
        }
    }

    private func loadEntries() async {
        isLoading = true
        defer { isLoading = false }

        do {
            // Using mock user for now
            entries = try await APIService.shared.getEntries(userId: User.mock.id)
        } catch {
            errorMessage = error.localizedDescription
        }
    }

    private func deleteEntry(_ entry: FoodEntry) async {
        do {
            // Add haptic feedback
            let generator = UINotificationFeedbackGenerator()
            generator.notificationOccurred(.success)

            // Call delete API
            try await APIService.shared.deleteEntry(id: entry.id)

            // Remove from local array
            entries.removeAll { $0.id == entry.id }

            // Clear the entry to delete
            entryToDelete = nil
        } catch {
            errorMessage = (error as? APIError)?.localizedDescription ?? error.localizedDescription
        }
    }
}

#Preview {
    HomeView()
}
