import urllib.request
import json
import time

URL = "http://localhost:8000/api/login"

test_cases = [
    {
        "id": "API_TC_POS_001",
        "description": "Valid Email and Password (Positive)",
        "payload": {
            "email": "test@gmail.com",
            "password": "123456"
        },
        "expected_status": 200,
        "expected_status_message": "Login successful"
    },
    {
        "id": "API_TC_NEG_001",
        "description": "Invalid Email Format",
        "payload": {
            "email": "test_gmail.com",
            "password": "123456"
        },
        "expected_status": 400,
        "expected_status_message": "Invalid email format"
    },
    {
        "id": "API_TC_NEG_002",
        "description": "Incorrect Password",
        "payload": {
            "email": "test@gmail.com",
            "password": "wrongpassword"
        },
        "expected_status": 401,
        "expected_status_message": "Invalid email or password"
    },
    {
        "id": "API_TC_NEG_003",
        "description": "Empty Email Field",
        "payload": {
            "email": "",
            "password": "123456"
        },
        "expected_status": 400,
        "expected_status_message": "Email is required"
    },
    {
        "id": "API_TC_NEG_004",
        "description": "Empty Password Field",
        "payload": {
            "email": "test@gmail.com",
            "password": ""
        },
        "expected_status": 400,
        "expected_status_message": "Password is required"
    },
    {
        "id": "API_TC_NEG_005",
        "description": "Missing Email Parameter",
        "payload": {
            "password": "123456"
        },
        "expected_status": 400,
        "expected_status_message": "Missing required field: email"
    },
    {
        "id": "API_TC_NEG_006",
        "description": "Missing Password Parameter",
        "payload": {
            "email": "test@gmail.com"
        },
        "expected_status": 400,
        "expected_status_message": "Missing required field: password"
    },
    {
        "id": "API_TC_BND_002",
        "description": "Password Length - 1 Character (Minimum Boundary)",
        "payload": {
            "email": "test@gmail.com",
            "password": "1"
        },
        "expected_status": 400,
        "expected_status_message": "Password must be at least 6 characters"
    },
    {
        "id": "API_TC_BND_004",
        "description": "Special Characters in Email (RFC Valid Aliases)",
        "payload": {
            "email": "test+alias.qa@gmail.com",
            "password": "123456"
        },
        "expected_status": 401,
        "expected_status_message": "Invalid email or password"
    },
    {
        "id": "API_TC_BND_005",
        "description": "SQL Injection Attempt",
        "payload": {
            "email": "test@gmail.com' OR '1'='1",
            "password": "123456' OR '1'='1"
        },
        "expected_status": 401,
        "expected_status_message": "SQL Injection attempt blocked"
    }
]

def run_test(case):
    data = json.dumps(case["payload"]).encode('utf-8')
    req = urllib.request.Request(
        URL, 
        data=data, 
        headers={'Content-Type': 'application/json'},
        method='POST'
    )
    
    start_time = time.time()
    try:
        with urllib.request.urlopen(req) as response:
            status_code = response.status
            response_body = response.read().decode('utf-8')
    except urllib.error.HTTPError as e:
        status_code = e.code
        response_body = e.read().decode('utf-8')
    except urllib.error.URLError as e:
        print(f"[{case['id']}] FAILED - Cannot connect to mock server. Is mock_server.py running?")
        return False
        
    duration = (time.time() - start_time) * 1000
    
    # Parse response body
    try:
        res_json = json.loads(response_body)
        message = res_json.get("message", "")
        # Handle validation error structure
        if "errors" in res_json and "email" in res_json["errors"]:
            message = res_json["errors"]["email"]
    except json.JSONDecodeError:
        message = response_body

    passed = (status_code == case["expected_status"]) and (case["expected_status_message"] in message)
    
    status_str = "PASS" if passed else "FAIL"
    print(f"[{case['id']}] {case['description']} -> {status_str} ({int(duration)}ms)")
    if not passed:
        print(f"    Expected: Status {case['expected_status']}, Message containing: '{case['expected_status_message']}'")
        print(f"    Got:      Status {status_code}, Message: '{message}'")
    return passed

def main():
    print("="*60)
    print("API AUTOMATION TEST RUNNER - POST /api/login")
    print("="*60)
    
    passed_count = 0
    for case in test_cases:
        if run_test(case):
            passed_count += 1
            
    print("="*60)
    print(f"Results: {passed_count}/{len(test_cases)} Passed")
    print("="*60)

if __name__ == '__main__':
    main()
