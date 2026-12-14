class RuleEngine:
    def __init__(self):
        pass

    def check_eligibility(self, user_profile, scheme):
        """
        Check if a user is eligible for a scheme based on hard constraints.
        """
        # Age check
        if scheme.age_min and user_profile.age < scheme.age_min:
            return False
        if scheme.age_max and user_profile.age > scheme.age_max:
            return False
        
        # Income check
        if scheme.income_limit and user_profile.income > scheme.income_limit:
            return False
        
        # Gender check
        if scheme.gender_criteria and scheme.gender_criteria != 'Any':
            if user_profile.gender.lower() != scheme.gender_criteria.lower():
                return False

        # State check (if scheme is state-specific)
        if scheme.state and scheme.state != 'Central':
            if user_profile.state.lower() != scheme.state.lower():
                return False

        # Category check
        if scheme.category_criteria:
            # tailored for single category or simple list string
            allowed_cats = [c.strip().lower() for c in scheme.category_criteria.split(',')]
            if user_profile.category and user_profile.category.lower() not in allowed_cats:
                 # Allow if user is SC/ST and scheme allows SC or ST
                 return False

        # Occupation Heuristic (Simple Keyword Matching)
        scheme_text = (scheme.name + " " + scheme.description).lower()
        user_occ = user_profile.occupation.lower() if user_profile.occupation else ""

        if 'farmer' in scheme_text or 'kisan' in scheme_text or 'crop' in scheme_text:
            if 'farmer' not in user_occ and 'agriculture' not in user_occ:
                return False
        
        if 'student' in scheme_text or 'scholarship' in scheme_text:
            if 'student' not in user_occ:
                 return False

        return True
