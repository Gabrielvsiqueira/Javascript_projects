"use strict";

let goalNumber = Math.floor(Math.random() * 21);
let score = 20;
let highscore = 0;

const displayMessage = function (message) {
  document.querySelector(".message").textContent = message;
};

document.querySelector(".check").addEventListener("click", function () {
  const guess = Number(document.querySelector(".guess").value);
  if (!guess) {
    displayMessage("⛔ No Number!");
  } else if (guess === goalNumber) {
    displayMessage("🎉 Correct Number!");
    document.body.style.backgroundColor = "#60b347";
    document.querySelector(".number").textContent = goalNumber;
    if (score > highscore) {
      highscore = score;
      document.querySelector(".highscore").textContent = highscore;
    }
  } else if (guess !== goalNumber) {
    if (score > 1) {
      displayMessage(guess > goalNumber ? "🔼 Too High! " : "🔽 Too Low!");
      score--;
      document.querySelector(".score").textContent = score;
    } else {
      displayMessage("💥 You lost the game!");
      document.querySelector(".score").textContent = 0;
    }
  }
});

document.querySelector(".again").addEventListener("click", function () {
  score = 20;
  document.querySelector(".score").textContent = score;
  document.body.style.backgroundColor = "#222";
  goalNumber = Math.floor(Math.random() * 21);
  document.querySelector(".guess").value = "";
  document.querySelector(".number").textContent = " ?";
  displayMessage("Start guessing...");
});

/*document.querySelector(".again").addEventListener("click", function () {
  location.reload();
  console.log("Tela reiniciada");
}); // funciona, mas reseta tudo que está na tela, pontuação, numeros e tals.
*/
