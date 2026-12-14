from app import create_app
from extensions import db
from models import Scheme

app = create_app()

schemes = [
    {
        "name": "Pradhan Mantri Awas Yojana (PMAY)",
        "name_hi": "प्रधानमंत्री आवास योजना (PMAY)",
        "name_ta": "பிரதான் மந்திரி ஆவாஸ் யோஜனா (PMAY)",
        "description": "Credit linked subsidy scheme for housing for all.",
        "description_hi": "सभी के लिए आवास के लिए क्रेडिट लिंक्ड सब्सिडी योजना।",
        "description_ta": "அனைவருக்கும் வீடு வழங்குவதற்கான கடன் சார்ந்த மானியத் திட்டம்.",
        "benefit_amount": "Up to ₹2.67 Lakh subsidy",
        "benefit_amount_hi": "₹2.67 लाख तक की सब्सिडी",
        "benefit_amount_ta": "₹2.67 லட்சம் வரை மானியம்",
        "income_limit": 1800000,
        "age_min": 18,
        "age_max": 70,
        "gender_criteria": "Any",
        "required_documents": "Aadhaar, Income Certificate",
        "state": "Central",
        "portal_link": "https://pmaymis.gov.in/"
    },
    {
        "name": "Ayushman Bharat",
        "name_hi": "आयुष्मान भारत",
        "name_ta": "ஆயுஷ்மான் பாரத்",
        "description": "Health insurance scheme for poor families.",
        "description_hi": "गरीब परिवारों के लिए स्वास्थ्य बीमा योजना।",
        "description_ta": "ஏழை குடும்பங்களுக்கான மருத்துவ காப்பீட்டு திட்டம்.",
        "benefit_amount": "₹5 Lakh health cover",
        "benefit_amount_hi": "₹5 लाख का स्वास्थ्य कवर",
        "benefit_amount_ta": "₹5 லட்சம் மருத்துவ காப்பீடு",
        "income_limit": 250000,
        "age_min": 0,
        "age_max": 100,
        "gender_criteria": "Any",
        "required_documents": "Ration Card, Aadhaar",
        "state": "Central",
        "portal_link": "https://pmjay.gov.in/"
    },
    {
        "name": "PM Kisan Samman Nidhi",
        "name_hi": "पीएम किसान सम्मान निधि",
        "name_ta": "பிஎம் கிசான் சம்மான் நிதி",
        "description": "Income support for farmers.",
        "description_hi": "किसानों के लिए आय सहायता।",
        "description_ta": "விவசாயிகளுக்கான வருமான ஆதரவு.",
        "benefit_amount": "₹6000 per year",
        "benefit_amount_hi": "₹6000 प्रति वर्ष",
        "benefit_amount_ta": "ஆண்டுக்கு ₹6000",
        "income_limit": None,
        "age_min": 18,
        "age_max": 100,
        "gender_criteria": "Any",
        "required_documents": "Land Records, Bank Account",
        "state": "Central",
        "portal_link": "https://pmkisan.gov.in/"
    },
    {
        "name": "Widow Pension Scheme",
        "name_hi": "विधवा पेंशन योजना",
        "name_ta": "விதவை ஓய்வூதியத் திட்டம்",
        "description": "Financial assistance for widows.",
        "description_hi": "विधवाओं के लिए वित्तीय सहायता।",
        "description_ta": "விதவைகளுக்கான நிதியுதவி.",
        "benefit_amount": "₹1000 per month",
        "benefit_amount_hi": "₹1000 प्रति माह",
        "benefit_amount_ta": "மாதந்தோறும் ₹1000",
        "income_limit": 100000,
        "age_min": 18,
        "age_max": 100,
        "gender_criteria": "Female",
        "required_documents": "Death Certificate of Husband, Income Certificate",
        "state": "State Specific",
        "portal_link": "https://nsapy.nic.in/"
    },
    {
        "name": "Pradhan Mantri Fasal Bima Yojana (PMFBY)",
        "name_hi": "प्रधानमंत्री फसल बीमा योजना (PMFBY)",
        "name_ta": "பிரதான் மந்திரி பயிர் காப்பீட்டுத் திட்டம் (PMFBY)",
        "description": "Crop insurance scheme to provide financial support to farmers suffering crop loss/damage.",
        "description_hi": "फसल खराब होने/क्षति होने पर किसानों को वित्तीय सहायता प्रदान करने के लिए फसल बीमा योजना।",
        "description_ta": "பயிர் இழப்பு/சேதத்தால் பாதிக்கப்படும் விவசாயிகளுக்கு நிதியுதவி வழங்குவதற்கான பயிர் காப்பீட்டுத் திட்டம்.",
        "benefit_amount": "Insurance claim based on loss",
        "benefit_amount_hi": "नुकसान के आधार पर बीमा दावा",
        "benefit_amount_ta": "இழப்பின் அடிப்படையில் காப்பீட்டுத் தொகை",
        "income_limit": None,
        "age_min": 18,
        "age_max": 100,
        "gender_criteria": "Any",
        "required_documents": "Land Records, Sowing Certificate",
        "state": "Central",
        "portal_link": "https://pmfby.gov.in/"
    },
    {
        "name": "National Means-cum-Merit Scholarship (NMMS)",
        "name_hi": "राष्ट्रीय साधन-सह-योग्यता छात्रवृत्ति (NMMS)",
        "name_ta": "தேசிய வழி-மற்றும்-தகுதி படிப்புதவித்தொகை (NMMS)",
        "description": "Scholarship for meritorious students of economically weaker sections to arrest drop-out at class VIII.",
        "description_hi": "आर्थिक रूप से कमजोर वर्गों के मेधावी छात्रों के लिए छात्रवृत्ति।",
        "description_ta": "பொருளாதாரத்தில் பின்தங்கிய பிரிவைச் சேர்ந்த திறமையான மாணவர்களுக்கான படிப்புதவித்தொகை.",
        "benefit_amount": "₹12000 per annum",
        "benefit_amount_hi": "₹12000 प्रति वर्ष",
        "benefit_amount_ta": "ஆண்டுக்கு ₹12000",
        "income_limit": 350000,
        "age_min": 13,
        "age_max": 16,
        "gender_criteria": "Any",
        "required_documents": "Income Certificate, Marksheet",
        "state": "Central",
        "portal_link": "https://scholarships.gov.in/"
    },
    {
        "name": "Post Matric Scholarship for SC Students",
        "name_hi": "एससी छात्रों के लिए पोस्ट मैट्रिक छात्रवृत्ति",
        "name_ta": "SC மாணவர்களுக்கான மெட்ரிக் கல்வி உதவித்தொகை",
        "description": "Financial assistance to SC students for studying at post-matriculation or post-secondary stage.",
        "description_hi": "पोस्ट-मैट्रिक या पोस्ट-माध्यमिक स्तर पर अध्ययन के लिए एससी छात्रों को वित्तीय सहायता।",
        "description_ta": "பத்தாம் வகுப்புக்கு பிந்தைய படிப்பு படிக்கும் SC மாணவர்களுக்கான நிதியுதவி.",
        "benefit_amount": "Tuition fee + Maintenance allowance",
        "benefit_amount_hi": "ट्यूशन शुल्क + रखरखाव भत्ता",
        "benefit_amount_ta": "கல்வி கட்டணம் + பராமரிப்பு உதவித்தொகை",
        "income_limit": 250000,
        "age_min": 16,
        "age_max": 30,
        "gender_criteria": "Any",
        "category_criteria": "SC",
        "required_documents": "Caste Certificate, Income Certificate",
        "state": "Central",
        "portal_link": "https://socialjustice.gov.in/"
    },
    {
        "name": "Indira Gandhi National Old Age Pension Scheme (IGNOAPS)",
        "name_hi": "इंदिरा गांधी राष्ट्रीय वृद्धावस्था पेंशन योजना",
        "name_ta": "இந்திரா காந்தி தேசிய முதியோர் ஓய்வூதியத் திட்டம்",
        "description": "Pension scheme for senior citizens belonging into BPL households.",
        "description_hi": "बीपीएल परिवारों के वरिष्ठ नागरिकों के लिए पेंशन योजना।",
        "description_ta": "வறுமை கோட்டிற்கு கீழ் உள்ள மூத்த குடிமக்களுக்கான ஓய்வூதியத் திட்டம்.",
        "benefit_amount": "₹200 - ₹500 per month",
        "benefit_amount_hi": "₹200 - ₹500 प्रति माह",
        "benefit_amount_ta": "மாதம் ₹200 - ₹500",
        "income_limit": 50000,
        "age_min": 60,
        "age_max": 100,
        "gender_criteria": "Any",
        "required_documents": "Age Proof, BPL Card",
        "state": "Central",
        "portal_link": "https://nsap.nic.in/"
    },
    {
        "name": "Pradhan Mantri Matru Vandana Yojana (PMMVY)",
        "name_hi": "प्रधानमंत्री मातृ वंदना योजना",
        "name_ta": "பிரதான் மந்திரி மாத்ரு வந்தனா திட்டம்",
        "description": "Maternity benefit program aimed at providing partial compensation for the wage loss.",
        "description_hi": "मजदूरी के नुकसान के लिए आंशिक मुआवजा प्रदान करने के उद्देश्य से मातृत्व लाभ कार्यक्रम।",
        "description_ta": "கர்ப்பிணிப் பெண்களுக்கு நிதியுதவி வழங்கும் மகப்பேறு நலத் திட்டம்.",
        "benefit_amount": "₹5000 in 3 installments",
        "benefit_amount_hi": "3 किस्तों में ₹5000",
        "benefit_amount_ta": "3 தவணைகளில் ₹5000",
        "income_limit": None,
        "age_min": 19,
        "age_max": 45,
        "gender_criteria": "Female",
        "required_documents": "MCP Card, Aadhaar",
        "state": "Central",
        "portal_link": "https://wcd.nic.in/"
    }
]

with app.app_context():
    for s_data in schemes:
        if not Scheme.query.filter_by(name=s_data['name']).first():
            scheme = Scheme(**s_data)
            db.session.add(scheme)
    
    db.session.commit()
    print("Dummy schemes added successfully!")
