// Q4. Academic Performance Evaluator

// Marks of five subjects (each out of 100)
let marks = [90, 85, 88, 75, 92];

// Calculate total marks
let total = 0;
for (let i = 0; i < marks.length; i++) {
    total += marks[i];
}

// Calculate average and overall percentage
let average = total / marks.length;
let percentage = (total / (marks.length * 100)) * 100;

// Check whether any subject has marks below 35
let failed = marks.some(mark => mark < 35);

// Display marks summary
console.log("Total Marks:", total);
console.log("Average:", average.toFixed(2));
console.log("Percentage:", percentage.toFixed(2) + "%");

// A student is detained if any subject mark is below 35
if (failed) {
    console.log("Detained");
} else if (percentage >= 85) {
    console.log("Promoted with Distinction");
} else if (percentage >= 50 && percentage < 85) {
    console.log("Promoted");
} else {
    console.log("Detained");
}
