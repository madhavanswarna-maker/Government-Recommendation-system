from app import create_app
from extensions import db
from models import Feedback, Scheme, User
import random
from datetime import datetime, timedelta

app = create_app()

with app.app_context():
    print("Seeding dummy feedback data...")
    
    # Get schemes
    schemes = Scheme.query.all()
    if not schemes:
        print("No schemes found. Run dummy_data.py first.")
        exit()
        
    # Get users (if any) or create a dummy user context
    # Ideally should link to real user IDs but for quick test any valid ID works
    # Check if we have users, if not, use ID 1 assuming it might exist or fail gracefully
    users = User.query.all()
    user_ids = [u.id for u in users] if users else [1]
    
    actions = ['viewed', 'applied', 'liked', 'disliked', 'shared']
    
    # Create 20 random feedback entries
    for _ in range(20):
        scheme = random.choice(schemes)
        action = random.choice(actions)
        user_id = random.choice(user_ids)
        
        # Random time within last 24 hours
        time_offset = random.randint(0, 1440) # minutes
        timestamp = datetime.utcnow() - timedelta(minutes=time_offset)
        
        feedback = Feedback(
            user_id=user_id,
            scheme_id=scheme.id,
            action=action,
            timestamp=timestamp
        )
        db.session.add(feedback)
    
    db.session.commit()
    print("Successfully added 20 dummy feedback entries.")
