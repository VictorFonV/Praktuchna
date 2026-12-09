const search = document.getElementById("search");
const gameList = document.getElementById("gameList");
const status = document.getElementById("status");
const playButton = document.getElementById("play");
const playedImage = document.querySelector(".played img");
const lastRun = document.querySelector(".played .note");
const noGames = document.createElement("p");

let selectedGame = "Elden Ring";
let isRunning = false;

noGames.className = "note";
noGames.textContent = "Ігор не знайдено";
noGames.hidden = true;
gameList.append(noGames);

function selectGame(button) {
  selectedGame = button.textContent.trim();
  isRunning = false;
  playButton.textContent = "ГРАТИ";
  playButton.style.background = "#67b444";
  status.textContent = `Вибрано: ${selectedGame}`;
  playedImage.src = button.dataset.banner || playedImage.src;
  playedImage.alt = selectedGame;

  gameList.querySelectorAll(".game-link").forEach((game) => {
    game.classList.toggle("selected", game === button);
  });
}

search.addEventListener("input", () => {
  const query = search.value.trim().toLowerCase();
  let visible = 0;

  gameList.querySelectorAll(".game-link").forEach((game) => {
    game.hidden = !game.textContent.trim().toLowerCase().includes(query);
    if (!game.hidden) visible++;
  });

  noGames.hidden = visible > 0;
});

gameList.addEventListener("click", (event) => {
  const button = event.target.closest(".game-link");
  if (!button) return;

  if (button.dataset.page) {
    window.location.href = button.dataset.page;
  } else {
    selectGame(button);
  }
});

document.querySelector("main").addEventListener("click", (event) => {
  const card = event.target.closest(".game");
  if (!card) return;

  if (card.dataset.page) {
    window.location.href = card.dataset.page;
    return;
  }

  const name = card.querySelector("span").textContent.trim();
  const button = Array.from(gameList.querySelectorAll(".game-link"))
    .find((game) => game.textContent.trim().toLowerCase() === name.toLowerCase());
  if (button) selectGame(button);
});

playButton.addEventListener("click", () => {
  isRunning = !isRunning;
  playButton.textContent = isRunning ? "ЗУПИНИТИ" : "ГРАТИ";
  playButton.style.background = isRunning ? "#2a75bb" : "#67b444";

  if (isRunning) lastRun.textContent = "Останній запуск: щойно";
  status.textContent = `${isRunning ? "Запущено" : "Вибрано"}: ${selectedGame}`;
});

selectGame(gameList.querySelector(".game-link"));
