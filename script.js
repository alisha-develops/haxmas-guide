const glass = document.querySelector(".magnifying-glass");
const candies = document.querySelectorAll(".object");
const drawers = document.querySelectorAll(".drawer");
const desk = document.querySelector(".desk");

let x = 0;
let y = 0;

document.onkeydown = function (event) {
    if (!event.key.includes("Arrow")) return;

    if (event.key === "ArrowUp") y -= 10;
    if (event.key === "ArrowDown") y += 10;
    if (event.key === "ArrowLeft") x -= 10;
    if (event.key === "ArrowRight") x += 10;

    glass.style.left = x - 10 + "px";
    glass.style.top = y - 10 + "px";

    desk.className = "desk";
    for (const drawer of drawers) {
        drawer.hidden = true;
    }

    for (const candy of candies) {
        if (x === candy.offsetLeft && y === candy.offsetTop) {
            candy.classList.add("big");
            document.getElementById(candy.id + "-drawer").hidden = false;
            desk.classList.add("open-" + candy.id);
        } else {
            candy.classList.remove("big");
        }
    }
};