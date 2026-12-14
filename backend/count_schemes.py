from app import create_app
from models import Scheme

app = create_app()

with app.app_context():
    count = Scheme.query.count()
    print(f"Total Schemes: {count}")
