//Exporting (in mathUtils.js)
// Named exports
export const add = (a, b) => a + b;
export const multiply = (a, b) => a * b;

// Default export (only one allowed per file)
export default function subtract(a, b) {
  return a - b;
}

//Importing (in app.js)
// Import named exports
import { add, multiply } from './mathUtils.js';

console.log(add(5, 3));      // 8
console.log(multiply(4, 2)); // 8

// Import default export
import subtract from './mathUtils.js';

console.log(subtract(10, 6)); // 4

// Import everything
import * as MathUtils from './mathUtils.js';

console.log(MathUtils.add(7, 3));       // 10
console.log(MathUtils.multiply(3, 3));  // 9

//in your index.html
<script type="module" src="app.js"></script>
