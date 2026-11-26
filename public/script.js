console.log("JavaScript file connected!");

let btn = document.querySelector("button");
let text =document.querySelector("textarea")
console.log(btn);

btn.addEventListener("click", () => {
    alert("Submitted successfully!");
    console.log(text.value);
    text.value="";

});
btn.addEventListener("mouseover", () => {
    
    btn.style.backgroundColor="rgb(51, 164, 57)";

});
