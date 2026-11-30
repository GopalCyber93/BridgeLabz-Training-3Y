"use strict";

// Employee records supplied as strings
const employees = [
    { name: "Amit", salary: "45000", years: "5" },
    { name: "Sara", salary: "38000", years: "2" },
    { name: "Kiran", salary: "52000", years: "7" }
];

for (const employee of employees) {
    try {
        // Check that required properties are present
        if (
            !employee ||
            typeof employee.name !== "string" ||
            employee.salary === undefined ||
            employee.years === undefined
        ) {
            throw new Error("Missing employee property");
        }

        // Convert salary and experience to numbers
        const salary = Number(employee.salary);
        const years = Number(employee.years);

        if (!Number.isFinite(salary) || !Number.isFinite(years)) {
            throw new Error("Salary or years is not a valid number");
        }

        // Employees with more than 3 years receive 10%; others receive 5%
        const bonus = salary * (years > 3 ? 0.10 : 0.05);
        const totalSalary = salary + bonus;

        console.log(`
Employee: ${employee.name}
Salary: ₹${salary.toFixed(2)}
Experience: ${years} years
Bonus: ₹${bonus.toFixed(2)}
Total Salary: ₹${totalSalary.toFixed(2)}
------------------------------
`);
    } catch (error) {
        console.log("Employee processing error:", error.message);
    }
}

// Strict mode prevents accidental implicit global assignments.
