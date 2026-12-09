let units = Number(prompt("Enter electricity units:"));

let bill = 0;
let surcharge = 0;

if (units <= 100) {
    bill = units * 2;
} 
else if (units <= 200) {
    bill = (100 * 2) + (units - 100) * 3;
} 
else {
    bill = (100 * 2) + (100 * 3) + (units - 200) * 5;
}

if (bill > 1000) {
    surcharge = bill * 0.05;
}

let finalBill = bill + surcharge;

console.log("Units Consumed:", units);
console.log("Electricity Charges: ₹", bill);
console.log("Surcharge: ₹", surcharge);
console.log("Final Bill Amount: ₹", finalBill);