//using (var)
var name = "Dare";
var age = 21;

console.log("Name:", name);
console.log("Age:", age);

// var can be re-declared
var name = "Mary";
console.log("Updated Name:", name);
console.log("--------------");  

//using (let)
let city = "Lagos";
console.log("City:", city);

// let can be updated
city = "Abuja";
console.log("Updated City:", city);

//using (const)
const country = "Nigeria";
console.log("Country:", country);

// const cannot be updated or re-declared
// But objects and arrays declared with const can be modified
const student = { name: "Dare", age: 21 };
student.age = 22; // allowed
console.log(student);

const numbers = [1, 2, 3];
numbers.push(4); // allowed
console.log(numbers);
