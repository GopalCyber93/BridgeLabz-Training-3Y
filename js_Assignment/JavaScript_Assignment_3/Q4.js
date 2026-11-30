"use strict";

// Original bug:
// greeting = "Welcome";
// In strict mode, assigning to an undeclared identifier throws ReferenceError.

function showMessage() {
    // Declare the variable so it belongs to this function's local scope
    const greeting = "Welcome";
    console.log(greeting);
}

showMessage();

// Watch this variable in the VS Code debugger
const watchVariable = "Debugging started";
console.log("Watch variable:", watchVariable);

// Debugging: set a breakpoint on the console.log inside showMessage(),
// press F5, and inspect the Call Stack and Local variables panels.
