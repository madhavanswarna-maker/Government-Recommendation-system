import re

class NLPEngine:
    def parse_text(self, text):
        text = text.lower()
        data = {}

        # Extract Age
        age_match = re.search(r'(\d+)\s*(?:years?|yrs?|[-]?year[-]?old)', text)
        if age_match:
            data['age'] = int(age_match.group(1))

        # Extract Income
        # ERROR HYPOTHESIS: This matches the first number in the string (likely age)
        income_match = re.search(r'(\d+(?:\.\d+)?)\s*(?:lakh|l|k)?', text)
        if income_match:
            amount = float(income_match.group(1))
            if 'lakh' in text:
                data['income'] = int(amount * 100000)
            elif 'k' in text:
                 data['income'] = int(amount * 1000)
            else:
                 pass

        # Extract Gender / Special Status
        if 'widow' in text:
            data['gender'] = 'Female'
            data['special_status'] = 'Widow'
        elif 'female' in text or 'woman' in text or 'girl' in text:
            data['gender'] = 'Female'
        elif 'male' in text or 'man' in text or 'boy' in text:
             data['gender'] = 'Male'

        # Extract State
        states = ['tamil nadu', 'kerala', 'karnataka', 'maharashtra', 'delhi', 'uttar pradesh']
        for state in states:
            if state in text:
                data['state'] = state.title()
                break
        
        return data

engine = NLPEngine()
text = "I am a 52-year-old widow from Tamil Nadu earning 1.5 lakh"
print(f"Input: {text}")
print(f"Output: {engine.parse_text(text)}")
