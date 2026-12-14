from app import create_app
from extensions import db
from models import Scheme

app = create_app()

links_mapping = {
    # Education
    "National Scholarship Portal": "https://scholarships.gov.in/",
    "Post Matric Scholarship for SC Students": "https://socialjustice.gov.in/",
    "Pre Matric Scholarship Scheme": "https://scholarships.gov.in/",
    "AICTE Pragati Scholarship": "https://www.aicte-india.org/schemes/pragati",
    "AICTE Saksham Scholarship": "https://www.aicte-india.org/schemes/saksham",
    "Central Sector Scheme of Scholarships": "https://scholarships.gov.in/",

    # Agriculture
    "PM-KISAN": "https://pmkisan.gov.in/",
    "Pradhan Mantri Fasal Bima Yojana": "https://pmfby.gov.in/",
    "Kisan Credit Card": "https://pmkisan.gov.in/",
    "PM Kusum Yojana": "https://pmkusum.mnre.gov.in/",
    "National Livestock Mission": "https://nlm.udyamimitra.in/",

    # Business
    "Mahatma Gandhi National Rural Employment Guarantee Act": "https://nrega.nic.in/",
    "Pradhan Mantri Mudra Yojana": "https://www.mudra.org.in/",
    "Stand Up India Scheme": "https://www.standupmitra.in/",
    "Startup India": "https://www.startupindia.gov.in/",
    "Prime Minister Employment Generation Programme": "https://www.kviconline.gov.in/pmegpeportal/",

    # Women
    "Beti Bachao Beti Padhao": "https://wcd.nic.in/bbbp-schemes",
    "Pradhan Mantri Matru Vandana Yojana": "https://wcd.nic.in/schemes/pradhan-mantri-matru-vandana-yojana",
    "One Stop Centre Scheme": "https://wcd.nic.in/schemes/one-stop-centre-scheme-1",
    "Mahila Shakti Kendra": "https://wcd.nic.in/schemes/mahila-shakti-kendra-msk",

    # Senior Citizen
    "Indira Gandhi National Old Age Pension Scheme": "https://nsap.nic.in/",
    "Pradhan Mantri Vaya Vandana Yojana": "https://licindia.in/pradhan-mantri-vaya-vandana-yojana",
    "Senior Citizens Savings Scheme": "https://www.indiapost.gov.in/Financial/pages/content/scss.aspx",

    # Disability
    "Deendayal Disabled Rehabilitation Scheme": "https://disabilityaffairs.gov.in/",
    "Accessible India Campaign": "https://accessibleindia.gov.in/",
    "ADIP Scheme": "https://disabilityaffairs.gov.in/content/page/adip.php",

    # Housing
    "Pradhan Mantri Awas Yojana": "https://pmaymis.gov.in/",
    "Antyodaya Anna Yojana": "https://dfpd.gov.in/",
    "National Food Security Act": "https://nfsa.gov.in/",

    # Health
    "Ayushman Bharat": "https://pmjay.gov.in/",
    "Rashtriya Swasthya Bima Yojana": "https://www.rsby.gov.in/",
    "Janani Suraksha Yojana": "https://nhm.gov.in/index1.php?lang=1&level=3&sublinkid=841&lid=309",
}

with app.app_context():
    count = 0
    schemes = Scheme.query.all()
    for scheme in schemes:
        if scheme.name in links_mapping:
            scheme.portal_link = links_mapping[scheme.name]
            count += 1
    
    db.session.commit()
    print(f"Updated portal links for {count} schemes.")
