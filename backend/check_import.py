try:
    from flask_sqlalchemy import SQLAlchemy
    print("Import successful")
except ImportError as e:
    print(f"Import failed: {e}")
except Exception as e:
    print(f"Error: {e}")
