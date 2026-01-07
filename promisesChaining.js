//promises chaining
const bookTicket = () => {
    return new Promise((resolve, reject) => {
        resolve("ticket booked");
    });
};

const getPopcorn = (msg) => {
    return new Promise((resolve, reject) => {
        resolve(msg+"Popcorn Obtained");
    });

};

const getCoke = (msg) => {
  return new Promise((resolve, reject) => {
    resolve(msg+"Coke obtained");
  });
};

//to Execute
bookTicket().then((result) => {
    return getPopcorn(result);
}).then((result) => {
    return getCoke(result);
}).then((result) => {
    console.log ("Wanna go to Movie??"+result);
}).catch((error) => {
    console.log(error);
});