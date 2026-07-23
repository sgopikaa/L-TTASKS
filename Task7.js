// Task 7: Student Record System — Skip or Stop Early

let students = [
    { name: "Rahul", marks: 85 },
    { name: "Anu", marks: 40 },
    { name: "Arun", marks: 75 },
    { name: "Meera", marks: 90 }
];

for (let student of students) {
    if (student.marks < 50) {
        continue;
    }

    console.log("Name:", student.name, "Marks:", student.marks);
}

// Expected Output:
// Name: Rahul Marks: 85
// Name: Arun Marks: 75
// Name: Meera Marks: 90