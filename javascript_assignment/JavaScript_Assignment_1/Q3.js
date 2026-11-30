// Q3. Monthly Expense Tracker

// Store monthly expenses for five categories
let expenses = {
    food: 3000,
    travel: 1500,
    rent: 5000,
    bills: 1000,
    leisure: 1000
};

// Calculate total expenses
let total = 0;
total += expenses.food;
total += expenses.travel;
total += expenses.rent;
total += expenses.bills;
total += expenses.leisure;

// Calculate average expense per category
let average = total / 5;

// Add 10% tax to the total
let tax = total * 0.10;
let finalAmount = total;
finalAmount += tax;

// Display the results
console.log("Total Expenses: ₹" + total.toFixed(2));
console.log("Average Expenses: ₹" + average.toFixed(2));
console.log("Tax Amount: ₹" + tax.toFixed(2));
console.log("Final Amount: ₹" + finalAmount.toFixed(2));
