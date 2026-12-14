import requests

res = requests.post('http://localhost:5000/api/auth/register', json={
    "email": "test@example.com",
    "password": "password",
    "role": "user"
})
print("Register:", res.status_code, res.text)

res = requests.post('http://localhost:5000/api/auth/login', json={
    "email": "test@example.com",
    "password": "password"
})
print("Login:", res.status_code, res.text)
