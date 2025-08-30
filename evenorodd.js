
let number = prompt("Enter a number:");

number = Number(number);
if (number % 2 === 0) {
  console.log(number + " is Even.");
  alert(number + " is Even.");
} else {
  console.log(number + " is Odd.");
  alert(number + " is Odd.");
}