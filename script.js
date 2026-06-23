const greeting = document.getElementById("greeting");
const username = document.getElementById("username");
const greetBtn = document.getElementById("greetBtn");

greetBtn.addEventListener("click", () => {

    const name = username.value;

    greeting.textContent = `Hello, ${name}`;

});

const boxes = document.querySelectorAll(".box");

boxes.forEach((box) => {

    box.addEventListener("click", () => {

        const color = box.dataset.color;

        box.style.backgroundColor = color;

    });

});