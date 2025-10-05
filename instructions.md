# Foodly - AI Calorie Tracker for Korean Market

## Project Overview
Build a Cal AI copycat app called "Foodly" for the Korean market. Users take photos of food, and AI analyzes the image to provide calorie and macro information. The app creates a visual journal of food entries organized by day with timestamps.

## Tech Stack
- **Backend**: Flask (Python)
- **Frontend**: SwiftUI (iOS)
- **Database**: PostgreSQL (hosted on Heroku)
- **Authentication**: Apple Sign-In and Google Sign-In
- **AI/Vision**: OpenAI Vision API (GPT-4 Vision)

## App Structure

### iOS App (SwiftUI)
Three main tabs:
1. **Home Tab**: Display food journal entries organized by day, showing thumbnails with calorie/macro info overlays
2. **Plus Button Tab** (center): Camera interface for capturing food photos
3. **Settings Tab**: User profile, sign out, preferences

### Backend (Flask)
- RESTful API endpoints for:
  - User authentication (Apple/Google OAuth)
  - Image upload and processing
  - Food entry CRUD operations
  - Retrieving entries by date/user
- Integration with OpenAI Vision API for food analysis
- PostgreSQL database for storing user data and food entries

## Core Features

### Food Entry Flow
1. User taps Plus button → Opens camera
2. User takes photo of food
3. Image sent to backend → OpenAI Vision API analyzes image
4. AI returns food items with:
   - Food name (in Korean)
   - Calories
   - Macros (protein, carbs, fats)
5. Create journal entry with:
   - Photo
   - AI-generated info overlay
   - Timestamp
   - Date grouping

### OpenAI Vision Integration
- Use GPT-4 Vision model to analyze food images
- Prompt engineering to extract:
  - Food identification
  - Estimated portion sizes
  - Calorie counts
  - Macro breakdown (protein, carbs, fats in grams)
- Request responses in structured JSON format
- Handle Korean food names appropriately

### Home Screen
- Entries grouped by date (most recent first)
- Each entry shows:
  - Food photo with overlay displaying calorie/macro info
  - Time of entry
- Korean date formatting (e.g., "10월 5일 일요일")

### Authentication
- Implement Apple Sign-In and Google Sign-In
- Secure token-based authentication
- User session management

## Database Schema

### Users Table
- id (primary key)
- email
- name
- auth_provider (apple/google)
- auth_id
- created_at

### FoodEntries Table
- id (primary key)
- user_id (foreign key)
- image_url
- food_name_kr (Korean name)
- calories
- protein
- carbs
- fats
- timestamp
- created_at

## Korean Localization
- All UI text in Korean
- Korean date/time formatting
- Food names translated to Korean
- Number formatting appropriate for Korean locale

## Development Priorities
1. Set up Flask backend with PostgreSQL connection
2. Implement authentication endpoints (Apple + Google)
3. Create image upload endpoint and OpenAI Vision API integration
4. Build SwiftUI app structure with three tabs
5. Implement camera functionality
6. Design and implement home feed UI
7. Connect frontend to backend APIs
8. Deploy to Heroku

## Design Guidelines
- Clean, minimal interface (inspired by Cal AI)
- Focus on visual food journal aesthetic
- Smooth animations and transitions
- Korean typography and design sensibilities
- Accessible color contrast for calorie/macro overlays on photos

## Code Style
- Follow PEP 8 for Python/Flask code
- Use Swift naming conventions and SwiftUI best practices
- Write clear, documented code with comments in English
- Include error handling and user-friendly error messages (in Korean)

## Environment Variables Needed
- `DATABASE_URL` - Heroku PostgreSQL connection string
- `APPLE_CLIENT_ID` - Apple Sign-In credentials
- `APPLE_CLIENT_SECRET` - Apple Sign-In credentials
- `GOOGLE_CLIENT_ID` - Google Sign-In credentials
- `GOOGLE_CLIENT_SECRET` - Google Sign-In credentials
- `OPENAI_API_KEY` - OpenAI API key for Vision API
- `FLASK_SECRET_KEY` - Flask secret key
- `JWT_SECRET_KEY` - JWT secret for tokens

## OpenAI Vision Prompt Template
When analyzing food images, use a prompt similar to:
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

## Notes
- Start with MVP: basic photo capture, AI analysis, and simple journal view
- Ensure responsive error handling if OpenAI API fails or returns unclear results
- Consider image compression before upload to save bandwidth and API costs
- Implement retry logic for API failures
- Plan for future features: manual entry editing, export data, nutrition goals
- Monitor OpenAI API usage and costs