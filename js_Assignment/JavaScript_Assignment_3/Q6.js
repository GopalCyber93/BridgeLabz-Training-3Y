"use strict";

// Use a default row count of 5. In Node.js, an optional command-line
// argument can override it, for example: node Q6.js 4
const requestedRows = Number(process.argv[2]);
const rows = Number.isInteger(requestedRows) && requestedRows > 0
    ? requestedRows
    : 5;

// Generate the pyramid
for (let i = 1; i <= rows; i++) {
    let pattern = "";

    for (let j = 1; j <= i; j++) {
        pattern += "* ";
    }

    console.log(pattern.trimEnd());
}

// Compare var and let behavior in a loop
for (var varIndex = 1; varIndex <= 3; varIndex++) {
    console.log("var loop:", varIndex);
}
console.log("varIndex after loop:", varIndex);

// With let, the loop variable is block-scoped and is not accessible here.
// Uncommenting the next line would cause a ReferenceError:
// console.log(letIndex);

// Debugging: step through both loops and watch how the loop variables change.
// Strict mode catches assignments to undeclared variables.
