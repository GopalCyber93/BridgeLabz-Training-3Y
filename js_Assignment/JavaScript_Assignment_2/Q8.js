// Q8. Dynamic Discount Evaluator

// Shopping cart with item, category, and price
const cart = [
    { item: "Laptop", category: "electronics", price: 45000 },
    { item: "Shoes", category: "fashion", price: 2500 },
    { item: "Book", category: "education", price: 600 }
];

// Calculate the original cart value using reduce()
const originalTotal = cart.reduce((sum, product) => sum + product.price, 0);

// Apply category-wise discounts
let discountedTotal = 0;

for (let product of cart) {
    let discountRate = 0;

    if (product.category === "electronics") {
        discountRate = 0.10;
    } else if (product.category === "fashion") {
        discountRate = 0.05;
    }

    let finalItemPrice = product.price * (1 - discountRate);
    discountedTotal += finalItemPrice;

    console.log(`${product.item}: ₹${finalItemPrice.toFixed(2)}`);
}

// Apply an extra 5% discount if the original cart value exceeds 50000
if (originalTotal > 50000) {
    discountedTotal *= 0.95;
}

// Display the final bill
console.log("Original Cart Total: ₹" + originalTotal.toFixed(2));
console.log("Final Cart Total: ₹" + discountedTotal.toFixed(2));
