let balance = 10000;
let choice;
let amount;

do {
    console.log("\n----- ATM MENU -----");
    console.log("1. Check Balance");
    console.log("2. Deposit Money");
    console.log("3. Withdraw Money");
    console.log("4. Exit");

    choice = Number(prompt("Enter your choice:"));

    switch (choice) {

        case 1:
            console.log("Available Balance: ₹" + balance);
            break;

        case 2:
            amount = Number(prompt("Enter deposit amount:"));

            if (amount > 0) {
                balance = balance + amount;
                console.log("Money deposited successfully.");
                console.log("Updated Balance: ₹" + balance);
            } else {
                console.log("Deposit amount must be greater than zero.");
            }
            break;

        case 3:
            amount = Number(prompt("Enter withdrawal amount:"));

            if (amount <= 0) {
                console.log("Enter a valid amount.");
            } 
            else if (amount > balance) {
                console.log("Insufficient Balance.");
            } 
            else if (amount % 100 !== 0) {
                console.log("Withdrawal must be a multiple of 100.");
            } 
            else {
                balance = balance - amount;
                console.log("Please collect your cash.");
                console.log("Remaining Balance: ₹" + balance);
            }
            break;

        case 4:
            console.log("Thank you for using ATM.");
            break;

        default:
            console.log("Invalid choice. Try again.");
    }

} while (choice !== 4);