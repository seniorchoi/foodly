//
//  MainTabView.swift
//  foodlyFrontend
//
//  Created by Claude Code on 10/5/25.
//

import SwiftUI

struct MainTabView: View {
    @State private var selectedTab = 0

    var body: some View {
        TabView(selection: $selectedTab) {
            HomeView()
                .tabItem {
                    Label("홈", systemImage: "house.fill")
                }
                .tag(0)

            CameraView()
                .tabItem {
                    Label("추가", systemImage: "plus.circle.fill")
                }
                .tag(1)

            SettingsView()
                .tabItem {
                    Label("설정", systemImage: "gearshape.fill")
                }
                .tag(2)
        }
        .accentColor(.orange)
    }
}

#Preview {
    MainTabView()
}
