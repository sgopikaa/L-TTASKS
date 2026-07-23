// Task 6: Student Record System — Iterate Over Records

let students = [
    { name: "Rahul", marks: 85 },
    { name: "Priya", marks: 90 },
    { name: "Arun", marks: 75 },
    { name: "Meera", marks: 88 }
];

for (let student of students) {
    console.log("Name:", student.name, "Marks:", student.marks);
}

// Expected Output:
// Name: Rahul Marks: 85
// Name: Priya Marks: 90
// Name: Arun Marks: 75
// Name: Meera Marks: 88