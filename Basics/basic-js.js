let number = 20;   // let is used for variables that can be reassigned
number = 21;

const name1 = "John";
// name = "Doe";  This will cause an error because 'name' is a constant
console.log(number);
console.log(name1);


const sum = (a, b) => a + b;  // Arrow function no need for {} if it's a single expression and that expression is returned
console.log(sum(5, 3));  // Output: 8

//Objects
const person = {
    "age":20,
    "name":"Nisarg",
    company(){
        console.log("Neosoft");
    }
};

const {age, name} = person;  // Destructuring assignment to extract values from the person object
console.log(age);
  // Output: 20
const copiedPerson = {...person};  // Spread operator to copy the person object

person.company();

const toArray = (...args) => args;  // Rest operator to gather all arguments into an array
console.log(toArray(1, 2, 3, 4));  // Output: [1, 2, 3, 4]