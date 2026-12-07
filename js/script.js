let input = document.querySelector("#input");
let btn = document.querySelector("#btn");
let table = document.querySelector("#table");
let dark = document.querySelector("#dark");
let light = document.querySelector("#light");
let body = document.querySelector("body");
let remove = document.querySelector("#remove");
let head = document.querySelector("h1");
btn.addEventListener("click", () => {
  if (input.value === "") {
    alert("please write a number");
  } else {
    table.innerHTML = "";
    for (let index = 1; index < 11; index++) {
      table.innerHTML += ` ${input.value} x ${index} = ${input.value * index}<br> `;
    }
    input.value = "";
  }
});

dark.addEventListener("click", () => {
  body.style.backgroundColor = "black";
});

light.addEventListener("click", () => {
  body.style.backgroundColor = "white";
});

let some = true;
remove.addEventListener("click", () => {
 if(some === true){
    head.style.display = "none"
    some = false;
    remove.innerHTML = "Add"
 }else{
        head.style.display = "block"
    some = true;
    remove.innerHTML = "Remove"

 }
});
