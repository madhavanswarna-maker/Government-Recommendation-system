from app import create_app
from extensions import db
from models import Scheme

app = create_app()

new_schemes = [
    # 1. Education Schemes
    {
        "name": "National Scholarship Portal", 
        "description": "Education scheme over the National Scholarship Portal", 
        "category_label": "Education",
        "benefit_amount": "₹10,000 per year (UG students), ₹20,000 per year (PG students)",
        "required_documents": "Aadhaar Card, 10th & 12th Marksheet, Income Certificate, Caste Certificate, Bonafide Certificate, Bank Passbook copy, Passport size photo"
    },
    {
        "name": "Post Matric Scholarship for SC Students", 
        "description": "Post Matric Scholarship for SC Students", 
        "category_label": "Education",
        "benefit_amount": "Tuition fee reimbursement, Maintenance allowance ₹230 to ₹1,200 per month",
        "required_documents": "Aadhaar Card, Caste Certificate (SC), Income Certificate, Previous marksheet, Admission proof, Bank details"
    },
    {
        "name": "Pre Matric Scholarship Scheme", 
        "description": "Pre Matric Scholarship Scheme", 
        "category_label": "Education",
        "benefit_amount": "₹1,000 to ₹5,000 per year, Additional maintenance allowance",
        "required_documents": "Aadhaar Card, Caste Certificate, Income Certificate, School Bonafide Certificate"
    },
    {
        "name": "AICTE Pragati Scholarship", 
        "description": "AICTE Pragati Scholarship (for Girls)", 
        "category_label": "Education",
        "benefit_amount": "₹50,000 per year",
        "required_documents": "Aadhaar, 12th Marksheet, Admission proof, Income Certificate, Bank details"
    },
    {
        "name": "AICTE Saksham Scholarship", 
        "description": "AICTE Saksham Scholarship (for Disabled Students)", 
        "category_label": "Education",
        "benefit_amount": "₹50,000 per year",
        "required_documents": "Aadhaar, Disability Certificate, Admission proof, Income Certificate, Bank details"
    },
    {
        "name": "Central Sector Scheme of Scholarships", 
        "description": "Central Sector Scheme of Scholarships", 
        "category_label": "Education",
        "benefit_amount": "Varies by degree",
        "required_documents": "Aadhaar, Income Certificate, Education Certificates"
    },

    # 2. Farmer & Agriculture Schemes
    {
        "name": "PM-KISAN", 
        "description": "Farmer & Agriculture scheme PM-KISAN", 
        "category_label": "Agriculture",
        "benefit_amount": "₹6,000 per year (₹2,000 × 3 instalments)",
        "required_documents": "Aadhaar Card, Land ownership documents, Bank account details, Address proof"
    },
    {
        "name": "Pradhan Mantri Fasal Bima Yojana", 
        "description": "Farmer & Agriculture scheme Pradhan Mantri Fasal Bima Yojana", 
        "category_label": "Agriculture",
        "benefit_amount": "Crop insurance coverage (varies by crop and loss)",
        "required_documents": "Aadhaar, Land records, Sowing certificate, Bank details"
    },
    {
        "name": "Kisan Credit Card", 
        "description": "Kisan Credit Card for farmers", 
        "category_label": "Agriculture",
        "benefit_amount": "Loan up to ₹3 lakh at subsidized interest",
        "required_documents": "Aadhaar, Land documents, Passport photo, Bank KYC"
    },
    {
        "name": "PM Kusum Yojana", 
        "description": "PM Kusum Yojana", 
        "category_label": "Agriculture",
        "benefit_amount": "60% subsidy on solar pump installation",
        "required_documents": "Aadhaar, Land documents, Bank account, Electricity connection proof"
    },
    {
        "name": "National Livestock Mission", 
        "description": "National Livestock Mission", 
        "category_label": "Agriculture",
        "benefit_amount": "Varies based on project",
        "required_documents": "Aadhaar, Land and farm documents, Project report"
    },

    # 3. Employment & Business Schemes
    {
        "name": "Mahatma Gandhi National Rural Employment Guarantee Act", 
        "description": "MGNREGA employment scheme", 
        "category_label": "Business",
        "benefit_amount": "100 days wage employment, Daily wage approx ₹200–₹300",
        "required_documents": "Aadhaar, Job card registration, Bank account details"
    },
    {
        "name": "Pradhan Mantri Mudra Yojana", 
        "description": "Business scheme Mudra Yojana", 
        "category_label": "Business",
        "benefit_amount": "Loan up to ₹10 lakh",
        "required_documents": "Aadhaar, Business plan, Bank statement, Address proof"
    },
    {
        "name": "Stand Up India Scheme", 
        "description": "Stand Up India Scheme", 
        "category_label": "Business",
        "benefit_amount": "Loan from ₹10 lakh to ₹1 crore",
        "required_documents": "Aadhaar, SC/ST or Women proof, Business plan, Bank details"
    },
    {
        "name": "Startup India", 
        "description": "Startup India program", 
        "category_label": "Business",
        "benefit_amount": "Tax benefits, Funding support",
        "required_documents": "Company registration, PAN card, Business documents"
    },
    {
        "name": "Prime Minister Employment Generation Programme", 
        "description": "PM Employment Generation", 
        "category_label": "Business",
        "benefit_amount": "Subsidy 15% to 35% of project cost",
        "required_documents": "Aadhaar, Project report, Bank details, Caste certificate"
    },

    # 4. Women-Centric Schemes
    {
        "name": "Beti Bachao Beti Padhao", 
        "description": "Women-centric scheme Beti Bachao Beti Padhao", 
        "category_label": "Women-Centric",
        "benefit_amount": "Awareness scheme (no direct cash benefit)",
        "required_documents": "Aadhaar, Birth certificate of girl child"
    },
    {
        "name": "Pradhan Mantri Matru Vandana Yojana", 
        "description": "Maternity benefit scheme PMMVY", 
        "category_label": "Women-Centric",
        "benefit_amount": "₹5,000 maternity benefit",
        "required_documents": "Aadhaar, Pregnancy registration proof, Bank account, Health card"
    },
    {
        "name": "One Stop Centre Scheme", 
        "description": "One Stop Centre Scheme for women", 
        "category_label": "Women-Centric",
        "benefit_amount": "Free legal & medical assistance",
        "required_documents": "ID proof, Complaint details"
    },
    {
        "name": "Mahila Shakti Kendra", 
        "description": "Mahila Shakti Kendra scheme", 
        "category_label": "Women-Centric",
        "benefit_amount": "Holistic empowerment support",
        "required_documents": "Aadhaar, Domicile Certificate"
    },

    # 5. Senior Citizen Schemes
    {
        "name": "Indira Gandhi National Old Age Pension Scheme", 
        "description": "Old age pension IGNOAPS", 
        "category_label": "Senior Citizen",
        "benefit_amount": "₹200–₹500 per month",
        "required_documents": "Aadhaar, Age proof, BPL certificate, Bank details"
    },
    {
        "name": "Pradhan Mantri Vaya Vandana Yojana", 
        "description": "Pension scheme PMVVY", 
        "category_label": "Senior Citizen",
        "benefit_amount": "Pension up to ₹10,000 per month",
        "required_documents": "Aadhaar, Age proof, Bank details"
    },
    {
        "name": "Senior Citizens Savings Scheme", 
        "description": "Senior Citizens Savings Scheme", 
        "category_label": "Senior Citizen",
        "benefit_amount": "Interest approx 8% yearly",
        "required_documents": "Aadhaar, Age proof, Bank details"
    },

    # 6. Disability Schemes
    {
        "name": "Deendayal Disabled Rehabilitation Scheme", 
        "description": "Deendayal Disabled Rehabilitation Scheme", 
        "category_label": "Disability",
        "benefit_amount": "Rehabilitation services",
        "required_documents": "Aadhaar, Disability certificate"
    },
    {
        "name": "Accessible India Campaign", 
        "description": "Accessible India Campaign", 
        "category_label": "Disability",
        "benefit_amount": "Accessibility improvements",
        "required_documents": "None explicitly required for individuals"
    },
    {
        "name": "ADIP Scheme", 
        "description": "ADIP Scheme for disabilities", 
        "category_label": "Disability",
        "benefit_amount": "Free assistive devices (wheelchair, hearing aid, etc.)",
        "required_documents": "Aadhaar, Disability certificate, Income certificate"
    },

    # 7. Housing & Poverty Schemes
    {
        "name": "Pradhan Mantri Awas Yojana", 
        "description": "Housing scheme PMAY", 
        "category_label": "Housing",
        "benefit_amount": "Subsidy up to ₹2.67 lakh",
        "required_documents": "Aadhaar, Income proof, Property documents, Bank details"
    },
    {
        "name": "Antyodaya Anna Yojana", 
        "description": "Food security Antyodaya Anna Yojana", 
        "category_label": "Housing",
        "benefit_amount": "35 kg food grains per month at subsidized rate",
        "required_documents": "Ration card, Aadhaar, BPL certificate"
    },
    {
        "name": "National Food Security Act", 
        "description": "National Food Security Act", 
        "category_label": "Housing",
        "benefit_amount": "Subsidized food grains",
        "required_documents": "Ration card, Aadhaar"
    },

    # 8. Health Schemes
    {
        "name": "Ayushman Bharat", 
        "description": "Health coverage Ayushman Bharat", 
        "category_label": "Health",
        "benefit_amount": "₹5 lakh per family per year",
        "required_documents": "Aadhaar, Ration card, PM-JAY eligibility verification"
    },
    {
        "name": "Rashtriya Swasthya Bima Yojana", 
        "description": "Rashtriya Swasthya Bima Yojana health insurance", 
        "category_label": "Health",
        "benefit_amount": "Health insurance coverage up to ₹30,000",
        "required_documents": "BPL card, Aadhaar"
    },
    {
        "name": "Janani Suraksha Yojana", 
        "description": "Janani Suraksha Yojana maternal health", 
        "category_label": "Health",
        "benefit_amount": "₹1,000–₹1,400 for institutional delivery",
        "required_documents": "Aadhaar, Pregnancy registration proof, Bank details"
    }
]

with app.app_context():
    count_updated = 0
    count_added = 0
    for s_data in new_schemes:
        scheme = Scheme.query.filter_by(name=s_data['name']).first()
        
        if scheme:
            # Update existing with rich data
            scheme.benefit_amount = s_data['benefit_amount']
            scheme.required_documents = s_data['required_documents']
            count_updated += 1
        else:
            # Insert new if not found
            scheme = Scheme(
                name=s_data['name'],
                description=s_data['description'],
                state="Central",
                benefit_amount=s_data['benefit_amount'],
                required_documents=s_data['required_documents']
            )
            
            # Logic rules based on name mapping
            if "Girl" in s_data['name'] or "Women" in s_data['category_label'] or "Matru" in s_data['name'] or "Pragati" in s_data['name']:
                 scheme.gender_criteria = "Female"
            
            if "SC" in s_data['name']:
                 scheme.category_criteria = "SC"

            if s_data['category_label'] == "Education":
                 scheme.age_min = 10
                 scheme.age_max = 30
            elif s_data['category_label'] == "Senior Citizen" or "Old Age" in s_data['name'] or "Senior Citizen" in s_data['name']:
                 scheme.age_min = 60
                 scheme.age_max = 120
            
            db.session.add(scheme)
            count_added += 1
    
    db.session.commit()
    print(f"Successfully updated {count_updated} schemes and added {count_added} new schemes.")
