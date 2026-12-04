 // Declare variables with different data types

let name = "Amarnath";       // String
let age = 25;                // Number
let isStudent = true;        // Boolean
let address;                 // Undefined
let salary = null;           // Null

// Display values and their data types

console.log("Value:", name, "Type:", typeof name);
console.log("Value:", age, "Type:", typeof age);
console.log("Value:", isStudent, "Type:", typeof isStudent);
console.log("Value:", address, "Type:", typeof address);
console.log("Value:", salary, "Type:", typeof salary);

// NaN example
let q = "Hello" / 2;
console.log("NaN Value:", q);
console.log("NaN Type:", typeof q);

// Infinity example
let r = 10 / 0;
console.log("Infinity Value:", r);
console.log("Infinity Type:", typeof r);

// Decimal number example
let s = 25.75;
console.log("Decimal Value:", s);
console.log("Decimal Type:", typeof s);

// Declaring variables using var, let and const

var Sachin = 95;
let Dhoni = 99;
const vijay = 100;

console.log(Sachin);
console.log(Dhoni);
console.log(vijay);

// Redeclaring variables

// Using var
var x = 100;
var x = 200;
console.log(x); 

// Using let
let y = 101;
console.log(y); 
// let y = 101; 

// Using const
const z = 109;
console.log(z); 
// const z = 109; 

// Reassigning a value to variables

// Using var
var a = 10;
a = 20;
console.log(a);

// Using let
let b = 30;
b = 40;
console.log(b);

// Using const
const c = 50;
// c = 60; 
console.log(c);

// Block scope example

var xy = 10;
let xx = 20;
const xz = 30;

{
    var xy = 100;
    let xx = 200;
    const xz = 300;
}

console.log(xy); // 100
// console.log(xx); 
// console.log(xz); 

// Function scope example

var aa = 10;
let bb = 20;
const cc = 30;

function test() {
    var x = 100;
    let y = 200;
    const z = 300;

    console.log(x);
    console.log(y);
    console.log(z);
}

test();

// console.log(x); 
// console.log(y); 
// console.log(z);

// Hoisting example using var, let and const

console.log(d);
var d = 10;

// console.log(d); 

let e = 20;

console.log(e);

// console.log(c); 

const f = 30;

console.log(f);

// Palindrome number check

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