// Q5. Weather Activity Planner

// Declare weather details
let temperature = 12;
let isRaining = false;
let windSpeed = 25;

// Choose an activity based on the weather
if (isRaining) {
    console.log("Stay indoors with hot coffee.");
} else if (temperature > 35) {
    console.log("Go swimming.");
} else if (temperature < 15 && windSpeed > 20) {
    console.log("Too cold and windy — stay home.");
} else {
    console.log("Perfect day for a walk.");
}

// Example condition using the logical OR operator
if (temperature > 35 || isRaining) {
    console.log("Special weather precautions required.");
}
