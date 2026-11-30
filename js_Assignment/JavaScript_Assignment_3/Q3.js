"use strict";

// Sample transaction data
const transactions = [
    { id: 1, amount: 2000 },
    { id: 2, amount: -500 },
    { id: 3 },
    null
];

const valid = [];
const invalid = [];

for (const transaction of transactions) {
    try {
        // A null entry cannot be inspected
        if (transaction === null) {
            throw new Error("NULL_ENTRY");
        }

        // Both id and amount are required
        if (transaction.id === undefined || transaction.amount === undefined) {
            throw new Error("MISSING_ID_OR_AMOUNT");
        }

        // Reject negative transaction amounts
        if (transaction.amount < 0) {
            throw new Error("NEGATIVE_AMOUNT");
        }

        valid.push(transaction);
        console.log("Valid transaction:", transaction);
    } catch (error) {
        invalid.push({
            transaction: transaction,
            reason: error.message
        });
        console.log("Invalid transaction:", error.message);
    }
}

console.log("Valid transactions:", valid);
console.log("Invalid transactions:", invalid);
console.log("Successful count:", valid.length);
console.log("Failed count:", invalid.length);

// Debugging: set a breakpoint inside the try block and inspect
// transaction, valid, and invalid in the VS Code Variables panel.
