# Foodly - AI Calorie Tracker

AI-powered food calorie tracking app for the Korean market

## Project Overview

Foodly is a cross-platform app (iOS + Android) that automatically analyzes nutritional information (calories, protein, carbohydrates, fats) from food photos using AI.

### Key Features

- 📸 Food photo capture and upload
- 🤖 Automatic nutrition analysis via OpenAI Vision API
- 📊 Daily grouped food entry storage
- 🇰🇷 Full Korean language support (UI, dates, number formatting)
- 📱 React Native (Expo) cross-platform app
- ✨ iOS + Android support
- 🖼️ Image caching and optimization
- 👆 Swipe-to-delete functionality
- 📳 Haptic feedback
- 🔄 Pull-to-refresh
- 🗑️ Cache management

## Tech Stack

### Backend
- **Framework:** Flask (Python 3.12+)
- **Database:** PostgreSQL 16+
- **AI:** OpenAI Vision API (GPT-4o)
- **ORM:** SQLAlchemy + Flask-Migrate

### Frontend (Original)
- **Framework:** SwiftUI (iOS only)
- **Language:** Swift
- **Architecture:** MVVM pattern
- **Network:** URLSession with async/await

### Frontend (Cross-Platform) ✅ RECOMMENDED
- **Framework:** React Native (Expo)
- **Language:** TypeScript
- **Platforms:** iOS + Android
- **Network:** axios with async/await
- **Caching:** expo-image (memory-disk)
- **Navigation:** Expo Router (file-based)

## Project Structure

```
foodly/
├── backend/                # Flask REST API
│   ├── app.py             # Flask app main
│   ├── models.py          # Database models
│   ├── routes.py          # API endpoints
│   ├── openai_service.py  # OpenAI Vision integration
│   ├── config.py          # Configuration
│   ├── requirements.txt   # Python dependencies
│   ├── migrations/        # Database migrations
│   └── README.md
│
├── foodlyFrontendIOS/     # SwiftUI iOS app (Original)
│   └── foodlyFrontend/
│       ├── Models/        # Data models
│       ├── Views/         # SwiftUI views
│       │   ├── Home/      # Home feed
│       │   ├── Camera/    # Camera/upload
│       │   └── Settings/  # Settings
│       ├── Services/      # API service
│       └── Extensions/    # Utility extensions
│
├── foodly-mobile/         # React Native app (Recommended) ✅
│   ├── app/(tabs)/        # Tab-based screens (Home, Add, Settings)
│   ├── components/        # Reusable components (FoodEntryCard, RemoteImage, etc.)
│   ├── services/          # API client (axios)
│   ├── types/             # TypeScript models
│   ├── utils/             # Korean utilities
│   ├── constants/         # Theme/colors
│   └── QUICKSTART.md      # Quick start guide
│
├── REACT_NATIVE_MIGRATION.md  # Migration completion document
├── CLAUDE.md                   # Claude Code guide
└── instructions.md             # Project specification
```

## Getting Started

### Backend Setup

1. **Create PostgreSQL database:**
```bash
createdb foodly_dev
```

2. **Set up Python virtual environment:**
```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
```

3. **Configure environment variables:**
```bash
cp .env.example .env
# Edit .env file and add OPENAI_API_KEY, etc.
```

4. **Run database migrations:**
```bash
export FLASK_APP=app.py
flask db upgrade
```

5. **Start server:**
```bash
python3 app.py
```

Server runs at `http://localhost:5000`

### React Native App Setup (Recommended) ✅

1. **Install dependencies:**
```bash
cd foodly-mobile
npm install
```

2. **Start ngrok tunnel:**
```bash
ngrok http 5000
# Example: https://ada0fddcb764.ngrok-free.app
```

3. **Update API URLs:**
   - `services/api.ts` (line 12) - API endpoint
   - `components/RemoteImage.tsx` (line 20) - Image URL
   - Replace with your ngrok URL

4. **Run app:**
```bash
npm start
# 'i' - iOS simulator
# 'a' - Android emulator
# 'w' - Web browser
```

Detailed guide: [foodly-mobile/QUICKSTART.md](foodly-mobile/QUICKSTART.md)

### iOS App Setup (SwiftUI Original)

1. **Open project in Xcode:**
```bash
open foodlyFrontendIOS/foodlyFrontend.xcodeproj
```

2. **Add camera permissions to Info.plist:**
   - Detailed guide: [INFO_PLIST_SETUP.md](foodlyFrontendIOS/INFO_PLIST_SETUP.md)
   - `Privacy - Camera Usage Description`: "Capture food photos to analyze nutrition"
   - `Privacy - Photo Library Usage Description`: "Select food photos from gallery"

3. **Connect via ngrok tunnel (for device testing):**
   ```bash
   ngrok http 5000
   ```
   - Update ngrok URL in `Services/APIService.swift` line 37

4. **Build and run on simulator or device**

## API Endpoints

### Image Upload and Analysis
```
POST /api/upload
Content-Type: multipart/form-data

Parameters:
- image: Image file

Response:
{
  "food_name_kr": "김치찌개",
  "calories": 450,
  "protein": 25.5,
  "carbs": 35.0,
  "fats": 18.5,
  "image_url": "/uploads/filename.jpg"
}
```

### Food Entry Management
- `POST /api/entries` - Create new entry
- `GET /api/entries?user_id=1` - Get all user entries
- `GET /api/entries/2025-10-05?user_id=1` - Get entries by date
- `DELETE /api/entries/{id}` - Delete entry

See [backend/README.md](backend/README.md) for detailed API documentation.

## Development Status

### ✅ MVP Complete! (100%)
**Backend:**
- [x] Flask REST API backend
- [x] PostgreSQL database setup
- [x] OpenAI Vision API integration
- [x] Image upload and compression
- [x] Full CRUD API endpoints
- [x] Error handling and retry logic

**Frontend (SwiftUI - Original):**
- [x] SwiftUI 3-tab structure (Home, Camera, Settings)
- [x] Food entry card UI
- [x] Korean date/number formatting
- [x] API network layer
- [x] Actual image loading (RemoteImage with caching)
- [x] Camera permission setup guide
- [x] Swipe-to-delete functionality
- [x] Pull-to-refresh
- [x] Haptic feedback
- [x] Cache management

**Frontend (React Native):** ✅ NEW
- [x] React Native (Expo) migration complete
- [x] iOS + Android cross-platform support
- [x] Identical UI/UX to SwiftUI (pixel-perfect)
- [x] 3-tab structure (Home, Add, Settings)
- [x] Korean date/number formatting (date-fns)
- [x] Image caching (expo-image)
- [x] Swipe-to-delete (gesture-handler)
- [x] Pull-to-refresh
- [x] Haptic feedback (expo-haptics)
- [x] All API integration (same endpoints)

**Documentation:**
- [x] Complete testing guide ([TESTING_GUIDE.md](TESTING_GUIDE.md))
- [x] Quick start guide ([QUICKSTART.md](QUICKSTART.md))
- [x] API documentation
- [x] Setup guides

### 🚀 Future Work (Post-MVP)
- [ ] Apple Sign-In authentication
- [ ] Google Sign-In authentication
- [ ] Heroku deployment
- [ ] Cloud image storage (S3/Cloudinary)
- [ ] Manual entry editing
- [ ] Nutrition goal tracking
- [ ] Data export

## Testing

### Backend Testing
```bash
cd backend
python3 test_db.py  # Database connection test
```

### API Testing (curl)
```bash
# Image upload
curl -X POST http://localhost:5000/api/upload \
  -F "image=@/path/to/food.jpg"

# Get entries
curl http://localhost:5000/api/entries?user_id=1
```

## Database Schema

### Users Table
- id (PK)
- email (unique)
- name
- auth_provider ('apple' | 'google')
- auth_id (unique)
- created_at

### FoodEntries Table
- id (PK)
- user_id (FK → Users.id)
- image_url
- food_name_kr (Korean food name)
- calories
- protein (g)
- carbs (g)
- fats (g)
- timestamp
- created_at

## Korean Language Support

- ✅ All UI text in Korean
- ✅ Date format: "10월 5일 일요일"
- ✅ Time format: "오후 2:30"
- ✅ Number format: Korean locale
- ✅ OpenAI prompt: Korean food names
- ✅ Error messages: Korean

## Environment Variables

### Backend (.env)
```bash
OPENAI_API_KEY=your-openai-api-key
DATABASE_URL=postgresql://localhost/foodly_dev
FLASK_SECRET_KEY=your-secret-key
UPLOAD_FOLDER=uploads
CORS_ORIGINS=*
```

## React Native Migration ✅

Successfully migrated from SwiftUI to React Native (Expo)!

### Key Benefits
- 📱 **Cross-Platform**: iOS + Android single codebase
- 🎨 **Identical UI**: 100% identical design to SwiftUI
- ⚡ **Fast Development**: Hot reload, powerful dev tools
- 🔄 **Same API**: No backend changes required
- 💰 **Cost Savings**: Single team for both platforms

### Quick Start

**Detailed Guide:** [REACT_NATIVE_MIGRATION.md](REACT_NATIVE_MIGRATION.md)

```bash
# 1. Start backend
cd backend && python3 app.py

# 2. Start ngrok tunnel
ngrok http 5000

# 3. Update URLs
# Edit services/api.ts and components/RemoteImage.tsx

# 4. Run app
cd foodly-mobile && npm start
# Select 'i' (iOS) or 'a' (Android)
```

### Component Mapping

| SwiftUI | React Native |
|---------|--------------|
| `HomeView.swift` | `app/(tabs)/index.tsx` |
| `CameraView.swift` | `app/(tabs)/camera.tsx` |
| `SettingsView.swift` | `app/(tabs)/settings.tsx` |
| `FoodEntryCard.swift` | `components/FoodEntryCard.tsx` |
| `RemoteImage` | `components/RemoteImage.tsx` |
| `APIService.swift` | `services/api.ts` |
| `Date+Korean.swift` | `utils/korean.ts` |

### Related Documentation
- 📖 [Migration Completion Report](REACT_NATIVE_MIGRATION.md)
- 🚀 [Quick Start Guide](foodly-mobile/QUICKSTART.md)
- 📚 [Development Guide](CLAUDE.md#react-native-migration-new)

## License

This project is created for educational and development purposes.

## Contact

Please create an issue for project-related inquiries.
