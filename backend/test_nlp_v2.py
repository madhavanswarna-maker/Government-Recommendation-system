import sys
import os

# Add the current directory to path so we can import from ml
sys.path.append(os.getcwd())

from ml.nlp_engine import NLPEngine

engine = NLPEngine()
text = "I am a 52-year-old widow from Tamil Nadu earning 1.5 lakh"
print(f"Input: {text}")
print(f"Output: {engine.parse_text(text)}")
