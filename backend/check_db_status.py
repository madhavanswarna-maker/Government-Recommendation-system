from app import create_app
from extensions import db
from models import User, UserProfile, Scheme
from sqlalchemy import text

app = create_app()

with app.app_context():
    try:
        # Try to connect
        db.session.execute(text('SELECT 1'))
        print("Database connection: SUCCESS")
        
        # Check counts
        user_count = User.query.count()
        profile_count = UserProfile.query.count()
        scheme_count = Scheme.query.count()
        
        print(f"Users: {user_count}")
        print(f"Profiles: {profile_count}")
        print(f"Schemes: {scheme_count}")
        
        if scheme_count == 0:
            print("WARNING: No schemes found. Run dummy_data.py")
            
    except Exception as e:
        print(f"Database connection: FAILED")
        print(f"Error: {e}")
