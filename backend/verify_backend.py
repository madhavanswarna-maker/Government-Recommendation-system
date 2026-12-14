import requests
import json
import time

BASE_URL = "http://localhost:5000"

def test_api():
    print("Testing Backend API...")
    
    # 1. Test Root
    try:
        response = requests.get(f"{BASE_URL}/")
        print(f"GET /: {response.status_code}")
        if response.status_code == 200:
            print("  -> Success")
        else:
            print("  -> Failed")
    except Exception as e:
        print(f"  -> Failed to connect: {e}")
        return

    # 2. Test Register
    print("\nTesting Registration...")
    reg_data = {
        "email": "test@example.com",
        "password": "password123",
        "role": "user"
    }
    response = requests.post(f"{BASE_URL}/api/auth/register", json=reg_data)
    print(f"POST /api/auth/register: {response.status_code}")
    print(f"  -> {response.json()}")

    # 3. Test Login
    print("\nTesting Login...")
    login_data = {
        "email": "test@example.com",
        "password": "password123"
    }
    response = requests.post(f"{BASE_URL}/api/auth/login", json=login_data)
    print(f"POST /api/auth/login: {response.status_code}")
    if response.status_code == 200:
        token = response.json().get("token")
        user_id = response.json().get("user_id")
        print("  -> Login Successful")
    else:
        print("  -> Login Failed")
        return

    # 4. Test Schemes
    print("\nTesting Fetch Schemes...")
    response = requests.get(f"{BASE_URL}/api/schemes/")
    print(f"GET /api/schemes/: {response.status_code}")
    if response.status_code == 200:
        schemes = response.json()
        print(f"  -> Found {len(schemes)} schemes")
    else:
        print("  -> Failed")

    # 5. Test Recommendations
    print("\nTesting Recommendations...")
    # Create a profile first (skipping for now, assuming recommendation engine handles basic logic)
    # We need to create a profile for the user to get recommendations
    # But for now, let's just see if the endpoint exists and returns something (even error)
    rec_data = {"user_id": user_id}
    response = requests.post(f"{BASE_URL}/api/recommendations/", json=rec_data)
    print(f"POST /api/recommendations/: {response.status_code}")
    print(f"  -> {response.json()}")

if __name__ == "__main__":
    test_api()
