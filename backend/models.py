from extensions import db
from datetime import datetime
import bcrypt

class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    email = db.Column(db.String(120), unique=True, nullable=False)
    password_hash = db.Column(db.String(128))
    role = db.Column(db.String(20), default='user') # 'user' or 'admin'
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    profile = db.relationship('UserProfile', backref='user', uselist=False)

    def set_password(self, password):
        self.password_hash = bcrypt.hashpw(password.encode('utf-8'), bcrypt.gensalt()).decode('utf-8')

    def check_password(self, password):
        return bcrypt.checkpw(password.encode('utf-8'), self.password_hash.encode('utf-8'))

class UserProfile(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('user.id'), unique=True, nullable=False)
    name = db.Column(db.String(100))
    age = db.Column(db.Integer)
    gender = db.Column(db.String(20))
    category = db.Column(db.String(50)) # e.g., General, OBC, SC/ST
    income = db.Column(db.Float)
    occupation = db.Column(db.String(100))
    state = db.Column(db.String(50))
    district = db.Column(db.String(50))
    special_status = db.Column(db.String(200)) # JSON string or specific list: "Widow", "Student", etc.

class Scheme(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(200), nullable=False)
    name_hi = db.Column(db.String(200))
    name_ta = db.Column(db.String(200))
    
    description = db.Column(db.Text)
    description_hi = db.Column(db.Text)
    description_ta = db.Column(db.Text)
    
    benefit_amount = db.Column(db.String(100))
    benefit_amount_hi = db.Column(db.String(100))
    benefit_amount_ta = db.Column(db.String(100))
    
    income_limit = db.Column(db.Float)
    age_min = db.Column(db.Integer)
    age_max = db.Column(db.Integer)
    gender_criteria = db.Column(db.String(20)) # 'Any', 'Male', 'Female'
    category_criteria = db.Column(db.String(200)) # JSON list allowed categories
    required_documents = db.Column(db.Text)
    state = db.Column(db.String(50)) # 'Central' or specific state
    portal_link = db.Column(db.String(200)) # URL to apply

class Feedback(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('user.id'))
    scheme_id = db.Column(db.Integer, db.ForeignKey('scheme.id'))
    action = db.Column(db.String(50)) # 'applied', 'liked', 'disliked', 'viewed'
    timestamp = db.Column(db.DateTime, default=datetime.utcnow)
    
    user = db.relationship('User', backref='feedbacks')
    scheme = db.relationship('Scheme', backref='feedbacks')

class Analytics(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    metric_name = db.Column(db.String(100))
    metric_value = db.Column(db.Float)
    timestamp = db.Column(db.DateTime, default=datetime.utcnow)
