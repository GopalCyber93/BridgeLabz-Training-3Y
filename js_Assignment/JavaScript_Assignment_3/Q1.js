"use strict";

// Mixed API data
const apiData = ["25", "true", "false", "NaN", " ", "100px", "3.14", null, undefined];

// Store valid numeric values and invalid values separately
const validNumbers = [];
const invalidNumbers = [];

// Convert every value to Number, Boolean, and String forms
for (const value of apiData) {
    const numberValue = Number(value);
    const booleanValue = Boolean(value);
    const stringValue = String(value);

    // Explicitly reject blank strings and the text "NaN"
    const isRejectedString =
        typeof value === "string" &&
        (value.trim() === "" || value.trim().toLowerCase() === "nan");

    if (isRejectedString || !Number.isFinite(numberValue)) {
        invalidNumbers.push(value);
    } else {
        validNumbers.push(numberValue);
    }

    console.log("------------------------------");
    console.log("Original:", value);
    console.log("Number form:", numberValue);
    console.log("Boolean form:", booleanValue);
    console.log("String form:", stringValue);
}

// Print the final report
console.log("Valid numeric data:", validNumbers);
console.log("Invalid data:", invalidNumbers);
