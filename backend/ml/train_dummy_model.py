import pandas as pd
import numpy as np
from sklearn.ensemble import RandomForestClassifier
from sklearn.preprocessing import LabelEncoder
import joblib
import os

# Create dummy data
def generate_dummy_data(num_samples=1000):
    np.random.seed(42)
    
    # User features
    ages = np.random.randint(18, 70, num_samples)
    incomes = np.random.randint(50000, 1500000, num_samples)
    genders = np.random.choice(['Male', 'Female', 'Other'], num_samples)
    states = np.random.choice(['Tamil Nadu', 'Kerala', 'Karnataka', 'Maharashtra', 'Delhi'], num_samples)
    occupations = np.random.choice(['Student', 'Farmer', 'Business', 'Salaried', 'Unemployed'], num_samples)
    
    # Scheme features (simplified)
    # Let's say we have the 8 scheme categories from the user list
    scheme_categories = np.random.choice(['Housing', 'Agriculture', 'Education', 'Health', 'Business', 'Women-Centric', 'Senior Citizen', 'Disability'], num_samples)
    scheme_benefits = np.random.randint(5000, 500000, num_samples)
    
    # Target: 0 (Not Interested), 1 (Interested/Applied)
    # Logic: 
    # - Students like Education
    # - Farmers like Agriculture
    # - Low income likes Housing/Health
    # - Business people like Business
    # - Women like Women-Centric
    # - Age > 60 likes Senior Citizen
    # - Certain conditions for Disability (randomly assign condition)
    targets = []
    
    for i in range(num_samples):
        score = 0
        # Occupation based preference
        if occupations[i] == 'Student' and scheme_categories[i] == 'Education': score += 0.4
        if occupations[i] == 'Farmer' and scheme_categories[i] == 'Agriculture': score += 0.4
        if occupations[i] == 'Business' and scheme_categories[i] == 'Business': score += 0.4
        
        # Demographics
        if genders[i] == 'Female' and scheme_categories[i] == 'Women-Centric': score += 0.5
        if ages[i] >= 60 and scheme_categories[i] == 'Senior Citizen': score += 0.5
        
        # Random 5% chance of disability interest
        if scheme_categories[i] == 'Disability' and np.random.rand() > 0.95: score += 0.6
        
        # Income based preference
        if incomes[i] < 300000 and scheme_categories[i] in ['Housing', 'Health']: score += 0.3
        
        # Random noise
        score += np.random.rand() * 0.3
        
        targets.append(1 if score > 0.5 else 0)
        
    df = pd.DataFrame({
        'age': ages,
        'income': incomes,
        'gender': genders,
        'state': states,
        'occupation': occupations,
        'scheme_category': scheme_categories,
        'benefit_amount': scheme_benefits,
        'target': targets
    })
    
    return df

def train_model():
    print("Generating dummy data...")
    df = generate_dummy_data(2000)
    
    # Encoders
    le_gender = LabelEncoder()
    le_state = LabelEncoder()
    le_occupation = LabelEncoder()
    le_category = LabelEncoder()
    
    df['gender_encoded'] = le_gender.fit_transform(df['gender'])
    df['state_encoded'] = le_state.fit_transform(df['state'])
    df['occupation_encoded'] = le_occupation.fit_transform(df['occupation'])
    df['category_encoded'] = le_category.fit_transform(df['scheme_category'])
    
    X = df[['age', 'income', 'gender_encoded', 'state_encoded', 'occupation_encoded', 'category_encoded', 'benefit_amount']]
    y = df['target']
    
    print("Training Random Forest model...")
    clf = RandomForestClassifier(n_estimators=100, random_state=42)
    clf.fit(X, y)
    
    # Save artifacts
    if not os.path.exists('ml/artifacts'):
        os.makedirs('ml/artifacts')
        
    joblib.dump(clf, 'ml/artifacts/model.pkl')
    joblib.dump(le_gender, 'ml/artifacts/le_gender.pkl')
    joblib.dump(le_state, 'ml/artifacts/le_state.pkl')
    joblib.dump(le_occupation, 'ml/artifacts/le_occupation.pkl')
    joblib.dump(le_category, 'ml/artifacts/le_category.pkl')
    
    print("Model and encoders saved to ml/artifacts/")

if __name__ == "__main__":
    train_model()
