export function createBoardRenderer(elements) {
  const {
    boardElement,
    turnCountElement,
    matchCountElement,
    timeCountElement,
    stateLabelElement,
  } = elements;

  function renderBoard(state) {
    boardElement.innerHTML = "";
    turnCountElement.textContent = String(state.turns);
    matchCountElement.textContent = String(state.matches);
    timeCountElement.textContent = `${state.elapsedSeconds}s`;
    stateLabelElement.textContent = state.phase;

    const fragment = document.createDocumentFragment();

    state.cards.forEach((card, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "card";
      button.dataset.index = String(index);

      if (card.isMatched) {
        button.classList.add("matched");
        button.textContent = card.fruit;
        button.disabled = true;
      } else if (card.isRevealed) {
        button.classList.add("revealed");
        button.textContent = card.fruit;
      } else {
        button.classList.add("back");
        button.textContent = "";
      }

      button.setAttribute("aria-label", `Card ${index + 1}`);
      fragment.appendChild(button);
    });

    boardElement.appendChild(fragment);
  }

  return {
    renderBoard,
  };
}
