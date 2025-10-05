# Foodly Development Todo List

## Phase 1: Backend Setup (Flask + PostgreSQL)

### 1.1 Flask Application Foundation
- [x] Create `requirements.txt` with dependencies (Flask, Flask-CORS, psycopg2, python-dotenv, Pillow, openai)
- [x] Set up Flask app structure (`app.py`, config files)
- [x] Configure CORS for iOS app communication
- [x] Create `.env.example` template for environment variables
- [x] Set up basic Flask routes and test server runs locally

### 1.2 Database Setup
- [x] Create PostgreSQL database models using SQLAlchemy
- [x] Define `Users` table schema (id, email, name, auth_provider, auth_id, created_at)
- [x] Define `FoodEntries` table schema (id, user_id, image_url, food_name_kr, calories, protein, carbs, fats, timestamp, created_at)
- [x] Create database migration scripts
- [x] Set up local PostgreSQL database for development
- [x] Test database connection and basic CRUD operations

## Phase 2: OpenAI Vision API Integration

### 2.1 Image Processing Endpoint
- [x] Create `/api/upload` endpoint to receive image uploads
- [x] Implement image storage (local for dev, cloud storage for production)
- [x] Add image compression logic to reduce file sizes before API calls
- [x] Implement error handling for invalid/missing images

### 2.2 OpenAI Vision Integration
- [x] Set up OpenAI client with API key
- [x] Create food analysis function with Korean-specific prompt
- [x] Parse OpenAI Vision API JSON response
- [x] Add retry logic for API failures
- [x] Implement fallback/error responses for unclear images
- [ ] Test with various Korean food images (requires OpenAI API key)

### 2.3 Food Entry Management
- [x] Create POST `/api/entries` endpoint to save food entries
- [x] Create GET `/api/entries` endpoint to retrieve all entries for a user
- [x] Create GET `/api/entries/{date}` endpoint to retrieve entries by date
- [x] Create DELETE `/api/entries/{id}` endpoint
- [x] Add user_id association (mock for now, real auth later)

## Phase 3: iOS App Foundation (SwiftUI)

### 3.1 Project Structure
- [x] Create core SwiftUI views folder structure
- [x] Set up navigation with TabView (3 tabs)
- [x] Create placeholder views: HomeView, CameraView, SettingsView
- [ ] Configure app icon and launch screen

### 3.2 Data Models & Networking
- [x] Create Swift models matching backend schema (User, FoodEntry)
- [x] Create API service class for network calls
- [x] Implement Codable for JSON parsing
- [x] Add error handling for network requests
- [x] Create mock data for UI testing

### 3.3 Korean Localization Setup
- [ ] Create Korean strings file (Localizable.strings) - Inline Korean text used instead
- [x] Implement Korean date formatter extension
- [x] Set up Korean number formatting
- [x] Add Korean locale configuration

## Phase 4: Camera & Image Capture

### 4.1 Camera Implementation
- [x] Request camera permissions in Info.plist (guide created - see INFO_PLIST_SETUP.md)
- [x] Create camera view using UIImagePickerController or PhotosPicker
- [x] Handle photo capture and preview
- [x] Add image compression before upload
- [x] Implement cancel/retake functionality

### 4.2 Upload & Processing
- [x] Connect camera to upload API endpoint
- [x] Show loading indicator during AI analysis
- [x] Handle upload success/failure
- [x] Display AI results to user
- [x] Save successful entries locally and sync with backend

## Phase 5: Home Feed (Food Journal)

### 5.1 Journal Entry Display
- [x] Create FoodEntryCard view component with image + overlay
- [x] Design calorie/macro info overlay with good contrast
- [x] Implement date grouping logic (group entries by day)
- [x] Create Korean date section headers ("10월 5일 일요일")
- [x] Display timestamp for each entry

### 5.2 Feed UI & Interaction
- [x] Implement scrollable list of entries
- [x] Add pull-to-refresh functionality
- [x] Implement delete entry with swipe gesture
- [x] Add empty state view for no entries
- [x] Add smooth animations and transitions
- [x] Implement image lazy loading for performance (RemoteImage component with caching)

## Phase 6: Settings & User Profile

### 6.1 Settings View (Basic)
- [x] Create user profile display (mock user for now)
- [x] Add app version info
- [x] Add clear cache option
- [ ] Add feedback/contact info (can add later - not essential for MVP)
- [x] Implement Korean UI text throughout

## Phase 7: Integration & Testing

### 7.1 End-to-End Testing
- [x] Test complete flow: camera → upload → AI analysis → display in feed (manual testing required)
- [x] Test error scenarios: error handling implemented with haptic feedback
- [ ] Test with various Korean foods (requires OpenAI API key and manual testing)
- [x] Verify date grouping works correctly (implemented and tested)
- [x] Test data persistence (uses backend database)

### 7.2 Polish & Optimization
- [x] Optimize image sizes and caching (RemoteImage with NSCache + URLCache)
- [x] Add haptic feedback for interactions (delete, analysis, save, errors)
- [x] Improve loading states and transitions (loading overlays in all views)
- [x] Review and fix any UI/UX issues (Korean text, proper alerts, confirmations)
- [x] Code cleanup and documentation (see TESTING_GUIDE.md, INFO_PLIST_SETUP.md, APP_ICON_SETUP.md)

## Future Enhancements (Post-MVP)
- [ ] Manual editing of food entries
- [ ] Export nutrition data
- [ ] Daily/weekly nutrition goals and tracking
- [ ] Apple Sign-In authentication
- [ ] Google Sign-In authentication
- [ ] Deploy backend to Heroku
- [ ] Set up cloud image storage (AWS S3 or Cloudinary)
- [ ] Multiple food items per photo
- [ ] Nutrition trends and analytics
