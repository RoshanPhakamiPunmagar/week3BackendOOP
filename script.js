// Part 1: OOP Challenges Person Class Write a JavaScript
// program to create a class called Person with properties for name,
// age, and country. Include a method to display the person's details.
// Create two instances of the Person class and display their details.
class Person {
  //create constructor
  constructor(name, age, country) {
    this.name = name;
    this.age = age;
    this.country = country;
  }

  //method to display Person's details
  personDetails() {
    console.log(`Name: ${this.name} Age: ${this.age} Address: ${this.country}`);
  }
}
const person = new Person("Roshan", "23", "Nepal");
person.personDetails();

// Rectangle Class
// Write a JavaScript program to create a class called Rectangle with properties for width and height. Include two methods to calculate rectangle area and perimeter.
//  Create an instance of the Rectangle class and calculate its area and perimeter.
class Rectangle {
  constructor(width, height) {
    this.width = width;
    this.height = height;
  }

  //calculate Area and perimeter
  calculateArea() {
    console.log(`Area: ${this.width * this.height} cm square`);
  }

  calculatePerimeter() {
    console.log(`Perimeter: ${2 * (this.width + this.height)} cm`);
  }
}

const rectangle = new Rectangle(2, 3);
rectangle.calculateArea();
rectangle.calculatePerimeter();

// Vehicle and Car Classes
// Write a JavaScript program that creates a class called Vehicle with properties for make,
//  model, and year. Include a method to display vehicle details. Create a subclass
//  called Car that inherits from the Vehicle class and includes an additional property for the number of doors.
//   Override the display method to include the number of doors.
class Vehicle {
  constructor(make, model, year) {
    this.make = make;
    this.model = model;
    this.year = year;
  }

  //Display vehicle details
  vehicleDetails() {
    console.log(`Vehicle Details are: ${this.make} ${this.model} ${this.year}`);
  }
}
//subclass Car
class Car extends Vehicle {
  constructor(make, model, year, doorNumber) {
    super(make, model, year);
    this.doorNumber = doorNumber;
  }
  //overriding display method
  vehicleDetails() {
    console.log(
      `Vehicle Details are: ${this.make} ${this.model} ${this.year} ${this.doorNumber}`
    );
  }
}

const car1 = new Vehicle("Amfg", "Rolls Royce", "2001");
car1.vehicleDetails();

const car2 = new Car("Amfg", "Rolls Royce", "2001", 7);
car2.vehicleDetails();

// Shape, Circle, and Triangle Classes
// Write a JavaScript program that creates a class called Shape with a method to
// calculate the area. Create two subclasses, Circle and Triangle, that inherit from the Shape class and override the area calculation method. Create an
// instance of the Circle class and calculate its area. Similarly, do the same for the Triangle class.
class Shape {
  calculateArea() {}
}

//subclass Circle
class Circle extends Shape {
  constructor(radius) {
    super();
    this.radius = radius;
  }

  calculateArea() {
    console.log("Area of circle is: ", Math.PI * (this.radius * this.radius));
  }
}

class Triangle extends Shape {
  constructor(base, height) {
    super();
    this.base = base;
    this.height = height;
  }
  calculateArea() {
    console.log(`Area of Triangle is:`, 0.5 * this.base * this.height);
  }
}

const cir = new Circle(2, 7);
cir.calculateArea();
const tri = new Triangle(2, 3);
tri.calculateArea();

// BankAccount Class
// Write a JavaScript program that creates a class called BankAccount with properties for account number,
// account holder name, and balance. Include methods to deposit, withdraw, and transfer money between accounts. Create
//  multiple instances of the BankAccount class and perform operations
//  such as depositing, withdrawing, and transferring money.

class BankAccount {
  constructor(accNum, accHolderName, balance) {
    this.accNum = accNum;
    this.accHolderName = accHolderName;
    this.balance = balance;
  }
  depositMoney(amount) {
    this.balance += amount;
  }
  withdrawMoney(amount) {
    if (amount > this.balance) {
      console.log("Error amount must be less than balance");
      return false;
    } else {
      this.balance -= amount;
      return true;
    }
  }
  transferMoney(account, amount) {
    if (this.withdrawMoney(amount)) {
      account.depositMoney(amount);
    }
  }
}

//create instances
const person1 = new BankAccount(1515, "Roshan", 2000);
const person2 = new BankAccount(1553, "Ashon", 500);
person1.depositMoney(200);
console.log(person1.balance);

//withdraw money

person1.withdrawMoney(1000000);
console.log(person1.balance);

//transfer money
// person2.depositMoney(1000);
person1.transferMoney(person2, 500);

console.log(`Money transferred:`, person1.balance);
console.log(`Money transferred: p2`, person2.balance);

// University Class
// Write a JavaScript program that creates a class called University with properties for university name and departments. Include methods
//  to add a department, remove a department, and display all departments.
//  Create an instance of the University class and add and remove departments.

class University {
  constructor(uniName) {
    this.uniName = uniName;
    this.departments = [];
  }
  //add department
  addDepartment(departName) {
    this.departments.push(departName);
  }

  //remove
  removeDepartment(departName) {
    this.departments = this.departments.filter((item) => item != departName);
    // this.departments.pop(departName);
  }

  //display all departments
  displayElements() {
    console.log(this.departments);
  }
}
//create instances
const uni1 = new University("CQU university");
uni1.addDepartment("Science");
console.log(100, uni1.departments);

uni1.addDepartment("Biology");
console.log(101, uni1.departments);

//remove
uni1.removeDepartment("Science");
console.log(102, uni1.departments);

//display all departments
uni1.displayElements();

// recursion to create fibonacci series

// Recursive function to calculate factorial
function factorial(n) {
  if (n <= 1) return 1; // Base case
  return n * factorial(n - 1); // Recursive case
}

console.log(factorial(5));

// Outputs: 0 1 2 3 5 8

function fibonacci(n) {
  if (n === 0) return 0;
  if (n === 1) return 1;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

for (let i = 0; i < 10; i++) {
  console.log(fibonacci(i));
}

// Product and PersonalCareProduct Classes
// Write a JavaScript program that creates a class called Product with properties
// for product ID, name, and price. Include a method to calculate the total price by
// multiplying the price by the quantity. Create a subclass called PersonalCareProduct that inherits from
//  the Product class and adds an additional property for the warranty period. Override the total price calculation
//   method to include the warranty period. Create an instance of the

class Product {
  constructor(pId, name, price) {
    this.pId = pId;
    this.name = name;
    this.price = price;
  }

  totalPrice(quantity) {
    return quantity * this.price;
  }
}

class PersonalCareProduct extends Product {
  constructor(pId, name, price, warrantyPeriod) {
    super(pId, name, price);
    this.warrantyPeriod = warrantyPeriod;
  }
  totalPrice(quantity) {
    const basePrice = super.totalPrice(quantity);
    const warrantyCost = basePrice * (0.1 * this.warrantyPeriod);

    return basePrice + warrantyCost;
  }
}

//create instances
const shampoo = new Product(100, "Shampoo", 5);
console.log(shampoo.totalPrice(3));

const hairTrimmer = new PersonalCareProduct(102, "hairTrimmer", 52, 3);
console.log(hairTrimmer.totalPrice(3));

// Animal and Dog Classes
// Write a JavaScript program that creates a class called Animal with
// properties for species and sound. Include a method to make the animal's sound.
//  Create a subclass called Dog that inherits from the Animal class and adds an additional
//  property for color. Override the make sound method to include the dog's color. Create an instance of the Dog class and make it make its sound.

class Animal {
  constructor(species, sound) {
    this.species = species;
    this.sound = sound;
  }
  animalSound() {
    return `${this.species} makes a sound, ${this.sound}`;
  }
}

class Dog extends Animal {
  constructor(species, sound, color) {
    super(species, sound);
    this.color = color;
  }

  animalSound() {
    return `species ${this.species} makes a sound, ${this.sound} This color: ${this.color} `;
  }
}
// create instances
const animal1 = new Animal("Dog", "whow whow!");
console.log(animal1.animalSound());

const animal2 = new Dog("Cat", "meow!", "Brown");
console.log(animal2.animalSound());
