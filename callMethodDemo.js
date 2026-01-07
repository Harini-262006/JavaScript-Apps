//call method
const productInfo = {
   
    p_details: function (rating,price) {
        return this.pId + " " + this.pName + " " + rating + " " + price;
    }
}
const product = {
  pId: 1001,
  pName: "Realme"
};

console.log(productInfo.p_details.call(product,4,28000));
