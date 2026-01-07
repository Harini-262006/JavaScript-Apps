//objects in js
const movieInfo = {
    movieName : "Akanda 2" ,
    heroName: "BalaKrishna",
    directorName : "Boyapati"
}
//how to get
console.log(movieInfo.movieName)
console.log(movieInfo["heroName"])
for (let key in movieInfo) {
    console.log(movieInfo[key]);
}

//ES6+ new features
//object.keys
Object.keys(movieInfo).forEach((keyy) => {
    console.log(keyy);
})

//to get only values
//object.values
Object.values(movieInfo).forEach((val) => {
    console.log(val);
})

//to get key and values
//object.entries

Object.entries(movieInfo).forEach((item) => {
  console.log(item[0]+" "+item[1]);
})


//for of 
for (let [info, infovalue] of Object.entries(movieInfo)) {
    console.log(info + " " + infovalue);
}

//nested object
const myObj = {
  name: "John",
  age: 30,
  cars: [
    { name: "Ford", models: ["Fiesta", "Focus", "Mustang"] },
    { name: "BMW", models: ["320", "X3", "X5"] },
    { name: "Fiat", models: ["500", "Panda"] },
  ],
};
console.log(myObj.cars[0].models);

//cart object
const placedOrder = {
  products: [
    { pid: 1001, pname: "AC", price: 30000 },
    { pid: 1002, pname: "drone", price: 80000 },
    ],
    shippingAddress: {
        area: "vadlamudi",
        street: "vignan college",
        pincode:522213
    },
    userInfo: {
        uid: 2345,
        uname :"Harini"
    }

};
console.log(placedOrder.userInfo.uname);

