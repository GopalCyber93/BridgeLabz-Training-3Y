// Q4. Array Performance Analyzer

// Generate 8 random scores between 30 and 100
let scores = [];

for (let i = 0; i < 8; i++) {
    scores.push(Math.floor(Math.random() * 71) + 30);
}

// Find the highest and lowest scores
let highestScore = Math.max(...scores);
let lowestScore = Math.min(...scores);

// Calculate the total and average using reduce()
let totalScore = scores.reduce((sum, score) => sum + score, 0);
let averageScore = totalScore / scores.length;

// Filter scores of students who passed (50 or above)
let passedScores = scores.filter(score => score >= 50);

// Use map() to create a readable list of scores
let scoreReport = scores.map((score, index) => ({
    Student: index + 1,
    Score: score,
    Result: score >= 50 ? "Pass" : "Fail"
}));

// Display the full summary
console.table(scoreReport);
console.log("Highest Score:", highestScore);
console.log("Lowest Score:", lowestScore);
console.log("Average Score:", averageScore.toFixed(2));
console.log("Number of Students Passed:", passedScores.length);
