import http.server
import json
import re

class MockLoginHandler(http.server.BaseHTTPRequestHandler):
    def log_message(self, format, *args):
        # Suppress default logs to keep output clean
        return

    def do_POST(self):
        if self.path != '/api/login':
            self.send_response(404)
            self.end_headers()
            self.wfile.write(json.dumps({"status": "fail", "message": "Not Found"}).encode('utf-8'))
            return

        content_length = int(self.headers.get('Content-Length', 0))
        post_data = self.rfile.read(content_length)

        try:
            payload = json.loads(post_data.decode('utf-8'))
        except json.JSONDecodeError:
            self.send_response(400)
            self.send_header('Content-Type', 'application/json')
            self.end_headers()
            self.wfile.write(json.dumps({"status": "fail", "message": "Invalid JSON format"}).encode('utf-8'))
            return

        email = payload.get('email')
        password = payload.get('password')

        # Check missing fields
        if 'email' not in payload:
            self.send_response(400)
            self.send_header('Content-Type', 'application/json')
            self.end_headers()
            self.wfile.write(json.dumps({"status": "fail", "message": "Missing required field: email"}).encode('utf-8'))
            return

        if 'password' not in payload:
            self.send_response(400)
            self.send_header('Content-Type', 'application/json')
            self.end_headers()
            self.wfile.write(json.dumps({"status": "fail", "message": "Missing required field: password"}).encode('utf-8'))
            return

        # Check empty fields
        if email == "":
            self.send_response(400)
            self.send_header('Content-Type', 'application/json')
            self.end_headers()
            self.wfile.write(json.dumps({"status": "fail", "message": "Email is required"}).encode('utf-8'))
            return

        if password == "":
            self.send_response(400)
            self.send_header('Content-Type', 'application/json')
            self.end_headers()
            self.wfile.write(json.dumps({"status": "fail", "message": "Password is required"}).encode('utf-8'))
            return

        # Check SQL Injection attempts
        if "' OR '" in str(email) or "' OR '" in str(password):
            self.send_response(401)
            self.send_header('Content-Type', 'application/json')
            self.end_headers()
            self.wfile.write(json.dumps({"status": "fail", "message": "SQL Injection attempt blocked"}).encode('utf-8'))
            return

        # Validate email format (simple regex)
        email_regex = r'^[\w\.\+\-]+@[\w\.\-]+\.[a-zA-Z]{2,}$'
        if not re.match(email_regex, email):
            self.send_response(400)
            self.send_header('Content-Type', 'application/json')
            self.end_headers()
            self.wfile.write(json.dumps({"status": "fail", "message": "Validation failed", "errors": {"email": "Invalid email format"}}).encode('utf-8'))
            return

        # Password length validation (boundary checks)
        if len(password) < 6:
            self.send_response(400)
            self.send_header('Content-Type', 'application/json')
            self.end_headers()
            self.wfile.write(json.dumps({"status": "fail", "message": "Password must be at least 6 characters"}).encode('utf-8'))
            return

        # Positive Case: Valid credentials
        if email == "test@gmail.com" and password == "123456":
            self.send_response(200)
            self.send_header('Content-Type', 'application/json')
            self.end_headers()
            self.wfile.write(json.dumps({
                "status": "success",
                "message": "Login successful",
                "data": {
                    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.mockToken12345",
                    "user": {
                        "id": 101,
                        "name": "John Doe",
                        "email": "test@gmail.com",
                        "role": "candidate"
                    }
                }
            }).encode('utf-8'))
            return

        # Negative Case: Invalid credentials
        self.send_response(401)
        self.send_header('Content-Type', 'application/json')
        self.end_headers()
        self.wfile.write(json.dumps({"status": "fail", "message": "Invalid email or password"}).encode('utf-8'))

def run(server_class=http.server.HTTPServer, handler_class=MockLoginHandler, port=8000):
    server_address = ('', port)
    httpd = server_class(server_address, handler_class)
    print(f"Mock server running on port {port}...")
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\nShutting down server.")
        httpd.server_close()

if __name__ == '__main__':
    run()
