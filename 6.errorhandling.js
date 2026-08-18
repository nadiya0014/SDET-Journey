// Day 6 - try/catch & Error Handling

console.log("- ERROR HANDLING");

// ---------- BASIC try/catch ----------
console.log("----- Basic try/catch -----");
try {
  let result = 10 / 2;
  console.log("Result:", result);

  // This will throw an error
  let invalid = undefinedVariable; // undefinedVariable doesn't exist
  console.log("This won't run");
} catch (error) {
  console.log(" Error caught:", error.message);
} finally {
  console.log(" This runs no matter what (success or failure)");
}
console.log("Code continues here...");
////////////////////////////////////////////////
// ---------- Real-World SDET Example ----------
console.log("----- SDET: API Call with Error Handling -----");
async function fetchUserData(userId) {
  try {
    console.log(` Fetching user ${userId}...`);
    const response = await fetch(
      `https://jsonplaceholder.typicode.com/users/${userId}`,
    );
    if (!response.ok) {
      throw new Error(`HTTP Error! Status:${response.status}`);
    }
    const user = await response.json();

    console.log(`user name:${user.name}`);
    return user;
  } catch (error) {
    console.log("Failed to fetch user:", error.message);
    return null;
  }
}
// Test with valid ID
fetchUserData(2);
//Test with Invalid user
fetchUserData(1223);
// ---------- Custom Error Types ----------
console.log("----- Custom Error Handling -----");
class AutomationError extends Error {
  constructor(message, testcase) {
    super(message);
    this.name = "AutomationError";
    this.testCase = testCase;
    this.timestamp = new Date().toISOString();
  }
}
try {
  console.log("🔍 Running test: Login Test");

  let elementExists = false; // Simulating a missing element

  if (!elementExists) {
    throw new AutomationError(
      "Element #login-button not found on page",
      "TC_LOGIN_001",
    );
  }

  console.log("✅ Test passed!");
} catch (error) {
  console.log("error", error.name, ":", error.message);
  console.log(" Test Case:", error.testCase);
  console.log(" Time:", error.timestamp);
}

console.log("✅ Program completed without crashing!");
