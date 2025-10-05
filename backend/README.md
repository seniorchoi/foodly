# Foodly Backend API

Flask backend for Foodly - AI-powered calorie tracker for Korean market.

## Setup

### Prerequisites
- Python 3.12+
- PostgreSQL 16+
- OpenAI API key

### Installation

1. **Create and activate virtual environment:**
```bash
python3 -m venv venv
source venv/bin/activate  # On macOS/Linux
```

2. **Install dependencies:**
```bash
pip install -r requirements.txt
```

3. **Set up environment variables:**
```bash
cp .env.example .env
# Edit .env and add your configuration
```

Required environment variables:
- `OPENAI_API_KEY` - Your OpenAI API key
- `DATABASE_URL` - PostgreSQL connection string (default: `postgresql://localhost/foodly_dev`)
- `FLASK_SECRET_KEY` - Secret key for Flask sessions

4. **Create PostgreSQL database:**
```bash
createdb foodly_dev
```

5. **Run database migrations:**
```bash
export FLASK_APP=app.py
flask db upgrade
```

6. **Test database connection:**
```bash
python3 test_db.py
```

## Running the Server

### Development

**Important:** Always activate the virtual environment first!

```bash
# Activate virtual environment
source venv/bin/activate

# Run the server
python3 app.py
```

Server will run on `http://localhost:5000`

**Note:** Port 5000 may be used by macOS AirPlay Receiver. If you get "Address already in use" error, either:
- Disable AirPlay Receiver in System Settings → General → AirDrop & Handoff
- Or modify `app.py` to use a different port (e.g., 5001)

## API Endpoints

### Health Check
```
GET /health
GET /
```

### Image Upload & Analysis
```
POST /api/upload
Content-Type: multipart/form-data

Parameters:
- image: Image file (jpg, jpeg, png, heic)

Returns:
{
  "food_name_kr": "김치찌개",
  "calories": 450,
  "protein": 25.5,
  "carbs": 35.0,
  "fats": 18.5,
  "image_url": "/uploads/filename.jpg"
}
```

### Food Entries

**Create Entry:**
```
POST /api/entries
Content-Type: application/json

{
  "user_id": 1,
  "image_url": "/uploads/filename.jpg",
  "food_name_kr": "김치찌개",
  "calories": 450,
  "protein": 25.5,
  "carbs": 35.0,
  "fats": 18.5
}
```

**Get All Entries:**
```
GET /api/entries?user_id=1&limit=50
```

**Get Entries by Date:**
```
GET /api/entries/2025-10-05?user_id=1
```

**Delete Entry:**
```
DELETE /api/entries/1
```

## Testing

### Test Database Connection
```bash
python3 test_db.py
```

### Test API with curl

**Upload Image:**
```bash
curl -X POST http://localhost:5000/api/upload \
  -F "image=@/path/to/food.jpg"
```

**Create Entry:**
```bash
curl -X POST http://localhost:5000/api/entries \
  -H "Content-Type: application/json" \
  -d '{
    "user_id": 1,
    "image_url": "/uploads/test.jpg",
    "food_name_kr": "비빔밥",
    "calories": 550,
    "protein": 20.0,
    "carbs": 80.0,
    "fats": 15.0
  }'
```

**Get Entries:**
```bash
curl http://localhost:5000/api/entries?user_id=1
```

## Database Schema

### Users
- id (PK)
- email (unique)
- name
- auth_provider ('apple' or 'google')
- auth_id (unique)
- created_at

### FoodEntries
- id (PK)
- user_id (FK -> Users.id)
- image_url
- food_name_kr (Korean food name)
- calories
- protein (grams)
- carbs (grams)
- fats (grams)
- timestamp
- created_at

## Development Notes

- Images are automatically compressed to 1024x1024 max dimensions
- All user-facing error messages are in Korean
- OpenAI Vision API uses GPT-4o model with Korean prompts
- Retry logic (3 attempts) for OpenAI API calls
- Upload folder created automatically at `./uploads/`
