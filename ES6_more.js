//multi line strings(`) 
let desc = `Top college in AP
more recruitments 
many activities`;
console.log(desc);

//string interpolation
let firstName = "Harini";
let lastName = "Kamineni";
console.log(`${firstName} ${lastName}`);

//array destructing
let pnames = ["realme", "LG", "vivo"];
let [brand1, brand2, brand3] = pnames;
console.log(brand1);
console.log(brand2);
console.log(brand3);

//object destructing
let movieInfo = {
    movieName : "Bahubali",
    director : "Rajamouli",
    producer : "shobu"
}
let { movieName, director, producer } = movieInfo;
console.log(movieName);
console.log(director);
console.log(producer);

