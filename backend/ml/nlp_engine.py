import re
from deep_translator import GoogleTranslator

class NLPEngine:
    def parse_text(self, text):
        """
        Extracts user profile details from natural language text.
        Translates input to English first for better regex matching.
        Example: "I am a 52-year-old widow from Tamil Nadu earning 1.5 lakh"
        """
        if not text:
            return {}

        # Translate to English (Auto-detect source)
        try:
            translated_text = GoogleTranslator(source='auto', target='en').translate(text)
            print(f"Original: {text}, Translated: {translated_text}") # Debug log
            text = translated_text.lower()
        except Exception as e:
            print(f"Translation failed: {e}")
            text = text.lower() # Fallback to original text

        data = {}

        # Extract Age
        # Patterns: 52 years, 52 yrs, 52-year-old
        age_match = re.search(r'(\d+)\s*(?:years?|yrs?|[-]?year[-]?old)', text)
        if age_match:
            data['age'] = int(age_match.group(1))

        # Extract Income (English patterns are sufficient now)
        # 1. Look for patterns like "1.5 lakh", "50k"
        income_match_unit = re.search(r'(\d+(?:\.\d+)?)\s*(lakh|l|k)', text)
        if income_match_unit:
            amount = float(income_match_unit.group(1))
            unit = income_match_unit.group(2)
            if 'l' in unit or 'lakh' in unit:
                data['income'] = int(amount * 100000)
            elif 'k' in unit:
                data['income'] = int(amount * 1000)
        else:
            # 2. Context match: earning/income/salary X or rs. X
            context_match = re.search(r'(?:earning|income|salary|rs\.?|₹)\s*(\d+(?:,\d+)*(?:\.\d+)?)', text)
            if context_match:
                # Remove commas
                clean_amount = context_match.group(1).replace(',', '')
                data['income'] = int(float(clean_amount))

        # Extract Gender / Special Status
        if 'widow' in text:
            data['gender'] = 'Female'
            data['special_status'] = 'Widow'
        elif 'female' in text or 'woman' in text or 'girl' in text:
            data['gender'] = 'Female'
        elif 'male' in text or 'man' in text or 'boy' in text:
             data['gender'] = 'Male'

        # Extract State
        # Extended list of Indian states
        states = [
            'tamil nadu', 'kerala', 'karnataka', 'maharashtra', 'delhi', 'uttar pradesh', 
            'andhra pradesh', 'telangana', 'gujarat', 'rajasthan', 'punjab', 'haryana', 
            'west bengal', 'odisha', 'bihar', 'madhya pradesh'
        ]
        for state in states:
            if state in text:
                data['state'] = state.title()
                break
        
        # Extract Category
        # SC, ST, OBC, General, Gen, BC
        category_match = re.search(r'\b(sc|st|obc|general|gen|bc|oc)\b', text)
        if category_match:
            cat = category_match.group(1).upper()
            if cat in ['GEN', 'OC']: cat = 'General'
            data['category'] = cat

        # Extract Occupation
        # Keywords based approach
        occupations = [
            'farmer', 'student', 'teacher', 'driver', 'worker', 'laborer', 'daily wager', 'coolie', 
            'business', 'merchant', 'shopkeeper', 'housewife', 'homemaker', 'engineer', 'doctor', 
            'nurse', 'mechanic', 'electrician', 'plumber', 'tailor', 'fisherman', 'carpenter', 
            'painter', 'mason', 'weaver', 'potter'
        ]
        # Check for "work as a [occ]", "i am a [occ]", "my job is [occ]"
        # Or just search keywords
        for job in occupations:
            if job in text:
                data['occupation'] = job.title()
                break
        
        # Extract Name
        # Patterns: "my name is [Name]", "myself [Name]", "i am [Name]"
        # Note: "i am [Name]" can conflict with "i am [Age]" or "i am [Gender]"
        # So we handle it carefully.
        name = None
        name_match = re.search(r'(?:my name is|myself|called|call me)\s+([a-zA-Z]+(?:\s[a-zA-Z]+)?)', text)
        if name_match:
            name = name_match.group(1).title()
        
        # If found name, try to infer gender if not already found
        if name:
            data['name'] = name
            if 'gender' not in data:
                gender = self.predict_gender(name)
                if gender:
                    data['gender'] = gender

        return data

    def predict_gender(self, name):
        """
        Simple heuristic for Indian names
        """
        name = name.lower()
        if any(x in name for x in ['kumar', 'lal', 'ram', 'esh', 'singh', 'rao', 'reddy', 'raj', 'nath']):
            return 'Male'
        if any(x in name for x in ['kumari', 'devi', 'shree', 'lakshmi', 'mary', 'ana', 'amma', 'vati']):
            return 'Female'
        # Vowel ending often female (except some)
        if name.endswith('a') or name.endswith('i'):
           # Weak heuristic, but better than nothing
           return 'Female' 
        return 'Male'


