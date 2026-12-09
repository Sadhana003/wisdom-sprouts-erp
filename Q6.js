let sentence = prompt("Enter a sentence:");

let characters = 0;
let vowels = 0;
let consonants = 0;
let spaces = 0;

let reverse = "";
let currentWord = "";
let longestWord = "";

for (let i = 0; i < sentence.length; i++) {

    let ch = sentence[i];

    // Count spaces and characters
    if (ch === " ") {
        spaces++;

        if (currentWord.length > longestWord.length) {
            longestWord = currentWord;
        }

        currentWord = "";
    } 
    else {
        characters++;
        currentWord = currentWord + ch;

        let lower = ch.toLowerCase();

        if (lower === "a" || lower === "e" ||
            lower === "i" || lower === "o" ||
            lower === "u") {

            vowels++;
        } 
        else if ((lower >= "a" && lower <= "z")) {
            consonants++;
        }
    }
}

// Check last word
if (currentWord.length > longestWord.length) {
    longestWord = currentWord;
}

// Reverse sentence
for (let i = sentence.length - 1; i >= 0; i--) {
    reverse = reverse + sentence[i];
}

console.log("Total Characters (excluding spaces):", characters);
console.log("Total Vowels:", vowels);
console.log("Total Consonants:", consonants);
console.log("Total Spaces:", spaces);
console.log("Reverse Sentence:", reverse);
console.log("Longest Word:", longestWord);