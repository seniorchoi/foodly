# Info.plist Setup Guide

## Required Privacy Permissions

You need to add camera and photo library permissions to your Info.plist file.

### How to Add in Xcode:

1. **Open the project in Xcode:**
   ```bash
   open foodlyFrontend.xcodeproj
   ```

2. **Select the foodlyFrontend target** in the project navigator

3. **Go to the "Info" tab**

4. **Add the following keys:**

   **Method 1: Using the Info tab**
   - Click the "+" button to add a new key
   - Search for and add these keys:

   | Key | Type | Value |
   |-----|------|-------|
   | Privacy - Camera Usage Description | String | 음식 사진을 촬영하여 영양 정보를 분석합니다 |
   | Privacy - Photo Library Usage Description | String | 갤러리에서 음식 사진을 선택할 수 있습니다 |

   **Method 2: Edit Info.plist directly**
   - Right-click on Info.plist and select "Open As" → "Source Code"
   - Add these lines inside the `<dict>` tag:

   ```xml
   <key>NSCameraUsageDescription</key>
   <string>음식 사진을 촬영하여 영양 정보를 분석합니다</string>
   <key>NSPhotoLibraryUsageDescription</key>
   <string>갤러리에서 음식 사진을 선택할 수 있습니다</string>
   ```

### Verify the Permissions:

After adding, you should see:
- ✅ Privacy - Camera Usage Description: "음식 사진을 촬영하여 영양 정보를 분석합니다"
- ✅ Privacy - Photo Library Usage Description: "갤러리에서 음식 사진을 선택할 수 있습니다"

### Testing:

1. Build and run the app on a device or simulator
2. Go to the Camera tab (+ button)
3. Tap "사진 선택"
4. You should see a permission dialog with the Korean message
5. Grant permission to continue

## Troubleshooting:

**Permission dialog not showing:**
- Make sure you've added both keys correctly
- Clean build folder: Shift + Cmd + K
- Rebuild the project

**App crashes when accessing camera:**
- Check that the permission descriptions are added
- Try resetting simulator: Device → Erase All Content and Settings
