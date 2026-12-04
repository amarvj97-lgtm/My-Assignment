const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Enter a number: ", function(input) {

    let number = Number(input);
    let originalNumber = number;
    let reversedNumber = 0;

    if (number < 0) {
        console.log("The number is not a palindrome");
    } else {

        while (number > 0) {
            let digit = number % 10;
            reversedNumber = reversedNumber * 10 + digit;
            number = Math.floor(number / 10);
        }

        console.log("Original Number: " + originalNumber);
        console.log("Reversed Number: " + reversedNumber);

        if (originalNumber === reversedNumber) {
            console.log("The number is a palindrome");
        } else {
            console.log("The number is not a palindrome");
        }
    }

    rl.close();
});