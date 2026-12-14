from app import create_app
from extensions import db
from models import Feedback, Scheme, User

app = create_app()

with app.app_context():
    print("--- Checking Schemes ---")
    schemes = Scheme.query.all()
    for s in schemes:
        print(f"ID: {s.id}, Name: {s.name}")

    print("\n--- Checking Feedback (Applied) ---")
    applied = Feedback.query.filter_by(action='applied').all()
    if not applied:
        print("NO 'applied' feedback found in database.")
    else:
        for f in applied:
            print(f"User: {f.user_id}, Scheme: {f.scheme_id}, Date: {f.timestamp}")

    print("\n--- Checking All Feedback ---")
    all_fb = Feedback.query.all()
    print(f"Total Feedback Entries: {len(all_fb)}")
    for f in all_fb[:5]:
        print(f"Action: {f.action}, Scheme: {f.scheme_id}, User: {f.user_id}")
