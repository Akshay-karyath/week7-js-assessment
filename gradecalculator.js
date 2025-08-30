// 1. Array of student marks
let marks = [78, 92, 85, 63, 55];

// 2. Calculate total using a loop
let total = 0;
for (let i = 0; i < marks.length; i++) {
  total += marks[i]; // add each mark to total
}

// 3. Calculate average
let average = total / marks.length;

// 4. Determine grade
let grade;
if (average >= 90) {
  grade = "A";
} else if (average >= 80) {
  grade = "B";
} else if (average >= 70) {
  grade = "C";
} else if (average >= 60) {
  grade = "D";
} else {
  grade = "F";
}

// 5. Output the results
console.log("Marks:", marks);
console.log("Average:", average);
console.log("Grade:", grade);
alert("Average: " + average + "\nGrade: " + grade);