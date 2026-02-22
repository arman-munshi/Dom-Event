console.log("external file torrrrrrrr");

console.log("how are you");

// option 2 to handle event

function makeYellow() {
  document.body.style.backgroundColor = "yellow";
}
function makeRed() {
  document.body.style.backgroundColor = "red";
}

// option 3: get element by id and then set on click
const btnMakeBlue = document.getElementById("btn-make-blue");
// console.log(btnMakeBlue);
btnMakeBlue.onclick = function makeBlue() {
  document.body.style.backgroundColor = "blue";
};

// option 3 : different version

const btnMakePurple = document.getElementById("btn-make-purple");
console.log(btnMakePurple);
btnMakePurple.onclick = makePurple;

function makePurple() {
  document.body.style.backgroundColor = "purple";
}

// option 4 addEventListener

// document.getElementById().addEventListener("event type",
// function(){

// })
document
  .getElementById("btn-make-green")
  .addEventListener("click", function makeGreen() {
    document.body.style.backgroundColor = "green";
  });

document
  .getElementById("btn-make-gold")
  .addEventListener("dblclick", function () {
    document.body.style.backgroundColor = "goldenrod";
  });
