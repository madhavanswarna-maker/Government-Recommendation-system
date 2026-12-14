from flask import Flask
from flask_cors import CORS
from config import Config
from extensions import db, migrate

def create_app(config_class=Config):
    app = Flask(__name__)
    app.config.from_object(config_class)

    db.init_app(app)
    migrate.init_app(app, db)
    CORS(app)

    from routes.auth import auth_bp
    from routes.schemes import schemes_bp
    from routes.recommendations import recommendations_bp
    from routes.profile import profile_bp
    from routes.analytics import analytics_bp

    app.register_blueprint(auth_bp, url_prefix='/api/auth')
    app.register_blueprint(schemes_bp, url_prefix='/api/schemes')
    app.register_blueprint(recommendations_bp, url_prefix='/api/recommendations')
    app.register_blueprint(profile_bp, url_prefix='/api/profile')
    app.register_blueprint(analytics_bp, url_prefix='/api/analytics')

    @app.route('/')
    def index():
        return {"message": "Welcome to the AI-Based Government Scheme Recommendation System API"}

    return app

if __name__ == '__main__':
    app = create_app()
    app.run(debug=True, port=5000) # Trigger reload
