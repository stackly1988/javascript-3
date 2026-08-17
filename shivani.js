Level 1 Variables & Operators:

1. Salary Calculator:

let salary = 30000;
let bonus = 5000;
let tax = 2000;

let finalSalary = salary + bonus - tax;

console.log("Final Salary:", finalSalary); 


2. Predict the Output:

let a = 10;
let b = a++;
let c = ++a;
console.log(a);
console.log(b);
console.log(c);

3. Logical Operators:

10 > 5      
20 < 10     
true && false  

5 === "5"   

false || false  


 Level 2  Conditions:

 4.ATM Withdrawal:

 let balance = 10000;
let withdrawal = 2500;

if (withdrawal <= 0) {
    console.log("Error: Withdrawal amount must be greater than 0");
} else if (withdrawal > balance) {
    console.log("Error: Insufficient balance");
} else if (withdrawal % 100 !== 0) {
    console.log("Error: Withdrawal amount must be a multiple of 100");
} else {
    balance = balance - withdrawal;
    console.log("Withdrawal successful!");
    console.log("Remaining balance: " + balance);
}


5.Student Grade:

let mark = 78;
if (mark >= 90 && mark <= 100) {
    console.log("A");
} else if (mark >= 80) {
    console.log("B");
} else if (mark >= 70) {
    console.log("C");
} else if (mark >= 60) {
    console.log("D");
} else {
    console.log("Fail");
}


 6.Nested Login:

let username = "admin";
let password = "1234";
let otp = 5555;

if (username === "admin") {
    if (password === "1234") {
        if (otp === 5555) {
            console.log("Login successful");
        } else {
            console.log("Invalid OTP");
        }
    } else {
        console.log("Invalid Password");
    }
} else {
    console.log("Invalid Username");
}


 Level 3  Loops:

7. Number Pattern:


for (let i = 1; i <= 10; i++) {
    console.log(i);
}

8. Multiplication Table:

let num = 7;

for (let i = 1; i <= 10; i++) {
    console.log(`${num} x ${i} = ${num * i}`);
}


9.Reverse Countdown:

let count = 10;

while (count >= 0) {
    console.log(count);
    count--;
}

10. OTP System:

let correctOTP = 1234;
let attempts = 0;

while (attempts < 3) {
    let userOTP = Number(prompt("1234;:"));

    if (userOTP === correctOTP) {
        console.log("OTP verified");
        break;
    } else {
        attempts++;
        console.log("Wrong OTP");
    }
}

if (attempts === 3) {
    console.log("Account blocked");
}


 Level 4 Arrays & Objects:

11. Array Search:

let fruits = ["apple", "banana", "orange", "grapes", "mango"];

for (let i = 0; i < fruits.length; i++) {
  console.log(fruits[i]);
}

console.log("First fruit: " + fruits[0]);

console.log("Last fruit: " + fruits[fruits.length - 1]);
let fruits = ["apple", "banana", "orange", "grapes", "mango"];

for (let fruit of fruits) {

  console.log(fruit);
}

console.log("First fruit: " + fruits[0]);
console.log("Last fruit: " + fruits.at(-1)); 


12. Object Details

let employee = {
    name: "Arun",
    empId: "STK-101",
    role: "Developer",
    salary: 45000
};

for (let key in employee) {
    console.log(key + ": " + employee[key]);
}


  Level 5  Functions:

13. Calculator Function:

function calculator(a, b, operator) {
    switch (operator) {
        case "+":
            return a + b;

        case "-":
            return a - b;

        case "*":
            return a * b;

        case "/":
            return a / b;

        case "%":
            return a % b;

        default:
            return "Invalid operator";
    }
}


console.log(calculator(20, 5, "+")); 
console.log(calculator(20, 5, "-")); 
console.log(calculator(20, 5, "*")); 
console.log(calculator(20, 5, "/")); 
console.log(calculator(20, 5, "%")); 

14. Employee Salary:

function salaryDetails(salary, bonus) {
    return salary + bonus;
}

console.log(salaryDetails(40000, 5000));


15. Function With Default Parameter:

function employee(name, role = "Trainee") {

    console.log("Name:", name);
    console.log("Role:", role);
}
employee("Arun");
employee("Kamal", "Developer");

Level 6 Advanced Functions:

16. Callback Task:

function calculate(a, b, callback) {
    return callback(a, b);
}

// Callback functions
function add(a, b) {
    return a + b;
}

function sub(a, b) {
    return a - b;
}

function mul(a, b) {
    return a * b;
}


console.log(calculate(10, 5, add)); 
console.log(calculate(10, 5, sub)); 
console.log(calculate(10, 5, mul)); 

17. Generator Task:

function* rewardsGenerator() {
    yield "₹100 Cashback";
    yield "10% Discount";
    yield "₹500 Cashback";
    yield "20% Discount";
    yield "Better Luck Next Time";
}

const rewards = rewardsGenerator();

console.log(rewards.next().value); 
console.log(rewards.next().value); 
console.log(rewards.next().value); 
console.log(rewards.next().value); 
console.log(rewards.next().value); 

Level 7 Spread: Rest: Destructuring

18. Spread Operator:

let frontend = ["HTML", "CSS", "JavaScript"];
let backend = ["Node", "Express", "MongoDB"];

let fullStack = [...frontend, ...backend];

console.log(fullStack);


19. Array Destructuring:

let student = ["Arun", "ECE", 8.5, "Developer"];

let [name, department, cgpa, role] = student;

console.log(name);       
console.log(department); 
console.log(cgpa);       
console.log(role);


20. Nested Object Destructuring:

let company = {
    name: "Stackly",
    employee: {
        name: "Arun",
        role: "Developer",
        salary: 50000
    }
};

const {
    employee: {
        name: employeeName,
        role,
        salary
    }
} = company;

console.log(employeeName); 
console.log(role);         
console.log(salary);       



MINI PROJECTS

BUILD A STUDENT MANAGEMENT CONCOLE PROGRAM USING ONLY THE CONCEPT IN YOUR NOTES.

CREATE:

let students = [
    {
        name: "Arun",
        department: "ECE",
        mark: 85
    },
    {
        name: "Kamal",
        department: "CSE",
        mark: 72
    },
    {
        name: "Livin",
        department: "ECE",
        mark: 92
    }
];


function printAllStudents() {
    console.log("All Students:");
    for (const student of students) {
        const { name, department, mark } = student; // Object Destructuring
        console.log(`Name: ${name}, Dept: ${department}, Mark: ${mark}`);
    }
}


function printECEStudents() {
    console.log("\nECE Students:");
    for (const student of students) {
        const { name, department, mark } = student;
        if (department === "ECE") {
            console.log(`Name: ${name}, Mark: ${mark}`);
        }
    }
}


function studentsAbove80() {
    console.log("\nStudents Scored Above 80:");
    for (const student of students) {
        const { name, mark } = student;
        if (mark > 80) {
            console.log(`${name} - ${mark}`);
        }
    }
}


function totalMarks() {
    let total = 0;

    for (const student of students) {
        total += student.mark;
    }

    console.log("\nTotal Marks:", total);
    return total;
}


function averageMarks() {
    let total = totalMarks();
    let average = total / students.length;

    console.log("Average Marks:", average.toFixed(2));
}


function highestMark() {
    let highest = students[0].mark;

    for (const student of students) {
        if (student.mark > highest) {
            highest = student.mark;
        }
    }

    console.log("Highest Mark:", highest);
}


function lowestMark() {
    let lowest = students[0].mark;

    for (const student of students) {
        if (student.mark < lowest) {
            lowest = student.mark;
        }
    }

    console.log("Lowest Mark:", lowest);
}


printAllStudents();
printECEStudents();
studentsAbove80();
averageMarks();
highestMark();
lowestMark();

















