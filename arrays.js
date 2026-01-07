//arrays in js
const demoArray = ["harini", "hi", 34, 67];
console.log(demoArray); 

const pNames = ["realme", "samsung", "vivo", "onePlus"];         //literal syntax
let prices = new Array(20000, 60000, 40000, 50000)          //object syntax

//to get values
console.log(pNames[1]);

for(let i of pNames){
    console.log(i);
}


//for each method
let product = pNames.forEach((value) => {          
    console.log(value);
})

//to add push,unshift,splice
pNames.push("redmi");
pNames.unshift("poco");
pNames.splice(2, 0,"moto", "jio");

for (let i of pNames) {
  console.log(i);
}

//to remove pop,shift,splice
pNames.pop();
console.log(pNames);
pNames.shift();
console.log(pNames);
pNames.splice(3, 1);
console.log(pNames);
//delete pNames[1];
console.log(pNames);

//sort

console.log(prices.sort());

//reverse
console.log(prices.reverse());


//toUpdate

pNames[1] = "motopro";
console.log(pNames);


//concate

let pNames1 = ["LG", "Nokia"];
console.log(pNames.concat(pNames1));

//spread operator

let productNames = { ...pNames, ...pNames1 };
console.log(productNames);

//array advanced methods
let sum = prices.reduce((total, val) => {
return total + val;
})
console.log(sum);

//map
let offerPrice = prices.map((val) => {
    return val - 2000;
})
console.log(offerPrice);




