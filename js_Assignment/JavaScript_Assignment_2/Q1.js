// Q1. Scope Conflict Resolver

// Global bonus variable
let bonus = 5000;

function calculateSalary() {
    // Local variables belong to this function
    let salary = 40000;
    let isPermanent = true;

    // Add the global bonus only for a permanent employee
    if (isPermanent) {
        salary += bonus;
    }
    console.log("Total Salary:", salary);

    // Change the local status and calculate again
    isPermanent = false;
    salary = 40000;

    if (isPermanent) {
        salary += bonus;
    }
    console.log("Salary after changing status:", salary);
}

// Call the function and show that the global bonus is unchanged
calculateSalary();
console.log("Global Bonus:", bonus);
