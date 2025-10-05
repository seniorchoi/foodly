//
//  User.swift
//  foodlyFrontend
//
//  Created by Claude Code on 10/5/25.
//

import Foundation

struct User: Codable, Identifiable {
    let id: Int
    let email: String
    let name: String
    let authProvider: String
    let createdAt: String

    enum CodingKeys: String, CodingKey {
        case id
        case email
        case name
        case authProvider = "auth_provider"
        case createdAt = "created_at"
    }
}

// Mock user for development (until auth is implemented)
extension User {
    static let mock = User(
        id: 1,
        email: "test@foodly.com",
        name: "테스트 사용자",
        authProvider: "mock",
        createdAt: ISO8601DateFormatter().string(from: Date())
    )
}
