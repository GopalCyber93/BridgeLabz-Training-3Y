"use strict";

// Outer function has its own execution context
function outer() {
    // var count is hoisted within outer(), initially undefined
    console.log("Outer count before assignment:", count);
    var count = 5;

    function inner() {
        // This inner var declaration creates a separate local binding.
        // It is hoisted in inner(), so this logs undefined, not outer count.
        console.log("Inner count before assignment:", count);
        var count = 10;
        console.log("Inner count after assignment:", count);
    }

    inner();
    console.log("Outer count after inner():", count);
}

outer();

// Arrow function comparison: this arrow function does not declare its own
// count, so it reads the count from the surrounding outer scope.
function outerWithArrow() {
    let count = 5;

    const innerArrow = () => {
        console.log("Arrow reads outer count:", count);
    };

    innerArrow();
}

outerWithArrow();

// Debugging: place breakpoints at each console.log, then inspect the
// Call Stack while outer() calls inner().
