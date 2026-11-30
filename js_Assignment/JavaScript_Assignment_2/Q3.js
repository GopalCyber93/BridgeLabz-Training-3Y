// Q3. Math Utility Dashboard

// Set the input number
let x = 16.75;

// Perform the required mathematical operations
let roundedValue = Math.round(x);
let squareRoot = Math.sqrt(x);
let power = Math.pow(x, 3);
let randomNumber = Math.floor(Math.random() * 41) + 10;

// Display a formatted summary using a template literal
console.log(`
----- Math Utility Dashboard -----
Original Number: ${x}
Rounded Value: ${roundedValue}
Square Root: ${squareRoot.toFixed(2)}
Power (x^3): ${power.toFixed(2)}
Random Number (10-50): ${randomNumber}
----------------------------------
`);
