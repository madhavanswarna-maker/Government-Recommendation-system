from app import create_app
from extensions import db
from models import Feedback, User, Scheme

app = create_app()

with app.app_context():
    print("Seeding application data...")
    
    # Get first user and scheme
    user = User.query.first()
    scheme = Scheme.query.first()
    
    if not user or not scheme:
        print("No user or scheme found to seed data.")
        exit()
        
    # Check if already applied
    existing = Feedback.query.filter_by(user_id=user.id, scheme_id=scheme.id, action='applied').first()
    
    if not existing:
        fb = Feedback(user_id=user.id, scheme_id=scheme.id, action='applied')
        db.session.add(fb)
        db.session.commit()
        print(f"Added 'applied' feedback for User {user.id} on Scheme {scheme.id}")
    else:
        print(f"User {user.id} already applied to Scheme {scheme.id}")

    # Add another one for good measure if we have more users
    users = User.query.all()
    if len(users) > 1:
        u2 = users[1]
        fb2 = Feedback(user_id=u2.id, scheme_id=scheme.id, action='applied')
        db.session.add(fb2)
        db.session.commit()
        print(f"Added 'applied' feedback for User {u2.id} on Scheme {scheme.id}")

    print("Seeding complete.")
