import { characters as chars } from "./characters.js";

let passwordElOne = document.getElementById("pw-1");
let passwordElTwo = document.getElementById("pw-2");
let size = 15;

function randomNumber() {
  return Math.floor(Math.random() * chars.length);
}

function generateRandomPassword(size) {
    passwordElOne.textContent = ""
    passwordElTwo.textContent = ""
    for (let i = 0; i < size; i++) {
    passwordElOne.textContent += chars[randomNumber()];
    passwordElTwo.textContent += chars[randomNumber()];
  }
}

document.getElementById("generate-pw").addEventListener("click", function () {
  generateRandomPassword(size);
});
