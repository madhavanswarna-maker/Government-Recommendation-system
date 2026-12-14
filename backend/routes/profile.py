from flask import Blueprint, request, jsonify
from extensions import db
from models import UserProfile, User
from ml.nlp_engine import NLPEngine

profile_bp = Blueprint('profile', __name__)
nlp_engine = NLPEngine()

@profile_bp.route('/', methods=['POST'])
def create_update_profile():
    data = request.get_json()
    user_id = data.get('user_id')
    
    if not user_id:
        return jsonify({"message": "User ID is required"}), 400

    profile = UserProfile.query.filter_by(user_id=user_id).first()
    
    if not profile:
        profile = UserProfile(user_id=user_id)
        db.session.add(profile)
    
    # Update fields
    profile.name = data.get('name', profile.name)
    profile.age = data.get('age', profile.age)
    profile.gender = data.get('gender', profile.gender)
    profile.category = data.get('category', profile.category)
    profile.income = data.get('income', profile.income)
    profile.occupation = data.get('occupation', profile.occupation)
    profile.state = data.get('state', profile.state)
    profile.district = data.get('district', profile.district)
    profile.special_status = data.get('special_status', profile.special_status)

    db.session.commit()
    
    return jsonify({"message": "Profile updated successfully", "profile": {
        "id": profile.id,
        "name": profile.name,
        "age": profile.age
    }}), 200

@profile_bp.route('/<int:user_id>', methods=['GET'])
def get_profile(user_id):
    profile = UserProfile.query.filter_by(user_id=user_id).first()
    if not profile:
         return jsonify({"message": "Profile not found"}), 404
    
    return jsonify({
        "name": profile.name,
        "age": profile.age,
        "gender": profile.gender,
        "category": profile.category,
        "income": profile.income,
        "occupation": profile.occupation,
        "state": profile.state,
        "district": profile.district,
        "special_status": profile.special_status
    }), 200

@profile_bp.route('/<int:user_id>/stats', methods=['GET'])
def get_user_stats(user_id):
    from models import Feedback
    # Count how many schemes the user has 'applied' to
    applied_count = Feedback.query.filter_by(user_id=user_id, action='applied').count()
    return jsonify({"applications_count": applied_count}), 200

@profile_bp.route('/<int:user_id>/applications', methods=['GET'])
def get_user_applications(user_id):
    from models import Feedback, Scheme
    from datetime import timedelta
    # Get all feedback entries where user 'applied'
    applications = Feedback.query.filter_by(user_id=user_id, action='applied').order_by(Feedback.timestamp.desc()).all()
    
    app_list = []
    for app in applications:
        scheme = Scheme.query.get(app.scheme_id)
        if scheme:
            # Convert UTC to IST (+5:30)
            ist_time = app.timestamp + timedelta(hours=5, minutes=30)
            app_list.append({
                "id": app.id,
                "scheme_id": scheme.id,
                "scheme_name": scheme.name,
                "applied_on": ist_time.strftime('%B %d, %Y at %I:%M %p (IST)'),
                "status": "In Progress" # We mock "In Progress" as a typical status tracking marker
            })
            
    return jsonify(app_list), 200

@profile_bp.route('/parse', methods=['POST'])
def parse_profile_text():
    data = request.get_json()
    text = data.get('text')
    if not text:
        return jsonify({"message": "Text is required"}), 400
    
    extracted_data = nlp_engine.parse_text(text)
    return jsonify(extracted_data), 200


