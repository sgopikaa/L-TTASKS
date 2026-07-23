// Task 9: Student Record System — Remove & Sort

let students = [
    { name: "Rahul", marks: 85 },
    { name: "Anu", marks: 90 },
    { name: "Arun", marks: 75 },
    { name: "Meera", marks: 88 }
];

// Remove the last student
students.pop();

// Sort students by marks in ascending order
students.sort((a, b) => a.marks - b.marks);

console.log(students);

// Expected Output:
// [
//   { name: "Arun", marks: 75 },
//   { name: "Rahul", marks: 85 },
//   { name: "Anu", marks: 90 }
// ]