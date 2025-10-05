# App Icon Setup Guide

## Quick Setup (Using SF Symbols)

The easiest way to create a simple app icon for development is to use a solid color with an SF Symbol.

### Option 1: Simple Colored Icon (Recommended for MVP)

1. **Open the project in Xcode:**
   ```bash
   open foodlyFrontend.xcodeproj
   ```

2. **Navigate to Assets:**
   - Click on `Assets.xcassets` in the project navigator
   - Select `AppIcon`

3. **Add a simple icon:**
   - You can use an online tool like https://www.appicon.co/ to generate app icons
   - Or create a simple 1024x1024 PNG with:
     - Background color: Orange (#FF6B35 or similar food-related color)
     - Add a fork/knife icon or food emoji in the center
     - Upload to the 1024x1024 slot

### Option 2: Use SF Symbols to Generate Icon

1. **Create an icon using SF Symbols:**
   - Open SF Symbols app (comes with Xcode)
   - Search for "fork.knife" or "camera.macro"
   - Export as PNG at 1024x1024

2. **Or use online generator:**
   - Go to https://www.appicon.co/
   - Upload your 1024x1024 image
   - Download the generated iconset
   - Drag all files into AppIcon in Assets.xcassets

### Option 3: Simple Text-Based Icon (Quick & Easy)

Use an online text-to-icon generator:
1. Go to https://favicon.io/favicon-generator/
2. Settings:
   - Text: "푸" (first character of 푸들리)
   - Background: Orange gradient
   - Font: Rounded/Bold
   - Size: 1024x1024
3. Download and add to Assets.xcassets

## Temporary Icon (For Now)

For MVP testing, you can:
1. Use the default icon (Xcode placeholder)
2. Add a basic colored square
3. Focus on functionality first, design later

## Verification

After adding the icon:
1. Build and run the app
2. Check the home screen on simulator/device
3. The icon should appear instead of the default grid

## Production Icon Requirements

When ready for App Store:
- 1024x1024 px PNG (required)
- No transparency
- No rounded corners (iOS adds them automatically)
- Should be recognizable at small sizes
- Consider hiring a designer or using:
  - Canva (canva.com)
  - Figma (figma.com)
  - Fiverr (for professional designers)

## Recommended Colors for Foodly

- Primary Orange: #FF6B35 (food, appetite, energy)
- Secondary: #F7931E (warm, inviting)
- Accent: #4ECDC4 (fresh, healthy)

## Icon Ideas

- 🍽️ Fork and knife
- 📸 Camera with food focus
- 🥗 Stylized food bowl
- 📊 Food with nutrition chart overlay
- "푸" character in modern typography
