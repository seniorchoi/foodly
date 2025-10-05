from datetime import datetime
from app import db


class User(db.Model):
    """User model for authentication and profile."""
    __tablename__ = 'users'

    id = db.Column(db.Integer, primary_key=True)
    email = db.Column(db.String(120), unique=True, nullable=False, index=True)
    name = db.Column(db.String(100), nullable=False)
    auth_provider = db.Column(db.String(20), nullable=False)  # 'apple' or 'google'
    auth_id = db.Column(db.String(255), unique=True, nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow, nullable=False)

    # Relationship to food entries
    food_entries = db.relationship('FoodEntry', backref='user', lazy=True, cascade='all, delete-orphan')

    def __repr__(self):
        return f'<User {self.email}>'

    def to_dict(self):
        """Convert user to dictionary."""
        return {
            'id': self.id,
            'email': self.email,
            'name': self.name,
            'auth_provider': self.auth_provider,
            'created_at': self.created_at.isoformat()
        }


class FoodEntry(db.Model):
    """Food entry model for tracking meals."""
    __tablename__ = 'food_entries'

    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False, index=True)
    image_url = db.Column(db.String(500), nullable=False)
    food_name_kr = db.Column(db.String(200), nullable=False)  # Korean name of the food
    calories = db.Column(db.Integer, nullable=False)
    protein = db.Column(db.Float, nullable=False)  # in grams
    carbs = db.Column(db.Float, nullable=False)    # in grams
    fats = db.Column(db.Float, nullable=False)     # in grams
    timestamp = db.Column(db.DateTime, default=datetime.utcnow, nullable=False, index=True)
    created_at = db.Column(db.DateTime, default=datetime.utcnow, nullable=False)

    def __repr__(self):
        return f'<FoodEntry {self.food_name_kr} - {self.calories} cal>'

    def to_dict(self):
        """Convert food entry to dictionary."""
        return {
            'id': self.id,
            'user_id': self.user_id,
            'image_url': self.image_url,
            'food_name_kr': self.food_name_kr,
            'calories': self.calories,
            'protein': self.protein,
            'carbs': self.carbs,
            'fats': self.fats,
            'timestamp': self.timestamp.isoformat(),
            'created_at': self.created_at.isoformat()
        }
