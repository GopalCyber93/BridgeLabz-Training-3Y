// Q7. Customer Feedback Processor

// Store customer feedback
let feedback = "Great product! Fast delivery and amazing sound quality!";

// Split the feedback into words and count them
let words = feedback.trim().split(/\s+/);
let wordCount = words.length;

// Convert feedback to lowercase for case-insensitive checks
let lowerFeedback = feedback.toLowerCase();

// Check whether feedback contains negative words
let hasBad = lowerFeedback.includes("bad");
let hasPoor = lowerFeedback.includes("poor");

// Display the feedback report
console.log("Feedback:", feedback);
console.log("Word Count:", wordCount);

if (!hasBad && !hasPoor) {
    console.log("Positive Feedback");
} else {
    console.log("Needs Improvement");
}
