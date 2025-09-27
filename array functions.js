//foreach()
const numbers = [1, 2, 3, 4, 5];

numbers.forEach(num => {
  console.log("Number:", num);
});

//map()
const doubled = numbers.map(num => num * 2);
console.log(doubled); // [2, 4, 6, 8, 10]

//filter()
const evenNumbers = numbers.filter(num => num % 2 === 0);
console.log(evenNumbers); // [2, 4]

//find()
const firstEven = numbers.find(num => num % 2 === 0);
console.log(firstEven); // 2

//some()
const hasGreaterThanFour = numbers.some(num => num > 4);
console.log(hasGreaterThanFour); // true

//every()
const allPositive = numbers.every(num => num > 0);
console.log(allPositive); // true

//reduce()
const sum = numbers.reduce((total, num) => total + num, 0);
console.log(sum); // 15

//includes()
console.log(numbers.includes(3)); // true
console.log(numbers.includes(10)); // false

//sort()
const fruits = ["banana", "apple", "mango", "orange"];
console.log(fruits.sort()); // [ 'apple', 'banana', 'mango', 'orange' ]

const nums = [10, 5, 100, 20];
console.log(nums.sort((a, b) => a - b)); // [5, 10, 20, 100]
