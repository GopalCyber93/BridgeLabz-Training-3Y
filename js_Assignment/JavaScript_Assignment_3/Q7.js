"use strict";

// Custom error types
class InvalidOperationError extends Error {
    constructor(message) {
        super(message);
        this.name = "InvalidOperationError";
    }
}

class CalculationError extends Error {
    constructor(message) {
        super(message);
        this.name = "CalculationError";
    }
}

const operations = ["add", "divide", "power", "root", "subtract"];
const num1 = 25;
const num2 = 0;

// Change this value to test another operation
const operation = "divide";

try {
    let result;

    switch (operation) {
        case "add":
            result = num1 + num2;
            break;
        case "divide":
            if (num2 === 0) {
                throw new CalculationError("Cannot divide by zero");
            }
            result = num1 / num2;
            break;
        case "power":
            result = Math.pow(num1, num2);
            break;
        case "root":
            if (num1 < 0) {
                throw new CalculationError("Cannot find the square root of a negative number");
            }
            result = Math.sqrt(num1);
            break;
        case "subtract":
            result = num1 - num2;
            break;
        default:
            throw new InvalidOperationError("Operation is not recognized");
    }

    console.log("----- Calculator Summary -----");
    console.log(`Operation: ${operation}`);
    console.log(`Numbers: ${num1}, ${num2}`);
    console.log(`Result: ${result}`);
} catch (error) {
    console.log("----- Calculator Error -----");
    console.log(`Error type: ${error.name}`);
    console.log(`Message: ${error.message}`);
}
