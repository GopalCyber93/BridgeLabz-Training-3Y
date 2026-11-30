// Q5. Boolean Logic Access System

// Declare the home security conditions
let isDoorLocked = true;
let isWindowClosed = true;
let isAlarmOn = true;
let isOwnerInside = true;

// Check whether all required security conditions are satisfied
if (isAlarmOn && isDoorLocked && isWindowClosed && isOwnerInside) {
    console.log("Secure");
} else {
    console.log("Unsafe");
}

// Change values to test another outcome
isDoorLocked = false;

if (isAlarmOn && isDoorLocked && isWindowClosed && isOwnerInside) {
    console.log("Secure");
} else {
    console.log("Unsafe");
}

// Demonstrate OR and NOT operators
console.log("Alarm is on OR owner is inside:", isAlarmOn || isOwnerInside);
console.log("Owner is outside:", !isOwnerInside);
