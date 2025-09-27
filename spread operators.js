//copying arrays
const numbers = [1, 2, 3];
const copiedNumbers = [...numbers];

console.log(copiedNumbers); // [1, 2, 3]

//merging arrays
const evens = [2, 4, 6];
const odds = [1, 3, 5];
const allNumbers = [...evens, ...odds];

console.log(allNumbers); // [2, 4, 6, 1, 3, 5]

//copying and updating objects
const student = { name: "Dare", age: 21 };
const updatedStudent = { ...student, age: 22, department: "Software Engineering" };

console.log(updatedStudent);
// { name: 'Dare', age: 22, department: 'Software Engineering' }

//function arguments
const numbers2 = [10, 20, 30];

function sum(a, b, c) {
  return a + b + c;
}

console.log(sum(...numbers2)); // 60

//creating new array (without mutation)
const fruits = ["apple", "banana"];
const newFruits = [...fruits, "mango"];

console.log(newFruits); // ["apple", "banana", "mango"]
