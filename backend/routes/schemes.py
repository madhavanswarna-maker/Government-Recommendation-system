from flask import Blueprint, request, jsonify
from extensions import db
from models import Scheme, Feedback, User, UserProfile

schemes_bp = Blueprint('schemes', __name__)

@schemes_bp.route('/', methods=['GET'])
def get_schemes():
    schemes = Scheme.query.all()
    # Serialize schemes
    result = []
    for s in schemes:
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
            "benefit_amount_ta": s.benefit_amount_ta,
            "required_documents": s.required_documents,
            "income_limit": s.income_limit,
            "age_min": s.age_min,
            "age_max": s.age_max,
            "gender_criteria": s.gender_criteria,
            "state": s.state,
            "portal_link": s.portal_link
        })
    return jsonify(result), 200

@schemes_bp.route('/', methods=['POST'])
def create_scheme():
    # TODO: Add admin verification middleware
    data = request.get_json()
    new_scheme = Scheme(
        name=data['name'],
        name_hi=data.get('name_hi'),
        name_ta=data.get('name_ta'),
        description=data.get('description'),
        description_hi=data.get('description_hi'),
        description_ta=data.get('description_ta'),
        benefit_amount=data.get('benefit_amount'),
        benefit_amount_hi=data.get('benefit_amount_hi'),
        benefit_amount_ta=data.get('benefit_amount_ta'),
        income_limit=data.get('income_limit'),
        age_min=data.get('age_min'),
        age_max=data.get('age_max'),
        gender_criteria=data.get('gender_criteria'),
        required_documents=data.get('required_documents'),
        state=data.get('state')
    )
    db.session.add(new_scheme)
    db.session.commit()
    return jsonify({"message": "Scheme added successfully", "id": new_scheme.id}), 201

@schemes_bp.route('/<int:id>', methods=['DELETE'])
def delete_scheme(id):
    # TODO: Add admin verification middleware
    scheme = Scheme.query.get(id)
    if not scheme:
        return jsonify({"message": "Scheme not found"}), 404
    db.session.delete(scheme)
    db.session.commit()
    return jsonify({"message": "Scheme deleted"}), 200

@schemes_bp.route('/trending', methods=['GET'])
def get_trending_schemes():
    # Simulation: Get random 3 schemes as "trending"
    from sqlalchemy.sql.expression import func
    schemes = Scheme.query.order_by(func.random()).limit(3).all()
    result = []
    for s in schemes:
        result.append({
            "id": s.id,
            "name": s.name,
            "name_hi": s.name_hi,
            "name_ta": s.name_ta,
            "description": s.description,
            "state": s.state
        })
    return jsonify(result), 200

@schemes_bp.route('/<int:id>', methods=['PUT'])
def update_scheme(id):
    scheme = Scheme.query.get(id)
    if not scheme:
        return jsonify({"message": "Scheme not found"}), 404
    
    data = request.get_json()
    scheme.name = data.get('name', scheme.name)
    scheme.name_hi = data.get('name_hi', scheme.name_hi)
    scheme.name_ta = data.get('name_ta', scheme.name_ta)
    
    scheme.description = data.get('description', scheme.description)
    scheme.description_hi = data.get('description_hi', scheme.description_hi)
    scheme.description_ta = data.get('description_ta', scheme.description_ta)
    
    scheme.benefit_amount = data.get('benefit_amount', scheme.benefit_amount)
    scheme.benefit_amount_hi = data.get('benefit_amount_hi', scheme.benefit_amount_hi)
    scheme.benefit_amount_ta = data.get('benefit_amount_ta', scheme.benefit_amount_ta)
    
    scheme.income_limit = data.get('income_limit', scheme.income_limit)
    # ... update other fields as needed ...
    
    db.session.commit()
    return jsonify({"message": "Scheme updated successfully"}), 200

@schemes_bp.route('/<int:id>/applications', methods=['GET'])
def get_scheme_applications(id):
    # Get scheme details first
    scheme = Scheme.query.get(id)
    if not scheme:
        return jsonify({"message": "Scheme not found"}), 404
        
    # Get all 'applied' feedback for this scheme
    feedbacks = Feedback.query.filter_by(scheme_id=id, action='applied').all()
    
    applicants = []
    for f in feedbacks:
        user = f.user
        if user:
            profile = user.profile
            applicants.append({
                "user_id": user.id,
                "name": profile.name if profile else "Profile Not Completed",
                "email": user.email,
                "applied_date": f.timestamp.strftime('%Y-%m-%d %H:%M'),
                "district": profile.district if profile else "N/A",
                "state": profile.state if profile else "N/A"
            })
    
    return jsonify({
        "scheme_name": scheme.name,
        "total_applications": len(applicants),
        "applicants": applicants
    }), 200
