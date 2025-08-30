
let student = {
  name: "Akshay",
  age: 21,
  marks: [78, 92, 85, 63, 55],

  getAverageMarks: function() {
    let total = 0;
    for (let i = 0; i < this.marks.length; i++) {
      total += this.marks[i]; 
    }
    return total / this.marks.length; 
  }
};
console.log("Student Name:", student.name);
console.log("Age:", student.age);
console.log("Marks:", student.marks);
console.log("Average Marks:", student.getAverageMarks());

alert(
  "Student: " + student.name + 
  "\nAge: " + student.age + 
  "\nAverage Marks: " + student.getAverageMarks()
);