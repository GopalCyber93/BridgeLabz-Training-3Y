// Q6. Progressive Discount System

// Purchase amount (change this value to test other discount tiers)
let total = 12000;
let discount = 0;

// Select the discount percentage
if (total >= 10000) {
    discount = 25;
} else if (total >= 5000) {
    discount = 15;
} else if (total >= 2000) {
    discount = 5;
} else {
    discount = 0;
}

// Calculate discount amount and final price
let discountAmount = total * discount / 100;
let finalPrice = Math.round(total - discountAmount);

// Display the bill summary
console.log("Original Total: ₹" + total);
console.log("Discount: " + discount + "%");
console.log("Discount Amount: ₹" + discountAmount);
console.log("Final Price: ₹" + finalPrice);
