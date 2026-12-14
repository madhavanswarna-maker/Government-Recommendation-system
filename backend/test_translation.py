from deep_translator import GoogleTranslator

try:
    text = "நான் 52 வயது விதவை"
    translated = GoogleTranslator(source='auto', target='en').translate(text)
    print(f"Tamil Input: {text}")
    print(f"Translated: {translated}")
    
    text2 = "मैं 52 साल की हूँ"
    translated2 = GoogleTranslator(source='auto', target='en').translate(text2)
    print(f"Hindi Input: {text2}")
    print(f"Translated: {translated2}")
    
    print("SUCCESS")
except Exception as e:
    print(f"FAILED: {e}")
