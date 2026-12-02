const roundDuration = 30;
const bestScoreKey = "album-aim-trainer-best";
const timerDisplay = document.querySelector("#timer");
const scoreDisplay = document.querySelector("#score");
const accuracyDisplay = document.querySelector("#accuracy");
const bestScoreDisplay = document.querySelector("#best-score");
const startButton = document.querySelector("#start-button");
const gameArea = document.querySelector("#game-area");
const gameMessage = document.querySelector("#game-message");
const target = document.querySelector("#target");

let score = 0;
let misses = 0;
let endTime = 0;
let timerId = null;
let isPlaying = false;
let previousPosition = null;

function readBestScore() {
  const savedScore = Number(localStorage.getItem(bestScoreKey));
  return Number.isFinite(savedScore) && savedScore > 0 ? savedScore : 0;
}

let bestScore = readBestScore();
bestScoreDisplay.textContent = String(bestScore);

function updateStats() {
  const attempts = score + misses;
  scoreDisplay.textContent = String(score);
  accuracyDisplay.textContent = attempts === 0 ? "—" : `${Math.round((score / attempts) * 100)}%`;
}

function moveTarget() {
  const bounds = gameArea.getBoundingClientRect();
  const margin = 30;
  let x;
  let y;
  let attempts = 0;
  do {
    x = margin + Math.random() * Math.max(0, bounds.width - margin * 2);
    y = margin + Math.random() * Math.max(0, bounds.height - margin * 2);
    attempts += 1;
  } while (previousPosition && attempts < 10
    && Math.hypot(x - previousPosition.x, y - previousPosition.y) < 70);

  previousPosition = { x, y };
  target.style.left = `${x}px`;
  target.style.top = `${y}px`;
}

function finishRound() {
  window.clearInterval(timerId);
  timerId = null;
  isPlaying = false;
  target.hidden = true;
  startButton.textContent = "Jogar novamente";
  gameMessage.textContent = `Fim de jogo! Você acertou ${score} ${score === 1 ? "alvo" : "alvos"}.`;
  gameMessage.hidden = false;

  if (score > bestScore) {
    bestScore = score;
    bestScoreDisplay.textContent = String(bestScore);
    localStorage.setItem(bestScoreKey, String(bestScore));
  }
}

function updateTimer() {
  const remaining = Math.max(0, Math.ceil((endTime - Date.now()) / 1000));
  timerDisplay.textContent = String(remaining);

  if (remaining === 0) finishRound();
}

function startRound() {
  window.clearInterval(timerId);
  score = 0;
  misses = 0;
  previousPosition = null;
  isPlaying = true;
  endTime = Date.now() + roundDuration * 1000;
  timerDisplay.textContent = String(roundDuration);
  updateStats();
  gameMessage.textContent = "";
  gameMessage.hidden = true;
  target.hidden = false;
  startButton.textContent = "Recomeçar";
  moveTarget();
  timerId = window.setInterval(updateTimer, 100);
}

startButton.addEventListener("click", startRound);

target.addEventListener("click", (event) => {
  event.stopPropagation();
  if (!isPlaying) return;

  score += 1;
  updateStats();
  moveTarget();
});

gameArea.addEventListener("click", (event) => {
  if (!isPlaying || event.target.closest("#target")) return;

  misses += 1;
  updateStats();
});
