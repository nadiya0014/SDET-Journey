// Day 2 - JavaScript Arrays, Objects, and Array Methods

console.log(" DAY 2 JS PRACTICE");

// ---------- ARRAYS ----------
let testCases = ["Login Test", "Add to Cart Test", "Checkout Test"];
console.log("Test Cases:", testCases);

// Add a new test case
testCases.push("Payment Test");
console.log("After adding:", testCases);

// ---------- OBJECTS ----------
let bugReport = {
  id: "BUG-001",
  title: "Login button not working",
  severity: "High",
  priority: "Critical",
  status: "Open",
};
console.log("Bug Report:", bugReport);
console.log("Bug Title:", bugReport.title);

// ---------- ARRAY METHODS (map, filter, forEach) ----------
let bugs = [
  { id: "BUG-001", severity: "High", status: "Open" },
  { id: "BUG-002", severity: "Low", status: "Closed" },
  { id: "BUG-003", severity: "Medium", status: "Open" },
];

// forEach - loop through each item
console.log("---- All Bugs ----");
bugs.forEach((bug) => console.log(bug.id, "-", bug.status));

// filter - get only Open bugs
let openBugs = bugs.filter((bug) => bug.status === "Open");
console.log("---- Open Bugs ----", openBugs);

// map - create an array of just bug IDs
let bugIds = bugs.map((bug) => bug.id);
console.log("Bug IDs:", bugIds);

// ---------- PRACTICE CHALLENGE ----------
// You have an array of test results. Calculate how many passed.
let testResults = ["Pass", "Fail", "Pass", "Pass", "Fail", "Pass"];
let passCount = testResults.filter((result) => result === "Pass").length;
console.log("Total Passed:", passCount, "out of", testResults.length);
