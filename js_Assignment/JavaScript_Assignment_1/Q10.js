// Q10. Citizen Eligibility Validator

// Declare age and citizenship status
let age = 22;
let isCitizen = true;

// Check eligibility using nested if-else statements
if (isCitizen) {
    if (age >= 18) {
        console.log("Eligible for all services.");
    } else {
        console.log("Not eligible yet.");
    }
} else {
    if (age >= 18 && age <= 20) {
        console.log("Only age criteria met.");
    } else if (age >= 18) {
        console.log("Only age criteria met.");
    } else {
        console.log("Not eligible yet.");
    }
}

// Note: The assignment's "Eligible to vote only" condition overlaps
// with "Eligible for all services" (citizen and age >= 18).
// Therefore, the all-services condition takes priority as written.
