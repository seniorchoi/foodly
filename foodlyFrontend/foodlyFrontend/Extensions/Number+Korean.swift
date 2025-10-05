//
//  Number+Korean.swift
//  foodlyFrontend
//
//  Created by Claude Code on 10/5/25.
//

import Foundation

extension Int {
    /// Format number with Korean locale
    func toKoreanString() -> String {
        let formatter = NumberFormatter()
        formatter.locale = Locale(identifier: "ko_KR")
        formatter.numberStyle = .decimal
        return formatter.string(from: NSNumber(value: self)) ?? "\(self)"
    }
}

extension Double {
    /// Format double with Korean locale (1 decimal place)
    func toKoreanString(decimalPlaces: Int = 1) -> String {
        let formatter = NumberFormatter()
        formatter.locale = Locale(identifier: "ko_KR")
        formatter.numberStyle = .decimal
        formatter.minimumFractionDigits = decimalPlaces
        formatter.maximumFractionDigits = decimalPlaces
        return formatter.string(from: NSNumber(value: self)) ?? String(format: "%.\(decimalPlaces)f", self)
    }
}
