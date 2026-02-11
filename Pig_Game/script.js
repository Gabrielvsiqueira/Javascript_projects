"use strict";
const images = [
  { src: "img/dice-1.png", number: 1 },
  { src: "img/dice-2.png", number: 2 },
  { src: "img/dice-3.png", number: 3 },
  { src: "img/dice-4.png", number: 4 },
  { src: "img/dice-5.png", number: 5 },
  { src: "img/dice-6.png", number: 6 },
];
let dice = document.querySelector(".dice");

let score0 = document.getElementById("score--0");
let value1 = document.getElementById("current--1");

let value0 = document.getElementById("current--0");
let score1 = document.getElementById("score--1");

let btnRoll = document.querySelector(".btn--roll");
let btnSaveNumber = document.querySelector(".btn--hold");
let btnGenerateNewGame = document.querySelector(".btn--new");

let finalValue;

score0.textContent = 0;
score1.textContent = 0;
dice.classList.add("hidden");

btnRoll.addEventListener("click", generateRandomImage);
btnGenerateNewGame.addEventListener("click", resetGame);
btnSaveNumber.addEventListener("click", function () {
  score0.textContent = finalValue;
});

function generateRandomImage() {
  const randomIndex = Math.floor(Math.random() * images.length);
  const selectImage = images[randomIndex];

  dice.src = selectImage.src;
  finalValue = value0.textContent = selectImage.number;
  dice.classList.remove("hidden");
}

function resetGame() {
  //score0.textContent = 0;
  //score1.textContent = 0;
  //value0.textContent = 0;
  //value1.textContent = 0;
  //dice.classList.add("hidden");
  location.reload();
}
