import requests
import json
try:
    res = requests.post("http://localhost:5000/api/profile/parse", json={"text": "i am rajesh farmer"})
    print(res.status_code)
    print(res.text)
except Exception as e:
    print(e)
