import com.sun.net.httpserver.HttpServer;
import com.sun.net.httpserver.HttpHandler;
import com.sun.net.httpserver.HttpExchange;
import java.io.IOException;
import java.io.OutputStream;
import java.io.InputStream;
import java.net.InetSocketAddress;
import java.nio.charset.StandardCharsets;

public class MockServer {
    public static void main(String[] args) throws IOException {
        int port = 8000;
        HttpServer server = HttpServer.create(new InetSocketAddress(port), 0);
        server.createContext("/api/login", new LoginHandler());
        server.setExecutor(null); // creates a default executor
        System.out.println("Mock server running on port " + port + "...");
        server.start();
    }

    static class LoginHandler implements HttpHandler {
        @Override
        public void handle(HttpExchange t) throws IOException {
            if (!t.getRequestMethod().equalsIgnoreCase("POST")) {
                sendResponse(t, 404, "{\"status\": \"fail\", \"message\": \"Not Found\"}");
                return;
            }

            InputStream is = t.getRequestBody();
            String body = new String(is.readAllBytes(), StandardCharsets.UTF_8);
            
            // Simple parsing of JSON without external libraries
            String email = getValueFromJson(body, "email");
            String password = getValueFromJson(body, "password");

            // Check missing fields (omitted parameters)
            boolean hasEmailKey = body.contains("\"email\"");
            boolean hasPasswordKey = body.contains("\"password\"");

            if (!hasEmailKey) {
                sendResponse(t, 400, "{\"status\": \"fail\", \"message\": \"Missing required field: email\"}");
                return;
            }
            if (!hasPasswordKey) {
                sendResponse(t, 400, "{\"status\": \"fail\", \"message\": \"Missing required field: password\"}");
                return;
            }

            // Check empty fields
            if (email.isEmpty()) {
                sendResponse(t, 400, "{\"status\": \"fail\", \"message\": \"Email is required\"}");
                return;
            }
            if (password.isEmpty()) {
                sendResponse(t, 400, "{\"status\": \"fail\", \"message\": \"Password is required\"}");
                return;
            }

            // SQL Injection check
            if (email.contains("' OR '") || password.contains("' OR '")) {
                sendResponse(t, 401, "{\"status\": \"fail\", \"message\": \"SQL Injection attempt blocked\"}");
                return;
            }

            // Email format check
            if (!email.matches("^[\\w\\.\\+\\-]+@[\\w\\.\\-]+\\.[a-zA-Z]{2,}$")) {
                sendResponse(t, 400, "{\"status\": \"fail\", \"message\": \"Validation failed\", \"errors\": {\"email\": \"Invalid email format\"}}");
                return;
            }

            // Password length check
            if (password.length() < 6) {
                sendResponse(t, 400, "{\"status\": \"fail\", \"message\": \"Password must be at least 6 characters\"}");
                return;
            }

            // Valid login check
            if (email.equals("test@gmail.com") && password.equals("123456")) {
                String successRes = "{"
                    + "\"status\": \"success\","
                    + "\"message\": \"Login successful\","
                    + "\"data\": {"
                    + "\"token\": \"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.mockToken12345\","
                    + "\"user\": {"
                    + "\"id\": 101,"
                    + "\"name\": \"John Doe\","
                    + "\"email\": \"test@gmail.com\","
                    + "\"role\": \"candidate\""
                    + "}"
                    + "}"
                    + "}";
                sendResponse(t, 200, successRes);
                return;
            }

            // Fallback: Incorrect password or unregistered email
            sendResponse(t, 401, "{\"status\": \"fail\", \"message\": \"Invalid email or password\"}");
        }

        private void sendResponse(HttpExchange t, int code, String response) throws IOException {
            byte[] bytes = response.getBytes(StandardCharsets.UTF_8);
            t.getResponseHeaders().set("Content-Type", "application/json");
            t.sendResponseHeaders(code, bytes.length);
            OutputStream os = t.getResponseBody();
            os.write(bytes);
            os.close();
        }

        private String getValueFromJson(String json, String key) {
            java.util.regex.Pattern p = java.util.regex.Pattern.compile("\"" + key + "\"\\s*:\\s*\"([^\"]*)\"");
            java.util.regex.Matcher m = p.matcher(json);
            if (m.find()) {
                return m.group(1);
            }
            return "";
        }
    }
}
