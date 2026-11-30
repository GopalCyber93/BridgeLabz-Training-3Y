// Q10. Departmental Employee Evaluator

// Department names and their performance scores
const departments = [
    ["HR", 72],
    ["Finance", 88],
    ["Tech", 95],
    ["Support", 63]
];

// Evaluate each department's score
for (let department of departments) {
    let departmentName = department[0];
    let score = department[1];

    console.log("Department:", departmentName);
    console.log("Score:", score);

    // Assign a performance category using nested conditions
    if (score >= 90) {
        console.log("Excellent");
    } else {
        if (score >= 75 && score <= 89) {
            console.log("Good");
        } else {
            if (score >= 60 && score <= 74) {
                console.log("Average");
            } else {
                console.log("Needs Improvement");
            }
        }
    }

    console.log("---------------------------");
}
