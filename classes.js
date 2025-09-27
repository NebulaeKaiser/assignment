// Define a class
class Student {
  // constructor is called when a new object is created
  constructor(name, age, department) {
    this.name = name;
    this.age = age;
    this.department = department;
  }

  // method inside the class
  introduce() {
    return `Hi, I'm ${this.name}, ${this.age} years old, studying ${this.department}.`;
  }

  // static method (can be called without creating an object)
  static schoolInfo() {
    return "This is a JavaScript ES6 class example for students.";
  }
}

// Creating objects from the class
const student1 = new Student("Dare", 21, "Software Engineering");
const student2 = new Student("Mary", 20, "Computer Science");

// Using methods
console.log(student1.introduce());
console.log(student2.introduce());

// Using static method
console.log(Student.schoolInfo());
