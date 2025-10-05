//
//  FoodEntryCard.swift
//  foodlyFrontend
//
//  Created by Claude Code on 10/5/25.
//

import SwiftUI

struct FoodEntryCard: View {
    let entry: FoodEntry

    var body: some View {
        VStack(alignment: .leading, spacing: 0) {
            // Image with overlay
            ZStack(alignment: .bottomLeading) {
                // Load actual image from backend
                RemoteImage(urlString: entry.imageUrl)
                    .aspectRatio(4/3, contentMode: .fill)
                    .clipped()

                // Nutrition info overlay
                HStack(spacing: 16) {
                    VStack(alignment: .leading, spacing: 4) {
                        Text(entry.foodNameKr)
                            .font(.headline)
                            .foregroundColor(.white)

                        Text("\(entry.calories.toKoreanString()) kcal")
                            .font(.title3)
                            .fontWeight(.bold)
                            .foregroundColor(.white)
                    }

                    Spacer()

                    VStack(alignment: .trailing, spacing: 4) {
                        macroText("단백질", value: entry.protein)
                        macroText("탄수화물", value: entry.carbs)
                        macroText("지방", value: entry.fats)
                    }
                }
                .padding()
                .background(
                    LinearGradient(
                        gradient: Gradient(colors: [.clear, .black.opacity(0.7)]),
                        startPoint: .top,
                        endPoint: .bottom
                    )
                )
            }
            .cornerRadius(12)

            // Timestamp
            Text(entry.date.toKoreanTimeString())
                .font(.caption)
                .foregroundColor(.secondary)
                .padding(.top, 8)
                .padding(.horizontal, 4)
        }
    }

    private func macroText(_ label: String, value: Double) -> some View {
        HStack(spacing: 4) {
            Text(label)
                .font(.caption)
                .foregroundColor(.white.opacity(0.8))
            Text(value.toKoreanString() + "g")
                .font(.caption)
                .fontWeight(.semibold)
                .foregroundColor(.white)
        }
    }
}

#Preview {
    FoodEntryCard(entry: FoodEntry.mockEntries[0])
        .padding()
}
