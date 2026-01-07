//request data gathering logic
let btn = document.getElementById("demo");
let clickResult = document.getElementById("simple");
let triggerRes = document.getElementById("sample");
//bussiness logic
let clickCount = 0;
let triggerCount = 0;
function deBounce(fn, delay) {
    let timer;
    return function () {
        clearTimeout(timer);
        timer = setTimeout(() => {
            fn();
        }, delay);
    }
    
}
const deBounceResult = deBounce(() => {
    triggerCount++;
    triggerRes.innerHTML = `Triggerd ${triggerCount}`;
}, 1000);
btn.addEventListener("click" , () => {
    clickCount++;
    clickResult.innerHTML = `user entered characters ${clickCount}`;
    deBounceResult();
})
//debounce method logic
