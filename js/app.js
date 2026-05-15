import { createBoardRenderer } from "./board.js";
import { createGame } from "./game.js";
import { formatSeconds } from "./utils.js";

const elements = {
  boardElement: document.getElementById("board"),
  turnCountElement: document.getElementById("turn-count"),
  matchCountElement: document.getElementById("match-count"),
  timeCountElement: document.getElementById("time-count"),
  stateLabelElement: document.getElementById("state-label"),
  messageElement: document.getElementById("message"),
  shuffleButton: document.getElementById("shuffle-button"),
  resetButton: document.getElementById("reset-button"),
};

const { renderBoard } = createBoardRenderer(elements);

function setMessage(text) {
  elements.messageElement.textContent = text;
}

function updateTime(seconds) {
  elements.timeCountElement.textContent = formatSeconds(seconds);
}

const game = createGame({
  renderBoard,
  setMessage,
  updateTime,
});

elements.boardElement.addEventListener("click", function (event) {
  const cardButton = event.target.closest(".card");
  const index = Number(cardButton.dataset.index);

  if (!Number.isInteger(index)) {
    return;
  }

  game.flipCard(index);
});

elements.shuffleButton.addEventListener("click", function () {
  game.startGame();
});

elements.resetButton.addEventListener("click", function () {
  game.resetGame();
});

game.startGame();
