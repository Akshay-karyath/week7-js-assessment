
let birthYear = prompt("Enter your birth year:");
birthYear = Number(birthYear);
let currentYear = new Date().getFullYear();
let age = currentYear - birthYear;
console.log("You are " + age + " years old.");
alert("You are " + age + " years old.");