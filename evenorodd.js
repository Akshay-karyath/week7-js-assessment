// Q2: Even or Odd Checker

// 1. Ask the user for a number
let number = prompt("Enter a number:");

// 2. Convert the input (string) to a number
number = Number(number);

// 3. Check if number is even or odd
if (number % 2 === 0) {
  console.log(number + " is Even.");
  alert(number + " is Even.");
} else {
  console.log(number + " is Odd.");
  alert(number + " is Odd.");
}