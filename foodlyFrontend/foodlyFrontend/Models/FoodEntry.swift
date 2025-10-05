//
//  FoodEntry.swift
//  foodlyFrontend
//
//  Created by Claude Code on 10/5/25.
//

import Foundation

struct FoodEntry: Codable, Identifiable {
    let id: Int
    let userId: Int
    let imageUrl: String
    let foodNameKr: String
    let calories: Int
    let protein: Double
    let carbs: Double
    let fats: Double
    let timestamp: String
    let createdAt: String

    enum CodingKeys: String, CodingKey {
        case id
        case userId = "user_id"
        case imageUrl = "image_url"
        case foodNameKr = "food_name_kr"
        case calories
        case protein
        case carbs
        case fats
        case timestamp
        case createdAt = "created_at"
    }

    var date: Date {
        ISO8601DateFormatter().date(from: timestamp) ?? Date()
    }
}

// Mock data for development
extension FoodEntry {
    static let mockEntries: [FoodEntry] = [
        FoodEntry(
            id: 1,
            userId: 1,
            imageUrl: "/uploads/test1.jpg",
            foodNameKr: "김치찌개",
            calories: 450,
            protein: 25.5,
            carbs: 35.0,
            fats: 18.5,
            timestamp: ISO8601DateFormatter().string(from: Date()),
            createdAt: ISO8601DateFormatter().string(from: Date())
        ),
        FoodEntry(
            id: 2,
            userId: 1,
            imageUrl: "/uploads/test2.jpg",
            foodNameKr: "비빔밥",
            calories: 550,
            protein: 20.0,
            carbs: 80.0,
            fats: 15.0,
            timestamp: ISO8601DateFormatter().string(from: Date().addingTimeInterval(-3600)),
            createdAt: ISO8601DateFormatter().string(from: Date().addingTimeInterval(-3600))
        ),
        FoodEntry(
            id: 3,
            userId: 1,
            imageUrl: "/uploads/test3.jpg",
            foodNameKr: "불고기",
            calories: 380,
            protein: 35.0,
            carbs: 15.0,
            fats: 22.0,
            timestamp: ISO8601DateFormatter().string(from: Date().addingTimeInterval(-7200)),
            createdAt: ISO8601DateFormatter().string(from: Date().addingTimeInterval(-7200))
        )
    ]
}

struct FoodAnalysisResponse: Codable {
    let foodNameKr: String
    let calories: Int
    let protein: Double
    let carbs: Double
    let fats: Double
    let imageUrl: String

    enum CodingKeys: String, CodingKey {
        case foodNameKr = "food_name_kr"
        case calories
        case protein
        case carbs
        case fats
        case imageUrl = "image_url"
    }
}
