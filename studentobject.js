// 1. Create a student object
let student = {
  name: "Akshay",
  age: 21,
  marks: [78, 92, 85, 63, 55],

  // 2. Method to calculate average marks
  getAverageMarks: function() {
    let total = 0;
    for (let i = 0; i < this.marks.length; i++) {
      total += this.marks[i]; // add each mark
    }
    return total / this.marks.length; // return average
  }
};

// 3. Output
console.log("Student Name:", student.name);
console.log("Age:", student.age);
console.log("Marks:", student.marks);
console.log("Average Marks:", student.getAverageMarks());

alert(
  "Student: " + student.name + 
  "\nAge: " + student.age + 
  "\nAverage Marks: " + student.getAverageMarks()
);