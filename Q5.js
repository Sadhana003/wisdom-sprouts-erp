let username = prompt("Enter username:");

let valid = true;
let reason = "";

if (username.length < 5) {
    valid = false;
    reason = "Username must contain at least 5 characters.";
}

if (valid) {
    for (let i = 0; i < username.length; i++) {
        if (username[i] === " ") {
            valid = false;
            reason = "Username must not contain spaces.";
            break;
        }
    }
}

if (valid) {
    let first = username.charCodeAt(0);

    if (!((first >= 65 && first <= 90) ||
          (first >= 97 && first <= 122))) {
        valid = false;
        reason = "Username must start with an alphabet.";
    }
}

let hasNumber = false;

for (let i = 0; i < username.length; i++) {
    if (username[i] >= "0" && username[i] <= "9") {
        hasNumber = true;
    }
}

if (valid && !hasNumber) {
    valid = false;
    reason = "Username must contain at least one number.";
}

let lastChar = username[username.length - 1];

if (valid && lastChar >= "0" && lastChar <= "9") {
    valid = false;
    reason = "Username must not end with a number.";
}

if (valid) {
    console.log("Valid Username");
} else {
    console.log("Invalid Username");
    console.log("Reason:", reason);
}