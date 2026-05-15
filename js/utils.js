export const fruits = [
  "\uD83C\uDF4E",
  "\uD83C\uDF4C",
  "\uD83C\uDF47",
  "\uD83C\uDF4A",
  "\uD83C\uDF49",
  "\uD83C\uDF53",
  "\uD83C\uDF52",
  "\uD83E\uDD5D",
];

export const totalPairs = fruits.length;
export const mismatchDelayMs = 700;

export function shuffleArray(items) {
  const copiedItems = [...items];

  for (let index = copiedItems.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [copiedItems[index], copiedItems[randomIndex]] = [copiedItems[randomIndex], copiedItems[index]];
  }

  return copiedItems;
}

export function formatSeconds(seconds) {
  return `${seconds}s`;
}
