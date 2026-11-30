"use strict";

// Correct ES6 version: unique parameter names, declared local variable,
// and no attempt to delete a variable binding.
function demo(firstArgument, secondArgument) {
    let total = 10;

    console.log("First argument:", firstArgument);
    console.log("Second argument:", secondArgument);
    console.log("Total:", total);
}

demo(5, 10);

// Strict-mode observations:
// - Duplicate parameter names are a SyntaxError in strict-mode functions.
// - Assigning to an undeclared variable throws ReferenceError.
// - delete on an unqualified identifier is a SyntaxError in strict mode.
//
// To compare without strict mode, run a separate file that omits
// "use strict". In a non-strict ordinary function duplicate parameters
// are permitted; an undeclared assignment may create a global property.
// Avoid running such code in production.
