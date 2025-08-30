// 1. Ask the user for their birth year
let birthYear = prompt("Enter your birth year:");

// 2. Convert the input (string) to a number
birthYear = Number(birthYear);

// 3. Get the current year from the system
let currentYear = new Date().getFullYear();

// 4. Calculate the age
let age = currentYear - birthYear;

// 5. Show the result
console.log("You are " + age + " years old.");
alert("You are " + age + " years old.");