
# SpendWise - Interactive Budget Tracker

## Project Description

SpendWise is a personal budgeting and expense tracking application.

It allows users to set a monthly budget, add expenses, view expense records, calculate spending totals and monitor their remaining balance.

## Improvements Made This Week

- Added an interactive expense form.
- Added the ability to update the monthly budget.
- Added dynamic expense records.
- Added the ability to delete expenses.
- Added automatic budget calculations.
- Added spending feedback and budget warnings.

## JavaScript Concepts Implemented

### 1. Conditional Statements

The application uses if, else if and else statements to check whether the user is within budget, has used the full budget or has exceeded the budget.

### 2. Arrays

An array called expenses stores multiple expense records.

Each expense contains a description, category and amount.

### 3. Loops

A for loop processes expense records and calculates the total amount spent.

Another loop displays the expense records on the webpage.

### 4. DOM Manipulation

JavaScript uses document.getElementById() to select webpage elements.

It updates the dashboard using textContent and innerHTML, and creates expense records using createElement().

### 5. Event Listeners

The application uses addEventListener() to respond to user actions.

Examples include:
- Adding an expense through form submission.
- Updating the monthly budget.
- Deleting an expense.

### 6. Functions

Reusable functions organize the application logic:

- formatMoney() formats amounts in Kenyan Shillings.
- calculateTotalExpenses() calculates total spending.
- calculateBalance() calculates the remaining budget.
- displayExpenseRecords() displays expenses.
- updateDashboard() refreshes dashboard information.

## Challenges and Solutions

One challenge was updating the dashboard whenever an expense was added or deleted.

This was resolved by creating an updateDashboard() function that recalculates the totals and refreshes the expense records.

Another challenge was ensuring that user input was valid. Conditional statements were used to validate descriptions, categories, amounts and budgets.

## How to Run the Application

1. Open index.html in a web browser.
2. Enter or update your monthly budget.
3. Enter an expense description.
4. Select an expense category.
5. Enter the expense amount.
6. Click Add Expense.
7. View your updated balance and expense records.
8. Use Delete to remove an expense.

## Technologies Used

- HTML5
- CSS3
- JavaScript
- DOM Manipulation
- Arrays and Loops
- Conditional Statements
- Event Listeners

## Developer

Machot Nhial Daniel
