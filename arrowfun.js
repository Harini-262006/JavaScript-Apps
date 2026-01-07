//rest parameter
const fun = (a,b,...c) => {
    console.log(a);
    console.log(b);
    console.log(c);

}
fun(10, 30, 40, 50, 25);

//default parameters
const addNums = (a=10, b) => {
    console.log("the sum is:" + (a + b));
}
addNums(56);