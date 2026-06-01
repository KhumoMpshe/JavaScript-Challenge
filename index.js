// =====================================
// Question 1: Control Flow & Conditional Logic
// =====================================
let score = 85;

// Determine grade using if/else logic
let grade;
if (score >= 90 && score <= 100) {
    grade = "A";
} else if (score >= 80 && score <= 89) {
    grade = "B";
} else if (score >= 70 && score <= 79) {
    grade = "C";
} else if (score >= 60 && score <= 69) {
    grade = "D";
} else {
    grade = "F";
}

console.log("Grade:", grade);

// Check pass/fail using ternary operator
let result = score >= 60 ? "Passed" : "Failed";
console.log("Result:", result);


// =====================================
// Question 2: Type Conversion, Truthy & Falsy Values
// =====================================

// Convert string to number
let stringNumber = "25";
let convertedNumber = Number(stringNumber);

console.log("Original String:", stringNumber);
console.log("Converted Number:", convertedNumber);

// Values to test
let values = [0, "", "hello", null, undefined, NaN];

for (let value of values) {
    if (value) {
        console.log(`${value} is Truthy`);
    } else {
        console.log(`${value} is Falsy`);
    }
}


// =====================================
// Question 3: Functions & Logical Operators
// =====================================

function greetingBot(name, isMorning) {
    return isMorning
        ? `Good morning, ${name}!`
        : `Hello, ${name}!`;
}

// Test the function
console.log(greetingBot("Khumo", true));
console.log(greetingBot("Kristen", false));
console.log(greetingBot("Khai", true));


// =====================================
// Question 4: Objects & Methods
// =====================================

const post = {
    username: "Khumo_Mpshe",
    caption: "Enjoying JavaScript coding!",
    likes: 100,
    comments: ["Great post!", "Keep it up!", "Awesome!"],

    addLike: function () {
        this.likes++;
    }
};

// Increase likes
post.addLike();

console.log("Updated Likes:", post.likes);

// Object destructuring
const { username, caption } = post;

console.log("Username:", username);
console.log("Caption:", caption);


// =====================================
// Question 5: Loops, Spread Operator & Pattern Printing
// =====================================

// Merge arrays using spread operator
const array1 = [1, 2, 3, 4, 5];
const array2 = [6, 7, 8, 9, 10];

const combinedArray = [...array1, ...array2];

console.log("Combined Array:", combinedArray);

//-------------------------------------------------------------------------

// Pattern Printing using for loop
console.log("\nPattern:");

let rows = 5;

for (let i = 1; i <= rows; i++) {
    let spaces = " ".repeat((rows - i) * 2);
    let stars = "";

    for (let j = 1; j <= i; j++) {
        stars += "*   ";
    }

    console.log(spaces + stars);
}

//-------------------------------------------------------------------------------------------

// While loop: Print numbers from 10 down to 1
console.log("\nCountdown:");

let count = 10;

while (count >= 1) {
    console.log(count);
    count--;
}