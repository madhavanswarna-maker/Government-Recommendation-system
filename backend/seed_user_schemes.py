from app import create_app
from extensions import db
from models import Scheme

app = create_app()

new_schemes = [
    # 1. Education Schemes
    {"name": "National Scholarship Portal", "description": "Education scheme over the National Scholarship Portal", "category_label": "Education"},
    {"name": "Post Matric Scholarship for SC Students", "description": "Post Matric Scholarship for SC Students", "category_label": "Education"},
    {"name": "Pre Matric Scholarship Scheme", "description": "Pre Matric Scholarship Scheme", "category_label": "Education"},
    {"name": "AICTE Pragati Scholarship", "description": "AICTE Pragati Scholarship", "category_label": "Education"},
    {"name": "AICTE Saksham Scholarship", "description": "AICTE Saksham Scholarship", "category_label": "Education"},
    {"name": "Central Sector Scheme of Scholarships", "description": "Central Sector Scheme of Scholarships", "category_label": "Education"},

    # 2. Farmer & Agriculture Schemes
    {"name": "PM-KISAN", "description": "Farmer & Agriculture scheme PM-KISAN", "category_label": "Agriculture"},
    {"name": "Pradhan Mantri Fasal Bima Yojana", "description": "Farmer & Agriculture scheme Pradhan Mantri Fasal Bima Yojana", "category_label": "Agriculture"},
    {"name": "Kisan Credit Card", "description": "Kisan Credit Card for farmers", "category_label": "Agriculture"},
    {"name": "PM Kusum Yojana", "description": "PM Kusum Yojana", "category_label": "Agriculture"},
    {"name": "National Livestock Mission", "description": "National Livestock Mission", "category_label": "Agriculture"},

    # 3. Employment & Business Schemes
    {"name": "Mahatma Gandhi National Rural Employment Guarantee Act", "description": "MGNREGA employment scheme", "category_label": "Business"},
    {"name": "Pradhan Mantri Mudra Yojana", "description": "Business scheme Mudra Yojana", "category_label": "Business"},
    {"name": "Stand Up India Scheme", "description": "Stand Up India Scheme", "category_label": "Business"},
    {"name": "Startup India", "description": "Startup India program", "category_label": "Business"},
    {"name": "Prime Minister Employment Generation Programme", "description": "PM Employment Generation", "category_label": "Business"},

    # 4. Women-Centric Schemes
    {"name": "Beti Bachao Beti Padhao", "description": "Women-centric scheme Beti Bachao Beti Padhao", "category_label": "Women-Centric"},
    {"name": "Pradhan Mantri Matru Vandana Yojana", "description": "Maternity benefit scheme PMMVY", "category_label": "Women-Centric"},
    {"name": "One Stop Centre Scheme", "description": "One Stop Centre Scheme for women", "category_label": "Women-Centric"},
    {"name": "Mahila Shakti Kendra", "description": "Mahila Shakti Kendra scheme", "category_label": "Women-Centric"},

    # 5. Senior Citizen Schemes
    {"name": "Indira Gandhi National Old Age Pension Scheme", "description": "Old age pension IGNOAPS", "category_label": "Senior Citizen"},
    {"name": "Pradhan Mantri Vaya Vandana Yojana", "description": "Pension scheme PMVVY", "category_label": "Senior Citizen"},
    {"name": "Senior Citizens Savings Scheme", "description": "Senior Citizens Savings Scheme", "category_label": "Senior Citizen"},

    # 6. Disability Schemes
    {"name": "Deendayal Disabled Rehabilitation Scheme", "description": "Deendayal Disabled Rehabilitation Scheme", "category_label": "Disability"},
    {"name": "Accessible India Campaign", "description": "Accessible India Campaign", "category_label": "Disability"},
    {"name": "ADIP Scheme", "description": "ADIP Scheme for disabilities", "category_label": "Disability"},

    # 7. Housing & Poverty Schemes
    {"name": "Pradhan Mantri Awas Yojana", "description": "Housing scheme PMAY", "category_label": "Housing"},
    {"name": "Antyodaya Anna Yojana", "description": "Food security Antyodaya Anna Yojana", "category_label": "Housing"},
    {"name": "National Food Security Act", "description": "National Food Security Act", "category_label": "Housing"},

    # 8. Health Schemes
    {"name": "Ayushman Bharat", "description": "Health coverage Ayushman Bharat", "category_label": "Health"},
    {"name": "Rashtriya Swasthya Bima Yojana", "description": "Rashtriya Swasthya Bima Yojana health insurance", "category_label": "Health"},
    {"name": "Janani Suraksha Yojana", "description": "Janani Suraksha Yojana maternal health", "category_label": "Health"}
]

with app.app_context():
    count = 0
    for s_data in new_schemes:
        if not Scheme.query.filter_by(name=s_data['name']).first():
            # Minimal mapping into Scheme model fields
            scheme = Scheme(
                name=s_data['name'],
                description=s_data['description'],
                state="Central"
            )
            # Add conditions based on category for basic logic
            if s_data['category_label'] == "Education":
                 scheme.age_min = 10
                 scheme.age_max = 30
            elif s_data['category_label'] == "Women-Centric":
                 scheme.gender_criteria = "Female"
            elif s_data['category_label'] == "Senior Citizen":
                 scheme.age_min = 60
            
            db.session.add(scheme)
            count += 1
    
    db.session.commit()
    print(f"Successfully inserted {count} new schemes into the database.")
