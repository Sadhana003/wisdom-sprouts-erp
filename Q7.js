let customerName = prompt("Enter customer name:");

let n = Number(prompt("Enter number of products:"));

let totalAmount = 0;
let totalQuantity = 0;

for (let i = 1; i <= n; i++) {

    console.log("Product " + i);

    let productName = prompt("Enter product name:");
    let price = Number(prompt("Enter product price:"));
    let quantity = Number(prompt("Enter quantity:"));

    let productTotal = price * quantity;

    totalAmount = totalAmount + productTotal;
    totalQuantity = totalQuantity + quantity;

    console.log("Product Name:", productName);
    console.log("Product Total: ₹" + productTotal);
}

let discount = 0;
let additionalDiscount = 0;

if (totalAmount >= 1000 && totalAmount <= 4999) {
    discount = totalAmount * 0.05;
} 
else if (totalAmount >= 5000 && totalAmount <= 9999) {
    discount = totalAmount * 0.10;
} 
else if (totalAmount >= 10000) {
    discount = totalAmount * 0.15;
}

if (totalQuantity > 5) {
    additionalDiscount = 100;
}

let finalAmount = totalAmount - discount - additionalDiscount;

console.log("\n----- SHOPPING BILL -----");

console.log("Customer Name:", customerName);
console.log("Total Products:", totalQuantity);
console.log("Total Amount: ₹" + totalAmount);
console.log("Discount: ₹" + discount);
console.log("Additional Discount: ₹" + additionalDiscount);
console.log("Final Amount: ₹" + finalAmount);

if (finalAmount > 10000) {
    console.log("Customer Category: Premium Customer");
} 
else {
    console.log("Customer Category: Regular Customer");
}