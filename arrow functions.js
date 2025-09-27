// Traditional function
function greet(name) {
  return "Hello, " + name;
}

// Arrow function version
const greetArrow = (name) => {
  return `Hello, ${name}`;
};

console.log(greet("Dare"));       // Hello, Dare
console.log(greetArrow("Mary"));  // Hello, Mary

//when the body has only one line
const square = (n) => n * n;

console.log(square(5)); // 25
console.log(square(9)); // 81

//arrow without parameters
const sayHi = () => console.log("Hi there!");

sayHi(); // Hi there!

// Arrow function with multiple parameters
const add = (a, b) => a + b;

console.log(add(10, 15)); // 25
console.log(add(7, 8));   // 15