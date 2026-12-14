import sys
import os
sys.path.append(os.getcwd())
from ml.nlp_engine import NLPEngine

engine = NLPEngine()

tests = [
    {
        "lang": "English",
        "text": "My name is Suresh Kumar, I am a farmer from Tamil Nadu earning 20k. I belong to OBC."
    },
    {
        "lang": "Tamil",
        "text": "என் பெயர் லட்சுமி தேவி, நான் ஒரு விதவை, 50 வயது."
    },
    {
        "lang": "Hindi",
        "text": "मेरा नाम रमेश है, मैं एक छात्र हूँ।"
    }
]

import json
for t in tests:
    print(f"--- {t['lang']} ---")
    print(f"Input: {t['text']}")
    res = engine.parse_text(t['text'])
    print(f"Output: {json.dumps(res, indent=2, ensure_ascii=False)}")
    print()
