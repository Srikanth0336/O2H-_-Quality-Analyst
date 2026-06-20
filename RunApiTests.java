import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.time.Duration;

public class RunApiTests {
    private static final String URL = "http://localhost:8000/api/login";

    static class TestCase {
        String id;
        String description;
        String payload;
        int expectedStatus;
        String expectedMessage;

        TestCase(String id, String description, String payload, int expectedStatus, String expectedMessage) {
            this.id = id;
            this.description = description;
            this.payload = payload;
            this.expectedStatus = expectedStatus;
            this.expectedMessage = expectedMessage;
        }
    }

    public static void main(String[] args) {
        TestCase[] testCases = {
            new TestCase("API_TC_POS_001", "Valid Email and Password (Positive)", 
                "{\"email\":\"test@gmail.com\",\"password\":\"123456\"}", 200, "Login successful"),
            new TestCase("API_TC_NEG_001", "Invalid Email Format", 
                "{\"email\":\"test_gmail.com\",\"password\":\"123456\"}", 400, "Invalid email format"),
            new TestCase("API_TC_NEG_002", "Incorrect Password", 
                "{\"email\":\"test@gmail.com\",\"password\":\"wrongpassword\"}", 401, "Invalid email or password"),
            new TestCase("API_TC_NEG_003", "Empty Email Field", 
                "{\"email\":\"\",\"password\":\"123456\"}", 400, "Email is required"),
            new TestCase("API_TC_NEG_004", "Empty Password Field", 
                "{\"email\":\"test@gmail.com\",\"password\":\"\"}", 400, "Password is required"),
            new TestCase("API_TC_NEG_005", "Missing Email Parameter", 
                "{\"password\":\"123456\"}", 400, "Missing required field: email"),
            new TestCase("API_TC_NEG_006", "Missing Password Parameter", 
                "{\"email\":\"test@gmail.com\"}", 400, "Missing required field: password"),
            new TestCase("API_TC_BND_002", "Password Length - 1 Character (Minimum Boundary)", 
                "{\"email\":\"test@gmail.com\",\"password\":\"1\"}", 400, "Password must be at least 6 characters"),
            new TestCase("API_TC_BND_004", "Special Characters in Email (RFC Valid Aliases)", 
                "{\"email\":\"test+alias.qa@gmail.com\",\"password\":\"123456\"}", 401, "Invalid email or password"),
            new TestCase("API_TC_BND_005", "SQL Injection Attempt", 
                "{\"email\":\"test@gmail.com' OR '1'='1\",\"password\":\"123456' OR '1'='1\"}", 401, "SQL Injection attempt blocked")
        };

        System.out.println("============================================================");
        System.out.println("API AUTOMATION TEST RUNNER (JAVA) - POST /api/login");
        System.out.println("============================================================");

        HttpClient client = HttpClient.newBuilder()
                .connectTimeout(Duration.ofSeconds(5))
                .build();

        int passedCount = 0;
        for (TestCase tc : testCases) {
            if (runTest(client, tc)) {
                passedCount++;
            }
        }

        System.out.println("============================================================");
        System.out.println("Results: " + passedCount + "/" + testCases.length + " Passed");
        System.out.println("============================================================");
    }

    private static boolean runTest(HttpClient client, TestCase tc) {
        long startTime = System.currentTimeMillis();
        HttpRequest request = HttpRequest.newBuilder()
                .uri(URI.create(URL))
                .header("Content-Type", "application/json")
                .POST(HttpRequest.BodyPublishers.ofString(tc.payload))
                .build();

        try {
            HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
            long duration = System.currentTimeMillis() - startTime;
            int statusCode = response.statusCode();
            String responseBody = response.body();

            boolean passed = (statusCode == tc.expectedStatus) && responseBody.contains(tc.expectedMessage);
            String statusStr = passed ? "PASS" : "FAIL";

            System.out.printf("[%s] %s -> %s (%dms)\n", tc.id, tc.description, statusStr, duration);
            if (!passed) {
                System.out.println("    Expected: Status " + tc.expectedStatus + ", Message containing: '" + tc.expectedMessage + "'");
                System.out.println("    Got:      Status " + statusCode + ", Body: " + responseBody);
            }
            return passed;
        } catch (Exception e) {
            System.out.printf("[%s] %s -> FAIL (Connection Error: %s)\n", tc.id, tc.description, e.getMessage());
            return false;
        }
    }
}
