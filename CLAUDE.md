# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Foodly is an AI-powered calorie tracker for the Korean market - a Cal AI copycat. Users photograph food and receive AI-generated nutritional information (calories and macros) displayed in a visual journal organized by day.

**MVP Status: Complete ✅**

**Tech Stack:**
- Backend: Flask (Python 3.12+) + PostgreSQL + SQLAlchemy
- Frontend (iOS): SwiftUI with MVVM pattern *(original implementation)*
- Frontend (Cross-platform): React Native (Expo) *(new migration)* ✅
- AI: OpenAI Vision API (GPT-4o)
- Image: Pillow for compression, expo-image with disk/memory caching
- Auth: Mock user (id: 1) - Apple/Google Sign-In planned for post-MVP

## Repository Structure

```
/backend/                    - Flask REST API with OpenAI Vision integration
  ├── app.py                - Flask application factory
  ├── routes.py             - API endpoints (CRUD + upload)
  ├── models.py             - SQLAlchemy models (User, FoodEntry)
  ├── openai_service.py     - OpenAI Vision analysis
  ├── config.py             - Configuration management
  └── migrations/           - Database migrations

/foodlyFrontendIOS/         - SwiftUI iOS app (original)
  └── foodlyFrontend/
      ├── Models/           - Data models (User, FoodEntry)
      ├── Views/            - SwiftUI views (Home, Camera, Settings)
      ├── Services/         - API service + Image loader
      └── Extensions/       - Korean localization helpers

/foodly-mobile/             - React Native (Expo) app (NEW - cross-platform)
  ├── app/(tabs)/           - Tab-based screens
  │   ├── index.tsx        - Home/Feed screen
  │   ├── camera.tsx       - Camera/Upload screen
  │   └── settings.tsx     - Settings screen
  ├── components/           - Reusable UI components
  │   ├── FoodEntryCard.tsx
  │   ├── DateHeader.tsx
  │   └── RemoteImage.tsx
  ├── services/            - API client
  ├── types/               - TypeScript models
  ├── utils/               - Korean localization
  └── constants/           - Theme/colors
```

## Development Commands

### Backend (Flask)
```bash
# Initial setup
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt

# Database setup (PostgreSQL must be running)
createdb foodly_dev
export FLASK_APP=app.py
flask db upgrade

# Run server
python3 app.py  # Runs on http://localhost:5000

# Test database connection
python3 test_db.py
```

### Frontend - SwiftUI (iOS only)
```bash
# Open in Xcode
open foodlyFrontendIOS/foodlyFrontend.xcodeproj

# Build for simulator
cd foodlyFrontendIOS
xcodebuild -project foodlyFrontend.xcodeproj -scheme foodlyFrontend -destination 'platform=iOS Simulator,name=iPhone 15' build

# For device testing with ngrok tunnel:
ngrok http 5000
# Update baseURL in Services/APIService.swift:37 with ngrok URL
```

### Frontend - React Native (iOS + Android) ✅ RECOMMENDED
```bash
# Initial setup
cd foodly-mobile
npm install

# Start Metro bundler
npm start

# Run on iOS simulator
npm run ios

# Run on Android emulator
npm run android

# Run on web (for testing)
npm run web

# For device testing with ngrok tunnel:
ngrok http 5000
# Update BASE_URL in services/api.ts:14 with ngrok URL
```

**Important Configuration:**
- API URL: Update `services/api.ts` line 14 with your ngrok URL
- Image URL: Update `components/RemoteImage.tsx` line 24 with your ngrok URL

## Architecture

### App Structure (iOS)
Three-tab interface:
1. **Home Tab** ([Views/Home/HomeView.swift](foodlyFrontend/foodlyFrontend/Views/Home/HomeView.swift)) - Food journal with date-grouped entries, swipe-to-delete, pull-to-refresh
2. **Plus Button (Center)** ([Views/Camera/CameraView.swift](foodlyFrontend/foodlyFrontend/Views/Camera/CameraView.swift)) - Camera/photo picker with AI analysis
3. **Settings Tab** ([Views/Settings/SettingsView.swift](foodlyFrontend/foodlyFrontend/Views/Settings/SettingsView.swift)) - Cache management

### Backend API Endpoints
**Image Analysis:**
- `POST /api/upload` - Multipart image upload → OpenAI Vision analysis → compressed storage

**CRUD Operations:**
- `POST /api/entries` - Create food entry
- `GET /api/entries?user_id={id}` - Get user's entries (paginated)
- `GET /api/entries/{date}?user_id={id}` - Get entries by date (YYYY-MM-DD)
- `DELETE /api/entries/{id}` - Delete entry + associated image file

**Implemented in:** [backend/routes.py](backend/routes.py)

### Data Flow
1. User captures photo → [CameraView.swift](foodlyFrontend/foodlyFrontend/Views/Camera/CameraView.swift)
2. Image uploaded via [APIService.swift](foodlyFrontend/foodlyFrontend/Services/APIService.swift) → `POST /api/upload`
3. Backend ([routes.py:45](backend/routes.py#L45)) compresses image with Pillow, saves to `/uploads`
4. [openai_service.py](backend/openai_service.py) calls OpenAI Vision API with Korean prompt
5. Analysis result + image_url saved to PostgreSQL → [routes.py:93](backend/routes.py#L93)
6. iOS displays with [RemoteImage](foodlyFrontend/foodlyFrontend/Services/ImageLoader.swift) (cached)

## Database Schema

**Users Table** ([models.py:9](backend/models.py#L9)):
```python
id: Integer (PK)
email: String (unique, nullable)
name: String (nullable)
auth_provider: String (nullable)  # 'apple' or 'google'
auth_id: String (unique, nullable)
created_at: DateTime
```

**FoodEntries Table** ([models.py:33](backend/models.py#L33)):
```python
id: Integer (PK)
user_id: Integer (FK → users.id)
image_url: String  # Path to compressed image in /uploads/
food_name_kr: String  # Korean food name
calories: Integer
protein: Float  # grams
carbs: Float    # grams
fats: Float     # grams
timestamp: DateTime (defaults to now)
created_at: DateTime
```

## OpenAI Vision Integration

**Implementation:** [backend/openai_service.py](backend/openai_service.py)

The service sends images to GPT-4o with this Korean-specific prompt:
```
Analyze this food image and provide nutritional information in JSON format.
Identify all food items visible and estimate their portion sizes.
Provide the Korean name for each food item.
Return ONLY valid JSON in this exact format:
{
  "food_name_kr": "Korean name of the dish",
  "calories": total estimated calories (number),
  "protein": protein in grams (number),
  "carbs": carbohydrates in grams (number),
  "fats": fats in grams (number)
}
```

**Features:**
- Retry logic with exponential backoff (3 attempts)
- Timeout handling (30s per request)
- JSON validation and fallback parsing
- Error handling for API failures

## Environment Variables

Create `backend/.env` with:
```bash
OPENAI_API_KEY=sk-...              # Required for AI analysis
DATABASE_URL=postgresql://localhost/foodly_dev
FLASK_SECRET_KEY=your-secret-key
UPLOAD_FOLDER=uploads
CORS_ORIGINS=*                     # Allows ngrok tunnels
```

**Optional (Post-MVP):**
- `APPLE_CLIENT_ID`, `APPLE_CLIENT_SECRET` - For Apple Sign-In
- `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` - For Google Sign-In

## Korean Localization

**Date Formatting** ([Extensions/Date+Korean.swift](foodlyFrontend/foodlyFrontend/Extensions/Date+Korean.swift)):
- `koreanDateString` → "10월 5일 일요일"
- `koreanTimeString` → "오후 2:30"

**Number Formatting** ([Extensions/Number+Korean.swift](foodlyFrontend/foodlyFrontend/Extensions/Number+Korean.swift)):
- `formatted()` → "1,234" with Korean locale
- Used for calories and macros

**UI Text:**
- All labels, buttons, alerts in Korean
- Error messages in Korean ([APIService.swift](foodlyFrontend/foodlyFrontend/Services/APIService.swift))
- OpenAI returns Korean food names

## Key Implementation Details

### Image Handling
- **Upload:** Compressed to JPEG (quality 0.8) client-side, further compressed server-side to 1024x1024
- **Storage:** Local filesystem at `backend/uploads/` (cloud storage planned for production)
- **Caching:** NSCache for in-memory, URLCache for disk ([ImageLoader.swift](foodlyFrontend/foodlyFrontend/Services/ImageLoader.swift))
- **Loading:** RemoteImage SwiftUI component with loading states

### API Communication
- **Pattern:** async/await throughout iOS app
- **Error Handling:** APIError enum with Korean messages
- **Timeouts:** 30s request, 60s resource
- **ngrok:** Requires "ngrok-skip-browser-warning" header

### Current Limitations (MVP)
- No authentication (mock User.id = 1)
- Local image storage (not scalable)
- Port 5000 may conflict with macOS AirPlay Receiver
- ngrok URL changes on restart (unless paid plan)

## Testing

**Backend:**
```bash
# Database connectivity
python3 test_db.py

# API endpoints (requires server running)
curl -X POST http://localhost:5000/api/upload -F "image=@food.jpg"
curl http://localhost:5000/api/entries?user_id=1
```

**Frontend (SwiftUI):**
- See [TESTING_GUIDE.md](TESTING_GUIDE.md) for comprehensive test scenarios
- Ensure camera permissions in Info.plist ([INFO_PLIST_SETUP.md](foodlyFrontend/INFO_PLIST_SETUP.md))

**Frontend (React Native):**
- Run on iOS: `cd foodly-mobile && npm run ios`
- Run on Android: `cd foodly-mobile && npm run android`
- Permissions handled automatically via app.json configuration

## React Native Migration (NEW)

### Overview
The app has been successfully migrated from SwiftUI to React Native (Expo), providing cross-platform support for iOS and Android while maintaining exact UI/UX parity.

### Key Features
- **Exact UI Replica**: All screens, components, and interactions match SwiftUI 1:1
- **Cross-Platform**: Single codebase runs on iOS and Android
- **Same API**: Uses identical Flask backend endpoints
- **Korean Localization**: Full Korean support using date-fns with ko locale
- **Image Caching**: expo-image with memory-disk caching (matches NSCache/URLCache)
- **Haptic Feedback**: expo-haptics for tactile responses
- **Swipe Actions**: react-native-gesture-handler for swipe-to-delete

### Component Mapping

**SwiftUI → React Native:**
- `HomeView.swift` → `app/(tabs)/index.tsx` - Feed with date grouping, pull-to-refresh
- `CameraView.swift` → `app/(tabs)/camera.tsx` - Photo picker + AI analysis
- `SettingsView.swift` → `app/(tabs)/settings.tsx` - User profile + cache management
- `FoodEntryCard.swift` → `components/FoodEntryCard.tsx` - Card with gradient overlay
- `RemoteImage` → `components/RemoteImage.tsx` - Cached image loading
- `APIService.swift` → `services/api.ts` - axios with ngrok headers
- `Date+Korean.swift` → `utils/korean.ts` - date-fns formatting

### Dependencies
All required packages pre-installed:
- `expo-router` - File-based navigation
- `expo-image-picker` - Photo gallery access
- `expo-camera` - Camera permissions
- `expo-haptics` - Haptic feedback
- `expo-linear-gradient` - Gradient overlays
- `react-native-gesture-handler` - Swipe gestures
- `axios` - HTTP client
- `date-fns` - Date formatting with Korean locale

### Development Workflow
1. Start backend: `cd backend && python3 app.py`
2. Start ngrok: `ngrok http 5000`
3. Update API URLs in `foodly-mobile/services/api.ts` and `components/RemoteImage.tsx`
4. Start Metro: `cd foodly-mobile && npm start`
5. Run on device: Press `i` for iOS or `a` for Android

### Testing
- All 16 test scenarios from TESTING_GUIDE.md apply to RN app
- Camera permissions handled via `app.json` plugins
- Korean text rendering validated on both iOS and Android
