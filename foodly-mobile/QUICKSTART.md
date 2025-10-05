# Foodly React Native - Quick Start Guide

## Prerequisites
- Node.js 18+ installed
- iOS Simulator (Xcode) or Android Emulator
- Backend server running (Flask + PostgreSQL)
- ngrok for tunneling

## 5-Minute Setup

### 1. Clone & Install
```bash
cd foodly/foodly-mobile
npm install
```

### 2. Start Backend
```bash
# In separate terminal
cd ../backend
source venv/bin/activate
python3 app.py
```

### 3. Start ngrok Tunnel
```bash
# In separate terminal
ngrok http 5000
```

Copy the ngrok URL (e.g., `https://abc123.ngrok-free.app`)

### 4. Update API URLs

Edit `services/api.ts`:
```typescript
const BASE_URL = __DEV__
  ? 'https://YOUR_NGROK_URL.ngrok-free.app/api'  // Update this line
  : 'https://your-heroku-app.herokuapp.com/api';
```

Edit `components/RemoteImage.tsx`:
```typescript
const BASE_URL = __DEV__
  ? 'https://YOUR_NGROK_URL.ngrok-free.app'  // Update this line
  : 'https://your-heroku-app.herokuapp.com';
```

### 5. Run the App
```bash
npm start

# Then press:
# - 'i' for iOS
# - 'a' for Android
```

## First Run

1. **Home Screen**: Will be empty initially (no entries)
2. **Camera Tab**: Tap to select a photo from gallery
3. **Analyze**: AI will analyze the food (requires OpenAI API key)
4. **Save**: Entry appears in Home feed
5. **Swipe Left**: To delete an entry

## Troubleshooting

### "Unable to connect to server"
- Check backend is running on port 5000
- Check ngrok tunnel is active
- Verify API URLs are updated correctly

### "No entries showing"
- Tap refresh button in navigation bar
- Check backend database has data: `curl http://localhost:5000/api/entries?user_id=1`

### "Camera permissions denied"
- iOS: Settings > Foodly > Photos
- Android: Settings > Apps > Foodly > Permissions

### Metro bundler issues
```bash
npm start -- --reset-cache
```

## Development Commands

```bash
npm start          # Start Metro bundler
npm run ios        # Run on iOS simulator
npm run android    # Run on Android emulator
npm run web        # Run on web browser
npm run lint       # Run ESLint
```

## File Structure

```
app/(tabs)/
  ├── index.tsx      # Home/Feed screen
  ├── camera.tsx     # Camera/Upload screen
  └── settings.tsx   # Settings screen

components/
  ├── FoodEntryCard.tsx  # Entry card UI
  ├── DateHeader.tsx     # Date section header
  └── RemoteImage.tsx    # Image with caching

services/
  └── api.ts        # API client

types/
  └── models.ts     # TypeScript interfaces

utils/
  └── korean.ts     # Korean formatting
```

## Testing

### Test Image Upload
1. Tab to Camera screen
2. Select a food photo
3. Tap "분석하기" (Analyze)
4. Wait for AI response
5. Tap "저장" (Save)
6. Check Home screen for new entry

### Test Date Grouping
1. Create multiple entries on different days
2. Home screen should group by date ("10월 5일 일요일")
3. Dates sorted most recent first

### Test Swipe to Delete
1. On Home screen, swipe entry left
2. Tap "삭제" (Delete)
3. Confirm deletion
4. Entry should disappear

### Test Pull to Refresh
1. Pull down on Home screen
2. Orange loading indicator appears
3. Entries reload from server

## Korean Text Verification

All UI should display in Korean:
- 홈 (Home tab)
- 추가 (Add tab)
- 설정 (Settings tab)
- 음식 추가 (Add Food title)
- 아직 기록이 없습니다 (No entries yet)
- Dates: "10월 5일 일요일"
- Times: "오후 2:30"
- Numbers: "1,234 kcal"

## Production Deployment

### Expo EAS Build
```bash
npm install -g eas-cli
eas login
eas build --platform ios
eas build --platform android
```

### App Store / Play Store
1. Configure app icons in `assets/images/`
2. Update `app.json` with bundle IDs
3. Build with EAS
4. Submit to stores

## Support

- Documentation: See REACT_NATIVE_MIGRATION.md
- Backend API: See ../backend/README.md
- Testing: See ../TESTING_GUIDE.md

## Quick Reference

**Backend URL**: Update in `services/api.ts` line 14
**Image URL**: Update in `components/RemoteImage.tsx` line 24
**Mock User ID**: 1 (defined in `types/models.ts`)
**Default ngrok URL**: `https://159c2a058c8d.ngrok-free.app` (example)

---

**Ready to build!** 🚀
