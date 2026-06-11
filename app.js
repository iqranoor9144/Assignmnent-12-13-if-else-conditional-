//problem 1
let ch = prompt("Enter a character:");

let ascii = ch.charCodeAt(0);

if (ascii >= 65 && ascii <= 90) {
    alert("Uppercase Letter");
} else if (ascii >= 97 && ascii <= 122) {
    alert("Lowercase Letter");
} else {
    alert("Not an alphabet");
}
//problem 2
let num1 = +prompt("Enter first number:");
let num2 = +prompt("Enter second number:");

if (num1 > num2) {
    alert(num1 + " is larger");
} else if (num2 > num1) {
    alert(num2 + " is larger");
} else {
    alert("Both numbers are equal");
}
//problem 3
let num = +prompt("Enter a number:");

if (num > 0) {
    alert("Positive Number");
} else if (num < 0) {
    alert("Negative Number");
} else {
    alert("Zero");
}
//problem 4
let ch = prompt("Enter a character:").toLowerCase();

if (
    ch === "a" ||
    ch === "e" ||
    ch === "i" ||
    ch === "o" ||
    ch === "u"
) {
    alert(true);
} else {
    alert(false);
}
//problem 5
let correctPassword = "abc123";

let userPassword = prompt("Enter your password:");

if (userPassword === "") {
    alert("Please enter your password");
}
else if (userPassword === correctPassword) {
    alert("Correct! The password you entered matches the original password");
}
else {
    alert("Incorrect password");
}
//problem 6
var greeting;
var hour = 13;

if (hour < 18) {
    greeting = "Good day"}
else{
    greeting = "Good evening"
}
//problem 7
let time = Number(prompt("Enter time in 24-hour format (e.g. 1900):"));

if (time >= 0 && time < 1200) {
    alert("Good Morning!");
}
else if (time >= 1200 && time < 1700) {
    alert("Good Afternoon!");
}
else if (time >= 1700 && time < 2100) {
    alert("Good Evening!");
}
else if (time >= 2100 && time <= 2359) {
    alert("Good Night!");
}
else {
    alert("Invalid Time");
}