import requests
import json

BASE_URL = "http://localhost:5001/api"

def test_fetch_applications():
    print("Fetching schemes...")
    try:
        res = requests.get(f"{BASE_URL}/schemes/")
        if res.status_code != 200:
            print(f"Failed to fetch schemes: {res.status_code}")
            return
        
        schemes = res.json()
        if not schemes:
            print("No schemes found.")
            return

        scheme_id = schemes[0]['id']
        print(f"Testing applications for scheme ID: {scheme_id}")

        res = requests.get(f"{BASE_URL}/schemes/{scheme_id}/applications")
        print(f"Status Code: {res.status_code}")
        try:
            print("Response:", json.dumps(res.json(), indent=2))
        except:
            print("Response Text:", res.text)

    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    test_fetch_applications()
