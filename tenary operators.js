//It’s a shorthand way of writing an if...else statement. the syntax is: condition ? expressionIfTrue : expressionIfFalse;
//example 1
const age = 18;

const status = age >= 18 ? "Adult" : "Minor";
console.log(status); // Adult

//with functions
const number = 7;

const isEven = (number % 2 === 0) ? "Even" : "Odd";
console.log(isEven); // Odd

//nested ternary operators  
const score = 75;

const grade = score >= 70 
  ? "A" 
  : score >= 50 
    ? "B" 
    : "C";

console.log(grade); // A

//nside Template Literals
const loggedIn = true;
const username = "Dare";

console.log(`Welcome, ${loggedIn ? username : "Guest"}`);

