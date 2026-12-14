from flask import Blueprint, request, jsonify
from extensions import db
from models import UserProfile, Scheme
from ml.rule_engine import RuleEngine
from ml.ranker import SchemeRanker

recommendations_bp = Blueprint('recommendations', __name__)
rule_engine = RuleEngine()
ranker = SchemeRanker()

@recommendations_bp.route('/', methods=['POST'])
def get_recommendations():
    data = request.get_json()
    user_id = data.get('user_id')
    
    # Fetch user profile
    profile = UserProfile.query.filter_by(user_id=user_id).first()
    if not profile:
        return jsonify({"message": "User profile not found"}), 404

    # Fetch all schemes
    all_schemes = Scheme.query.all()
    
    eligible_schemes = []
    for scheme in all_schemes:
        if rule_engine.check_eligibility(profile, scheme):
            score = ranker.predict_score(profile, scheme)
            eligible_schemes.append({
                "scheme": scheme,
                "score": score
            })
    
    # Sort by score
    eligible_schemes.sort(key=lambda x: x['score'], reverse=True)
    
    # Serialize
    result = []
    for item in eligible_schemes[:10]: # Return top 10
        s = item['scheme']
        score = item['score']
        # Determine meter color
        if score >= 0.8:
            meter = "Green"
        elif score >= 0.5:
            meter = "Yellow"
        else:
            meter = "Red"

        # Compute a virtual category for display and filtering purposes
        category = "General"
        n = s.name.lower()
        if 'agri' in n or 'farm' in n or 'kisan' in n or 'kusum' in n or 'livestock' in n:
             category = "Farmer & Agriculture"
        elif 'edu' in n or 'scholar' in n or 'matric' in n or 'aicte' in n:
             category = "Education & Student"
        elif 'house' in n or 'awas' in n or 'anna' in n or 'food' in n:
             category = "Housing & Poverty"
        elif 'health' in n or 'ayushman' in n or 'bima' in n or 'suraksha' in n:
             category = "Health"
        elif 'women' in n or 'beti' in n or 'matru' in n or 'mahila' in n or 'centre' in n:
             category = "Women-Centric"
        elif 'senior' in n or 'pension' in n or 'vaya' in n:
             category = "Senior Citizen"
        elif 'disab' in n or 'accessible' in n or 'adip' in n:
             category = "Disability"
        elif 'employ' in n or 'business' in n or 'mudra' in n or 'startup' in n or 'nrega' in n or 'pmegp' in n:
             category = "Employment & Business"

        result.append({
            "id": s.id,
            "name": s.name,
            "name_hi": s.name_hi,
            "name_ta": s.name_ta,
            "description": s.description,
            "description_hi": s.description_hi,
            "description_ta": s.description_ta,
            "benefit_amount": s.benefit_amount,
            "benefit_amount_hi": s.benefit_amount_hi,
            "benefit_amount_ta": s.benefit_amount_ta,
            "income_limit": s.income_limit,
            "required_documents": s.required_documents,
            "portal_link": s.portal_link or "https://www.india.gov.in/",
            "category": category,
            "score": score,
            "match_status": meter
        })
        
    return jsonify(result), 200

@recommendations_bp.route('/feedback', methods=['POST'])
def submit_feedback():
    from models import Feedback
    data = request.get_json()
    
    user_id = data.get('user_id')
    scheme_id = data.get('scheme_id')
    action = data.get('action')
    
    if not user_id or not scheme_id or not action:
        return jsonify({"message": "Missing fields"}), 400

    # Prevent duplicate actions (especially 'applied', 'liked', 'disliked')
    existing_feedback = Feedback.query.filter_by(
        user_id=user_id, 
        scheme_id=scheme_id, 
        action=action
    ).first()

    if existing_feedback:
        return jsonify({"message": f"Already {action} this scheme"}), 200

    feedback = Feedback(user_id=user_id, scheme_id=scheme_id, action=action)
    db.session.add(feedback)
    db.session.commit()
    
    return jsonify({"message": "Feedback recorded successfully"}), 200
