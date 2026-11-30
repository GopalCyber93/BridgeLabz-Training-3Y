// Q2. Multi-Type Data Summary

// Declare variables of different data types
let userName = "Gopal";
let age = 22;
let isStudent = true;
let subjects = ["JavaScript", "Java", "Python"];
let student = { name: "Gopal", age: 22 };
let address = null;
let marks;

// Create a formatted report with each value and its type
let report = [
    { Label: "Name", Value: userName, Type: typeof userName },
    { Label: "Age", Value: age, Type: typeof age },
    { Label: "Student", Value: isStudent, Type: typeof isStudent },
    {
        Label: "Subjects",
        Value: subjects,
        Type: Array.isArray(subjects) ? "array" : typeof subjects
    },
    { Label: "Student Object", Value: student, Type: typeof student },
    { Label: "Address", Value: address, Type: typeof address },
    { Label: "Marks", Value: marks, Type: typeof marks }
];

// Display the report in a table
console.table(report);
