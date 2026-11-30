// Q8. Employee Salary Projection

// Declare current salary and annual increment rate
let salary = 30000;
let incrementRate = 10;

// Store each year's salary for the final table
let salaryReport = [];

// Calculate salary for the next five years
for (let year = 1; year <= 5; year++) {
    // Calculate the increment and add it to the salary
    let increment = salary * incrementRate / 100;
    salary += increment;

    // Save the rounded salary for this year
    salaryReport.push({
        Year: year,
        Salary: Number(salary.toFixed(2))
    });
}

// Display the five-year salary projection
console.table(salaryReport);
