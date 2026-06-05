// Start coding here
const add = (a,b) => a + b;
const subtract = (a,b) => a - b;
const multiply = (a,b) => a * b;
const divide = (a, b) => a / b;

const calculator = {
    add: add,
    subtract: subtract,
    multiply: multiply,
    divide: divide
};

const addResult = calculator.add(10,20);
const divideResult = calculator.divide(3000,10); 


console.log(addResult);
console.log(divideResult);

