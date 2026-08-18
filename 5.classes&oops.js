// Day 5 - Classes & OOP (Page Object Model Preparation)

console.log("🔵 DAY 5 - CLASSES & OOP");

// ---------- BASIC CLASS ----------
class User {
  constructor(username, password, role) {
    this.username = username;
    this.password = password;
    this.role = role;
    this.isLoggedIn = false;
  }

  login() {
    console.log(`🔐 ${this.username} is logging in...`);
    this.isLoggedIn = true;
    console.log(`✅ ${this.username} logged in successfully!`);
  }

  logout() {
    console.log(`🚪 ${this.username} is logging out...`);
    this.isLoggedIn = false;
    console.log(`✅ ${this.username} logged out.`);
  }

  displayInfo() {
    console.log(
      `👤 Username: ${this.username}, Role: ${this.role}, Logged In: ${this.isLoggedIn}`,
    );
  }
}

// ---------- CREATE USERS ----------
const adminUser = new User("admin", "admin123", "Admin");
const testerUser = new User("tester", "tester123", "Tester");

adminUser.displayInfo();
testerUser.displayInfo();

adminUser.login();
adminUser.displayInfo();

adminUser.logout();
adminUser.displayInfo();

// ---------- INHERITANCE (Extending a class) ----------
class AutomationTester extends User {
  constructor(username, password, role, framework) {
    super(username, password, role); // Calls the parent class constructor
    this.framework = framework;
  }

  runTests() {
    console.log(
      `🚀 ${this.username} is running tests with ${this.framework}...`,
    );
  }
}

const sdet = new AutomationTester(
  "sdet_bro",
  "securepass",
  "SDET",
  "Playwright",
);
sdet.displayInfo();
sdet.login();
sdet.runTests();

// ---------- SDET CONNECTION: PAGE OBJECT MODEL ----------
// In Playwright, we write classes like this:

class LoginPage {
  constructor(page) {
    this.page = page;
    this.usernameField = "#user-name";
    this.passwordField = "#password";
    this.loginButton = "#login-button";
  }

  async navigate() {
    await this.page.goto("https://saucedemo.com");
  }

  async login(username, password) {
    await this.page.fill(this.usernameField, username);
    await this.page.fill(this.passwordField, password);
    await this.page.click(this.loginButton);
  }

  async getErrorMessage() {
    return await this.page.textContent('[data-test="error"]');
  }
}

// This is exactly how you will write your automation framework!

console.log("✅ OOP concept learned! Ready for Playwright Page Object Model.");
