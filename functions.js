//functions in js
function showMessage(){
    console.log("Welcome to JS Functions");
}
showMessage();

//with parameters
function sumNumbers(a, b) {
    console.log("Sum is:" + (a + b));
}
sumNumbers(10, 45);

//function with return value
function mulNum(c,d) {
    return c * d;
}
let mulValue = mulNum(14, 26);
console.log("result is:" + mulValue);

//new function syntax in ES6
//Arrow function
const arrowDemo = () => {
    console.log("Arrow function Demo");
}
arrowDemo();

//arrow function with parameters
const arrowFunSum = (a,b) => {
    console.log("sum is : " + (a + b));
}
arrowFunSum(2, 6);

// arrow function in simple way with simple statement
const arrowFunSum1 = (a, b) => a + b;
console.log(arrowFunSum1(2, 6));

//arrow function with return statement
const mulNum1 = (a, b) => a * b;
let product = mulNum1(5, 7);
console.log(product);