// Day 3 - Async/Await & Promises
// THIS IS CRITICAL FOR PLAYWRIGHT!

console.log("🔵 DAY 3 - ASYNC/AWAIT");

// ---------- PROMISE BASICS ----------
// A Promise is something that will happen in the future.
// It has 3 states: Pending, Fulfilled, Rejected.

const myPromise = new Promise((resolve, reject) => {
  let bugFixed = true; // Change to false to test reject

  if (bugFixed) {
    resolve("✅ Bug has been fixed!");
  } else {
    reject("❌ Bug is still open!");
  }
});

// Using .then() and .catch()
myPromise
  .then((message) => console.log("Success:", message))
  .catch((error) => console.log("Error:", error));

// ---------- ASYNC/AWAIT (The Modern Way) ----------
// async makes a function return a Promise.
// await pauses execution until the Promise resolves.

function fetchTestCases() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(["Login Test", "Cart Test", "Checkout Test"]);
    }, 1000); // Simulates waiting for 1 second
  });
}

async function runTests() {
  console.log("🔄 Fetching test cases...");
  const testCases = await fetchTestCases(); // WAITS until done
  console.log("📋 Got test cases:", testCases);
  console.log("🚀 Starting execution...");
}

runTests();

// ---------- REAL-WORLD USE CASE (What you'll do in Playwright) ----------
// In Playwright, you will write:
// await page.goto('https://saucedemo.com');
// await page.click('#login-button');
// await expect(page).toHaveText('Products');
// Every "await" is waiting for something to finish before moving on.
