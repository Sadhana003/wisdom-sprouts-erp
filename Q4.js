let n = Number(prompt("Enter a number:"));

console.log("Forward Pattern:");

for (let i = 1; i <= n; i++) {

    let line = "";

    for (let j = 1; j <= i; j++) {
        line = line + j;
    }

    console.log(line);
}

console.log("Reverse Pattern:");

for (let i = n; i >= 1; i--) {

    let line = "";

    for (let j = 1; j <= i; j++) {
        line = line + j;
    }

    console.log(line);
}