"""API routes for Foodly backend."""
import os
from datetime import datetime
from flask import Blueprint, request, jsonify
from werkzeug.utils import secure_filename
from PIL import Image
import io
from app import db
from models import User, FoodEntry
from openai_service import analyze_food_image

api_bp = Blueprint('api', __name__)

ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg', 'heic'}
MAX_IMAGE_SIZE = (1024, 1024)  # Max dimensions for compression


def allowed_file(filename):
    """Check if file extension is allowed."""
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS


def compress_image(image_file, max_size=MAX_IMAGE_SIZE):
    """Compress image to reduce file size."""
    try:
        img = Image.open(image_file)

        # Convert RGBA to RGB if necessary
        if img.mode in ('RGBA', 'P'):
            img = img.convert('RGB')

        # Resize if larger than max_size
        img.thumbnail(max_size, Image.Resampling.LANCZOS)

        # Save to bytes buffer
        buffer = io.BytesIO()
        img.save(buffer, format='JPEG', quality=85, optimize=True)
        buffer.seek(0)

        return buffer
    except Exception as e:
        raise ValueError(f"Failed to compress image: {str(e)}")


@api_bp.route('/upload', methods=['POST'])
def upload_image():
    """
    Upload and analyze food image using OpenAI Vision API.

    Returns:
        JSON with food analysis (food_name_kr, calories, protein, carbs, fats)
    """
    # Check if image file is in request
    if 'image' not in request.files:
        return jsonify({'error': '이미지 파일이 필요합니다'}), 400

    file = request.files['image']

    if file.filename == '':
        return jsonify({'error': '파일이 선택되지 않았습니다'}), 400

    if not allowed_file(file.filename):
        return jsonify({'error': '지원하지 않는 파일 형식입니다'}), 400

    try:
        # Compress image
        compressed_image = compress_image(file)

        # Save image to local storage
        filename = secure_filename(f"{datetime.now().timestamp()}_{file.filename}")
        upload_folder = os.getenv('UPLOAD_FOLDER', 'uploads')
        os.makedirs(upload_folder, exist_ok=True)
        filepath = os.path.join(upload_folder, filename)

        with open(filepath, 'wb') as f:
            f.write(compressed_image.getvalue())

        # Analyze image with OpenAI Vision API
        compressed_image.seek(0)
        analysis_result = analyze_food_image(compressed_image)

        # Add image_url to result
        analysis_result['image_url'] = f"/uploads/{filename}"

        return jsonify(analysis_result), 200

    except ValueError as e:
        return jsonify({'error': str(e)}), 400
    except Exception as e:
        return jsonify({'error': f'이미지 처리 중 오류가 발생했습니다: {str(e)}'}), 500


@api_bp.route('/entries', methods=['POST'])
def create_entry():
    """
    Create a new food entry.

    Request JSON:
        {
            "user_id": int,
            "image_url": str,
            "food_name_kr": str,
            "calories": int,
            "protein": float,
            "carbs": float,
            "fats": float
        }
    """
    try:
        data = request.get_json()

        # Validate required fields
        required_fields = ['user_id', 'image_url', 'food_name_kr', 'calories', 'protein', 'carbs', 'fats']
        for field in required_fields:
            if field not in data:
                return jsonify({'error': f'필수 필드가 누락되었습니다: {field}'}), 400

        # Create food entry
        entry = FoodEntry(
            user_id=data['user_id'],
            image_url=data['image_url'],
            food_name_kr=data['food_name_kr'],
            calories=data['calories'],
            protein=data['protein'],
            carbs=data['carbs'],
            fats=data['fats']
        )

        db.session.add(entry)
        db.session.commit()

        # Refresh to get auto-generated fields (id, timestamps)
        db.session.refresh(entry)

        return jsonify(entry.to_dict()), 201

    except Exception as e:
        db.session.rollback()
        # Log the full error for debugging
        import traceback
        print(f"Error creating entry: {str(e)}")
        print(traceback.format_exc())
        return jsonify({'error': f'항목 생성 중 오류가 발생했습니다: {str(e)}'}), 500


@api_bp.route('/entries', methods=['GET'])
def get_entries():
    """
    Get all food entries for a user.

    Query params:
        user_id: int (required)
        limit: int (optional, default 50)
    """
    user_id = request.args.get('user_id', type=int)

    if not user_id:
        return jsonify({'error': 'user_id가 필요합니다'}), 400

    limit = request.args.get('limit', type=int, default=50)

    try:
        entries = FoodEntry.query.filter_by(user_id=user_id) \
            .order_by(FoodEntry.timestamp.desc()) \
            .limit(limit) \
            .all()

        return jsonify([entry.to_dict() for entry in entries]), 200

    except Exception as e:
        return jsonify({'error': f'항목 조회 중 오류가 발생했습니다: {str(e)}'}), 500


@api_bp.route('/entries/<date>', methods=['GET'])
def get_entries_by_date(date):
    """
    Get food entries for a specific date.

    URL params:
        date: str (format: YYYY-MM-DD)

    Query params:
        user_id: int (required)
    """
    user_id = request.args.get('user_id', type=int)

    if not user_id:
        return jsonify({'error': 'user_id가 필요합니다'}), 400

    try:
        # Parse date
        target_date = datetime.strptime(date, '%Y-%m-%d').date()

        # Query entries for that day
        entries = FoodEntry.query.filter(
            FoodEntry.user_id == user_id,
            db.func.date(FoodEntry.timestamp) == target_date
        ).order_by(FoodEntry.timestamp.desc()).all()

        return jsonify([entry.to_dict() for entry in entries]), 200

    except ValueError:
        return jsonify({'error': '날짜 형식이 올바르지 않습니다 (YYYY-MM-DD)'}), 400
    except Exception as e:
        return jsonify({'error': f'항목 조회 중 오류가 발생했습니다: {str(e)}'}), 500


@api_bp.route('/entries/<int:entry_id>', methods=['DELETE'])
def delete_entry(entry_id):
    """
    Delete a food entry.

    URL params:
        entry_id: int
    """
    try:
        entry = db.session.get(FoodEntry, entry_id)

        if not entry:
            return jsonify({'error': '항목을 찾을 수 없습니다'}), 404

        # Delete associated image file
        if entry.image_url and entry.image_url.startswith('/uploads/'):
            filepath = entry.image_url.lstrip('/')
            if os.path.exists(filepath):
                os.remove(filepath)

        db.session.delete(entry)
        db.session.commit()

        return jsonify({'message': '항목이 삭제되었습니다'}), 200

    except Exception as e:
        db.session.rollback()
        return jsonify({'error': f'항목 삭제 중 오류가 발생했습니다: {str(e)}'}), 500
