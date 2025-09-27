//array destructuring
const numbers = [10, 20, 30, 40];

// Extract values
const [first, second] = numbers;
console.log(first);  // 10
console.log(second); // 20

// Skip elements
const [,, third] = numbers;
console.log(third); // 30

// With rest operator
const [x, ...rest] = numbers;
console.log(x);     // 10
console.log(rest);  // [20, 30, 40]

//object destructuring
const student = {
  name: "Dare",
  age: 21,
  department: "Software Engineering"
};

// Extract values
const { name, age } = student;
console.log(name); // Dare
console.log(age);  // 21

// Rename variables
const { department: dept } = student;
console.log(dept); // Software Engineering

//nested destructuring
const user = {
  id: 1,
  profile: {
    username: "Mary",
    email: "mary@example.com"
  }
};

const { profile: { username, email } } = user;
console.log(username); // Mary
console.log(email);    // mary@example.com

//default values   
const colors = ["red"];

// If second value is missing, use default
const [primary, secondary = "blue"] = colors;
console.log(primary);   // red
console.log(secondary); // blue
