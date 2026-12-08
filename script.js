const objects = document.querySelectorAll(".object");

objects.forEach(function (object) {
    object.addEventListener("click", function () {
        const inside = object.firstElementChild;
        inside.hidden = !inside.hidden;
    });
});

const glass = document.querySelector(".magnifying-glass");

let x = 0;
let y = 0;
const step = 10; 

document.addEventListener("keydown", function (event) {
    if (event.key === "ArrowUp") {
        y = y - step;
    } else if (event.key === "ArrowDown") {
        y = y + step;
    } else if (event.key === "ArrowLeft") {
        x = x - step;
    } else if (event.key === "ArrowRight") {
        x = x + step;
    } else {
        return;
    }

    event.preventDefault();
    glass.style.left = x + "px";
    glass.style.top = y + "px";
});