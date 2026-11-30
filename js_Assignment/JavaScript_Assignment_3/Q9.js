"use strict";

// Raw JSON strings to audit
const rawData = [
    '{"user":"Alex","age":25}',
    '{"id":2}',
    '{invalid}',
    '{"user":"Mina","age":"22"}'
];

const cleanData = [];
const errors = [];

for (let index = 0; index < rawData.length; index++) {
    const lineNumber = index + 1;

    try {
        // Parse the JSON text; malformed JSON throws a SyntaxError
        const parsedData = JSON.parse(rawData[index]);

        // Required keys must exist
        if (
            !Object.prototype.hasOwnProperty.call(parsedData, "user") ||
            !Object.prototype.hasOwnProperty.call(parsedData, "age")
        ) {
            throw new Error("Missing required user or age key");
        }

        // Convert age to a number and validate it
        parsedData.age = Number(parsedData.age);
        if (!Number.isFinite(parsedData.age) || parsedData.age < 0) {
            throw new Error("Invalid age value");
        }

        cleanData.push(parsedData);
        console.log(`Line ${lineNumber}: valid entry`, parsedData);
    } catch (error) {
        errors.push({
            line: lineNumber,
            message: error.message
        });
        console.log(`Line ${lineNumber}: ${error.name} - ${error.message}`);
    }
}

// Filter valid users who are under 18
const under18Users = cleanData.filter(user => user.age < 18);

console.log("Clean data:", cleanData);
console.log("Audit errors:", errors);
console.log("Users under 18:", under18Users);
console.log("Valid count:", cleanData.length);
console.log("Invalid count:", errors.length);

// Debugging: set a breakpoint inside try and catch to observe
// how JSON.parse errors transfer control to the catch block.
