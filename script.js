
// ==========================================
// SPENDWISE - INTERACTIVE BUDGET TRACKER
// ==========================================

// 1. VARIABLES

let monthlyBudget = 50000;

// 2. ARRAY: Store multiple expense records

let expenses = [];

// 3. SELECT HTML ELEMENTS USING THE DOM

const budgetInput = document.getElementById("monthlyBudget");
const updateBudgetBtn = document.getElementById("updateBudgetBtn");

const expenseForm = document.getElementById("expenseForm");
const descriptionInput = document.getElementById("expenseDescription");
const categoryInput = document.getElementById("expenseCategory");
const amountInput = document.getElementById("expenseAmount");

const displayBudget = document.getElementById("displayBudget");
const displayExpenses = document.getElementById("displayExpenses");
const displayBalance = document.getElementById("displayBalance");

const expenseList = document.getElementById("expenseList");
const budgetMessage = document.getElementById("budgetMessage");

// 4. FUNCTION: Format money in Kenyan Shillings

function formatMoney(amount) {
    return "KSh " + amount.toLocaleString("en-KE", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}

// 5. FUNCTION: Calculate total expenses using a LOOP

function calculateTotalExpenses() {
    let total = 0;

    for (let i = 0; i < expenses.length; i++) {
        total += expenses[i].amount;
    }

    return total;
}

// 6. FUNCTION: Calculate remaining balance

function calculateBalance() {
    return monthlyBudget - calculateTotalExpenses();
}

// 7. FUNCTION: Display expense records on the webpage

function displayExpenseRecords() {
    expenseList.innerHTML = "";

    // Check whether the array is empty
    if (expenses.length === 0) {
        expenseList.innerHTML = "<li>No expenses added yet.</li>";
        return;
    }

    // LOOP through all expense records
    for (let i = 0; i < expenses.length; i++) {
        const expense = expenses[i];

        const listItem = document.createElement("li");

        const expenseDetails = document.createElement("span");
        expenseDetails.textContent =
            expense.description + " (" + expense.category + ") - " +
            formatMoney(expense.amount);

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.type = "button";

        // EVENT LISTENER: Delete an expense
        deleteButton.addEventListener("click", function () {
            expenses.splice(i, 1);
            updateDashboard();
        });

        listItem.appendChild(expenseDetails);
        listItem.appendChild(deleteButton);

        expenseList.appendChild(listItem);
    }
}

// 8. FUNCTION: Update dashboard information

function updateDashboard() {
    const total = calculateTotalExpenses();
    const balance = calculateBalance();

    displayBudget.textContent = formatMoney(monthlyBudget);
    displayExpenses.textContent = formatMoney(total);
    displayBalance.textContent = formatMoney(balance);

    // CONDITIONAL STATEMENTS: Check spending status

    if (balance < 0) {
        budgetMessage.textContent =
            "Warning! You have exceeded your monthly budget by " +
            formatMoney(Math.abs(balance)) + ".";

    } else if (balance === 0) {
        budgetMessage.textContent =
            "You have used your entire monthly budget.";

    } else if (total === 0) {
        budgetMessage.textContent =
            "Welcome! Start adding your expenses.";

    } else {
        budgetMessage.textContent =
            "Good job! You are within your budget. You have " +
            formatMoney(balance) + " remaining.";
    }

    displayExpenseRecords();
}

// 9. EVENT LISTENER: Add a new expense

expenseForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const description = descriptionInput.value.trim();
    const category = categoryInput.value;
    const amount = Number(amountInput.value);

    // Validate user input
    if (description === "" || category === "") {
        alert("Please complete all expense fields.");
        return;
    }

    if (!Number.isFinite(amount) || amount <= 0) {
        alert("Please enter a valid expense amount greater than zero.");
        return;
    }

    // Store expense as an object inside the array
    const newExpense = {
        description: description,
        category: category,
        amount: amount
    };

    expenses.push(newExpense);

    // Update webpage
    updateDashboard();

    // Clear the form
    expenseForm.reset();
});

// 10. EVENT LISTENER: Update monthly budget

updateBudgetBtn.addEventListener("click", function () {
    const newBudget = Number(budgetInput.value);

    if (!Number.isFinite(newBudget) || newBudget <= 0) {
        alert("Please enter a valid monthly budget greater than zero.");
        return;
    }

    monthlyBudget = newBudget;

    updateDashboard();
});

// 11. INITIALIZE THE DASHBOARD

budgetInput.value = monthlyBudget;

updateDashboard();

console.log("SpendWise interactive application loaded successfully.");
