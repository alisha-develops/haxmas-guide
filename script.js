const glass = document.querySelector(".magnifying-glass");
const candies = document.querySelectorAll(".object");
const buttons = document.querySelectorAll(".close");

let x = 0;
let y = 0;
let popupOpen = false;

document.onkeydown = function (event) {
    if (popupOpen) return;
    if (!event.key.includes("Arrow")) return;

    if (event.key === "ArrowUp") y -= 10;
    if (event.key === "ArrowDown") y += 10;
    if (event.key === "ArrowLeft") x -= 10;
    if (event.key === "ArrowRight") x += 10;

    glass.style.left = x - 10 + "px";
    glass.style.top = y - 10 + "px";

    for (const candy of candies) {
        if (x === candy.offsetLeft && y === candy.offsetTop) {
            candy.classList.add("big");
            setTimeout(function () {
                candy.firstElementChild.hidden = false;
            }, 800);
            popupOpen = true;
        } else {
            candy.classList.remove("big");
        }
    }
};

for (const button of buttons) {
    button.onclick = function () {
        button.closest(".popup").hidden = true;
        popupOpen = false;
    };
}