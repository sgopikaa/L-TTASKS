// Task 8: Student Record System

let students = [
    { name: "Rahul", marks: 85 },
    { name: "Anu", marks: 90 },
    { name: "Meera", marks: 78 }
];

// Add a new student
students.push({ name: "Arjun", marks: 95 });

// Find student with highest marks
let highest = students[0];

for (let student of students) {
    if (student.marks > highest.marks) {
        highest = student;
    }
}

console.log("Highest Scorer:", highest.name);
console.log("Marks:", highest.marks);