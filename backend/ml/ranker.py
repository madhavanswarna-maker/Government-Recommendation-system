import pandas as pd
import numpy as np
import joblib
import os
import re

class SchemeRanker:
    def __init__(self):
        self.model = None
        self.le_gender = None
        self.le_state = None
        self.le_occupation = None
        self.le_category = None
        self.load_model()

    def load_model(self):
        try:
            base_path = os.path.dirname(os.path.abspath(__file__))
            artifact_path = os.path.join(base_path, 'artifacts')
            
            self.model = joblib.load(os.path.join(artifact_path, 'model.pkl'))
            self.le_gender = joblib.load(os.path.join(artifact_path, 'le_gender.pkl'))
            self.le_state = joblib.load(os.path.join(artifact_path, 'le_state.pkl'))
            self.le_occupation = joblib.load(os.path.join(artifact_path, 'le_occupation.pkl'))
            self.le_category = joblib.load(os.path.join(artifact_path, 'le_category.pkl'))
            self.is_trained = True
        except Exception as e:
            print(f"Error loading model: {e}")
            self.is_trained = False

    def train(self, data):
        # ... existing placeholder ...
        pass

    def predict_score(self, user_profile, scheme):
        if not self.is_trained:
            return 0.5 
        
        try:
            # Prepare features
            # Handle unknown labels gracefully (assign default or mode)
            gender_enc = self._safe_transform(self.le_gender, user_profile.gender, 0)
            state_enc = self._safe_transform(self.le_state, user_profile.state, 0)
            occupation_enc = self._safe_transform(self.le_occupation, user_profile.occupation, 0)
            
            category_enc = self._safe_transform(self.le_category, 'General', 0) 
            if 'Agri' in scheme.name or 'Farm' in scheme.name or 'Kisan' in scheme.name or 'Kusum' in scheme.name:
                category_enc = self._safe_transform(self.le_category, 'Agriculture', 0)
            elif 'Edu' in scheme.name or 'Scholar' in scheme.name or 'Matric' in scheme.name or 'AICTE' in scheme.name:
                 category_enc = self._safe_transform(self.le_category, 'Education', 0)
            elif 'House' in scheme.name or 'Awas' in scheme.name or 'Anna' in scheme.name or 'Food' in scheme.name:
                 category_enc = self._safe_transform(self.le_category, 'Housing', 0)
            elif 'Health' in scheme.name or 'Ayushman' in scheme.name or 'Bima' in scheme.name or 'Suraksha' in scheme.name:
                 category_enc = self._safe_transform(self.le_category, 'Health', 0)
            elif 'Women' in scheme.name or 'Beti' in scheme.name or 'Matru' in scheme.name or 'Mahila' in scheme.name:
                 category_enc = self._safe_transform(self.le_category, 'Women-Centric', 0)
            elif 'Senior' in scheme.name or 'Pension' in scheme.name or 'Vaya' in scheme.name:
                 category_enc = self._safe_transform(self.le_category, 'Senior Citizen', 0)
            elif 'Disab' in scheme.name or 'Accessible' in scheme.name or 'ADIP' in scheme.name:
                 category_enc = self._safe_transform(self.le_category, 'Disability', 0)
            elif 'Employ' in scheme.name or 'Business' in scheme.name or 'Mudra' in scheme.name or 'Startup' in scheme.name:
                 category_enc = self._safe_transform(self.le_category, 'Business', 0)

            benefit = 10000.0
            if scheme.benefit_amount:
                # Extract first continuous number found in the string, ignore texts
                # Replace commas first
                cln_amt = scheme.benefit_amount.replace(',', '')
                match = re.search(r'(\d+(?:\.\d+)?)', cln_amt)
                if match:
                    val = float(match.group(1))
                    if 'lakh' in cln_amt.lower() or 'lakhs' in cln_amt.lower():
                         val *= 100000
                    elif 'crore' in cln_amt.lower():
                         val *= 10000000
                    benefit = val

            features = np.array([[
                user_profile.age,
                user_profile.income,
                gender_enc,
                state_enc,
                occupation_enc,
                category_enc,
                benefit
            ]])
            
            # Predict probability of class 1 (Interested)
            score = self.model.predict_proba(features)[0][1]
            return float(score)
        except Exception as e:
            print(f"Prediction error: {e}")
            return 0.5

    def _safe_transform(self, encoder, value, default):
        try:
            return encoder.transform([value])[0]
        except:
            return default
