import { fruits, totalPairs, mismatchDelayMs, shuffleArray } from "./utils.js";

export function createGame(options) {
  const { renderBoard, setMessage, updateTime } = options;

  const state = {
    cards: [], // 현재 보드에 배치된 카드 목록
    flippedIndices: [], // 지금 뒤집혀서 비교 중인 카드 인덱스 목록
    turns: 0, // 사용자가 카드 2장을 고른 횟수
    matches: 0, // 맞춘 카드 쌍의 개수
    phase: "ready", // 게임 상태: ready, playing, resolving, cleared
    startedAt: 0, // 게임 시작 시각(ms)
    elapsedSeconds: 0, // 시작 후 지난 시간(초)
    timerId: null, // setInterval 타이머 ID
  };

  function createShuffledCards() {
    const doubledFruits = shuffleArray([...fruits, ...fruits]);

    return doubledFruits.map((fruit, index) => ({
      id: index,
      fruit,
      isRevealed: false,
      isMatched: false,
    }));
  }

  function setPhase(nextPhase) {
    state.phase = nextPhase;
  }

  function clearTimer() {
    if (state.timerId !== null) {
      window.clearInterval(state.timerId);
      state.timerId = null;
    }
  }

  function startTimer() {
    clearTimer();
    state.startedAt = Date.now();
    state.elapsedSeconds = 0;
    updateTime(state.elapsedSeconds);

    state.timerId = window.setInterval(function () {
      state.elapsedSeconds = Math.floor((Date.now() - state.startedAt) / 1000);
      updateTime(state.elapsedSeconds);
    }, 1000);
  }

  function resetTransientTurnState() {
    state.flippedIndices = [];
  }

  function isCleared() {
    return state.matches === totalPairs;
  }

  function syncView() {
    renderBoard(state);
  }

  function resolveMismatch(firstCard, secondCard) {
    window.setTimeout(function () {
      firstCard.isRevealed = false;
      secondCard.isRevealed = false;
      resetTransientTurnState();
      setPhase("playing");
      syncView();
      setMessage("Try again and remember the card positions.");
    }, mismatchDelayMs);
  }

  function flipCard(index) {
    if (state.phase === "resolving" || state.phase === "cleared") {
      return;
    }

    const card = state.cards[index];

    if (!card || card.isMatched || card.isRevealed) {
      return;
    }

    if (state.phase === "ready") {
      setPhase("playing");
      startTimer();
    }

    card.isRevealed = true;
    state.flippedIndices.push(index);
    syncView();

    if (state.flippedIndices.length === 1) {
      setMessage("Choose one more card to find a match.");
      return;
    }

    state.turns += 1;
    setPhase("resolving");

    const [firstIndex, secondIndex] = state.flippedIndices;
    const firstCard = state.cards[firstIndex];
    const secondCard = state.cards[secondIndex];

    if (firstCard.fruit === secondCard.fruit) {
      firstCard.isMatched = true;
      secondCard.isMatched = true;
      state.matches += 1;
      resetTransientTurnState();
      setPhase(isCleared() ? "cleared" : "playing");
      syncView();

      if (isCleared()) {
        clearTimer();
        setMessage(`You cleared the board in ${state.turns} turns and ${state.elapsedSeconds}s.`);
      } else {
        setMessage("Match found. Keep going.");
      }

      return;
    }

    setMessage("Not a match. The cards will flip back.");
    syncView();
    resolveMismatch(firstCard, secondCard);
  }

  function startGame() {
    clearTimer();
    state.cards = createShuffledCards();
    state.turns = 0;
    state.matches = 0;
    state.elapsedSeconds = 0;
    setPhase("ready");
    resetTransientTurnState();
    syncView();
    updateTime(state.elapsedSeconds);
    setMessage("Game ready. Find two cards with the same fruit.");
  }

  function getState() {
    return state;
  }

  return {
    flipCard,
    getState,
    startGame,
  };
}
