function buttonResult() {
    alert("Hii...");
}
let btn = document.getElementById("demo");
btn.addEventListener("click", buttonResult);

const helloButton=() => {
    alert("Hellooo...");
    
};
let btn2 = document.getElementById("simple");
btn2.addEventListener("click", helloButton);

//mouse over mouse out logic
let mouseOver = document.getElementById("sample");

const mouseOverLogic = () => {
    mouseOver.style.color = "blue";
}

let mouseOut = document.getElementById("sample");
const mouseOutLogic = () => {
    mouseOut.style.color = "black";
}

mouseOver.addEventListener("mouseover", mouseOverLogic);
mouseOut.addEventListener("mouseout", mouseOutLogic);
