from app import create_app
from extensions import db
from models import Feedback

app = create_app()

with app.app_context():
    print("Clearing all feedback data...")
    try:
        num_deleted = db.session.query(Feedback).delete()
        db.session.commit()
        print(f"Successfully deleted {num_deleted} feedback entries.")
        print("Analytics should now show 0/Empty until real actions are performed.")
    except Exception as e:
        db.session.rollback()
        print(f"Error clearing data: {e}")
