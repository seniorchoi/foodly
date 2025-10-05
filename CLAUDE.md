# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Foodly is an AI-powered calorie tracker for the Korean market - a Cal AI copycat. Users photograph food and receive AI-generated nutritional information (calories and macros) displayed in a visual journal organized by day.

**Tech Stack:**
- Backend: Flask (Python) + PostgreSQL on Heroku
- Frontend: SwiftUI (iOS native)
- AI: OpenAI Vision API (GPT-4 Vision)
- Auth: Apple Sign-In + Google Sign-In

## Repository Structure

```
/backend/          - Flask REST API (currently empty)
/foodlyFrontend/   - SwiftUI iOS app (Xcode project)
/instructions.md   - Detailed project specification
```

## Development Commands

### Backend (Flask)
Currently not set up. When implementing:
```bash
cd backend
python -m venv venv
source venv/bin/activate  # On macOS/Linux
pip install -r requirements.txt
flask run
```

### Frontend (SwiftUI)
```bash
# Open in Xcode
open foodlyFrontend/foodlyFrontend.xcodeproj

# Build and run from command line (if needed)
cd foodlyFrontend
xcodebuild -project foodlyFrontend.xcodeproj -scheme foodlyFrontend -destination 'platform=iOS Simulator,name=iPhone 15' build
```

## Architecture

### App Structure (iOS)
Three-tab interface:
1. **Home Tab**: Food journal - date-grouped entries with photo thumbnails + calorie/macro overlays
2. **Plus Button (Center)**: Camera interface for food capture
3. **Settings Tab**: User profile, sign out, preferences

### Backend API (To Be Built)
RESTful endpoints:
- `/auth/apple` - Apple OAuth
- `/auth/google` - Google OAuth
- `/api/upload` - Image upload → OpenAI Vision analysis
- `/api/entries` - CRUD for food entries
- `/api/entries/{date}` - Get entries by date

### Data Flow
1. User captures photo → iOS app
2. Upload to Flask backend → `/api/upload`
3. Backend calls OpenAI Vision API with Korean food analysis prompt
4. Response stored in PostgreSQL with image URL
5. iOS fetches and displays in journal with overlay

## Database Schema

**Users:**
- id, email, name, auth_provider, auth_id, created_at

**FoodEntries:**
- id, user_id (FK), image_url, food_name_kr, calories, protein, carbs, fats, timestamp, created_at

## OpenAI Vision Integration

Use this prompt structure for food analysis:
```
Analyze this food image and provide nutritional information in JSON format.
Identify all food items visible and estimate their portion sizes.
Provide the Korean name for each food item.
Return the data as:
{
  "food_name_kr": "Korean name of the dish",
  "calories": total estimated calories (number),
  "protein": protein in grams (number),
  "carbs": carbohydrates in grams (number),
  "fats": fats in grams (number)
}
```

## Environment Variables

Required for backend:
- `DATABASE_URL` - Heroku PostgreSQL
- `APPLE_CLIENT_ID`, `APPLE_CLIENT_SECRET` - Apple Sign-In
- `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` - Google Sign-In
- `OPENAI_API_KEY` - OpenAI Vision API
- `FLASK_SECRET_KEY` - Flask session secret
- `JWT_SECRET_KEY` - JWT authentication

## Korean Localization

- All UI text must be in Korean
- Use Korean date formatting: "10월 5일 일요일" format
- Food names returned in Korean from OpenAI
- Korean-appropriate number formatting

## Code Style

- **Python/Flask**: Follow PEP 8
- **Swift/SwiftUI**: Apple naming conventions and best practices
- Code comments in English
- User-facing errors in Korean
