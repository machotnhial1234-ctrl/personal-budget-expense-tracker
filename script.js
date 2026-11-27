
// =====================================
// SPENDWISE - JAVASCRIPT FOUNDATION
// =====================================

// 1. VARIABLES: Store budgeting information

let budget = 0;
let expenses = 0;
let remainingBalance = 0;

// 2. DATA TYPES
let appName = "SpendWise"; // String
let isActive = true;       // Boolean

// 3. COLLECT USER INPUT

console.log("Welcome to " + appName);

let budgetInput = prompt("Enter your monthly budget in KSh:");

let expensesInput = prompt("Enter your total expenses in KSh:");

// 4. CONVERT USER INPUT INTO NUMBERS

budget = Number(budgetInput);
expenses = Number(expensesInput);

// 5. REUSABLE FUNCTION: Calculate remaining balance

function calculateBalance(budget, expenses) {
    return budget - expenses;
}

// 6. FUNCTION: Calculate spending percentage

function calculateSpendingPercentage(budget, expenses) {
    return (expenses / budget) * 100;
}

// 7. VALIDATE INPUT AND PERFORM CALCULATIONS

if (
    budgetInput === null ||
    expensesInput === null ||
    budgetInput.trim() === "" ||
    expensesInput.trim() === "" ||
    !Number.isFinite(budget) ||
    !Number.isFinite(expenses) ||
    budget <= 0 ||
    expenses < 0
) {
    console.log("Please enter valid budget and expense amounts.");
} else {

    remainingBalance = calculateBalance(budget, expenses);

    let spendingPercentage =
        calculateSpendingPercentage(budget, expenses);

    // 8. DISPLAY RESULTS IN THE BROWSER CONSOLE

    console.log("========== SPENDWISE REPORT ==========");
    console.log("Monthly Budget: KSh " + budget.toFixed(2));
    console.log("Total Expenses: KSh " + expenses.toFixed(2));
    console.log("Remaining Balance: KSh " + remainingBalance.toFixed(2));
    console.log("Spending Percentage: " + spendingPercentage.toFixed(2) + "%");

    if (remainingBalance < 0) {
        console.log("Warning: You have exceeded your budget!");
    } else {
        console.log("Good job! You are within your budget.");
    }

    console.log("======================================");
}
