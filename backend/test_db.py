"""Test database connection and basic CRUD operations."""
from app import create_app, db
from models import User, FoodEntry
from datetime import datetime


def test_database():
    """Test database connection and basic operations."""
    app = create_app()

    with app.app_context():
        print("Testing database connection...")

        # Test 1: Create a test user
        print("\n1. Creating test user...")
        test_user = User(
            email="test@foodly.com",
            name="Test User",
            auth_provider="google",
            auth_id="google_test_123"
        )
        db.session.add(test_user)
        db.session.commit()
        print(f"✓ Created user: {test_user}")

        # Test 2: Query the user
        print("\n2. Querying user...")
        user = User.query.filter_by(email="test@foodly.com").first()
        print(f"✓ Found user: {user.to_dict()}")

        # Test 3: Create a food entry
        print("\n3. Creating food entry...")
        food_entry = FoodEntry(
            user_id=user.id,
            image_url="/uploads/test.jpg",
            food_name_kr="김치찌개",
            calories=450,
            protein=25.5,
            carbs=35.0,
            fats=18.5
        )
        db.session.add(food_entry)
        db.session.commit()
        print(f"✓ Created food entry: {food_entry}")

        # Test 4: Query food entries for user
        print("\n4. Querying food entries...")
        entries = FoodEntry.query.filter_by(user_id=user.id).all()
        print(f"✓ Found {len(entries)} entries:")
        for entry in entries:
            print(f"  - {entry.to_dict()}")

        # Test 5: Update food entry
        print("\n5. Updating food entry...")
        food_entry.calories = 500
        db.session.commit()
        updated_entry = FoodEntry.query.get(food_entry.id)
        print(f"✓ Updated calories to: {updated_entry.calories}")

        # Test 6: Delete food entry
        print("\n6. Deleting food entry...")
        db.session.delete(food_entry)
        db.session.commit()
        remaining_entries = FoodEntry.query.filter_by(user_id=user.id).count()
        print(f"✓ Deleted entry. Remaining entries: {remaining_entries}")

        # Test 7: Delete user
        print("\n7. Deleting user...")
        db.session.delete(user)
        db.session.commit()
        user_count = User.query.count()
        print(f"✓ Deleted user. Total users: {user_count}")

        print("\n✅ All database tests passed!")


if __name__ == "__main__":
    test_database()
