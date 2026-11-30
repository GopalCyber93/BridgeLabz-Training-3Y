"use strict";

// Hoisting demonstration:
// console.log(score) would print undefined because var is initialized
// with undefined during hoisting.
// Calling announce() works because function declarations are hoisted.
// Reading let status before initialization throws a TDZ ReferenceError.

// Corrected order: initialize values before using them
let score = 50;
let status = "ready";

function announce() {
    console.log("Game started");
}

function startGame() {
    console.log(status);
}

console.log(score);
announce();
startGame();

// Arrow function comparison: a const-bound arrow function is not usable
// before its initialization, unlike a function declaration.
const announceWithArrow = () => {
    console.log("Game started using arrow function");
};

announceWithArrow();
