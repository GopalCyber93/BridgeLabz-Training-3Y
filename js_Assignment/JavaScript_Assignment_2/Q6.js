// Q6. Event-Based Counter Simulation

// Global counter variable
let count = 0;

// Increase the counter
function increment() {
    count++;
    console.log("Incremented Count:", count);
}

// Decrease the counter
function decrement() {
    count--;
    console.log("Decremented Count:", count);
}

// Nested function can access the outer function's count variable
function showCounterDetails() {
    function displayCount() {
        console.log("Current Count:", count);
    }

    displayCount();
}

// Simulate click events by calling the functions
increment();
increment();
increment();
decrement();
showCounterDetails();
