const scoreEl = document.querySelector("#score");
const timeEl = document.querySelector("#time");
const targetEl = document.querySelector("#target-number");
const choicesEl = document.querySelector("#choices");
const feedbackEl = document.querySelector("#feedback");
const gameOverEl = document.querySelector("#game-over");
const finalScoreEl = document.querySelector("#final-score");
const restartButton = document.querySelector("#restart");
const playAgainButton = document.querySelector("#play-again");

const GAME_SECONDS = 60;
const TARGET_SUM = 100;
const CHOICE_COUNT = 4;

let score = 0;
let timeLeft = GAME_SECONDS;
let targetNumber = 1;
let timerId = null;
let isPlaying = false;

function randomNumber(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffle(values) {
  return [...values].sort(() => Math.random() - 0.5);
}

function buildChoices(answer) {
  const values = new Set([answer]);

  while (values.size < CHOICE_COUNT) {
    values.add(randomNumber(10, 90));
  }

  return shuffle([...values]);
}

function renderRound() {
  targetNumber = randomNumber(10, 90);
  const answer = TARGET_SUM - targetNumber;
  targetEl.textContent = targetNumber;
  choicesEl.replaceChildren();

  buildChoices(answer).forEach((value) => {
    const button = document.createElement("button");
    button.className = "number-button";
    button.type = "button";
    button.textContent = value;
    button.setAttribute("aria-label", `${value} 선택`);
    button.addEventListener("click", () => chooseNumber(value));
    choicesEl.append(button);
  });
}

function showFeedback(message, isCorrect) {
  feedbackEl.textContent = message;
  feedbackEl.style.color = isCorrect ? "#ffffff" : "#243042";
  feedbackEl.classList.remove("show");
  void feedbackEl.offsetWidth;
  feedbackEl.classList.add("show");
}

function chooseNumber(value) {
  if (!isPlaying) {
    return;
  }

  if (targetNumber + value === TARGET_SUM) {
    score += 10;
    scoreEl.textContent = score;
    showFeedback("+10", true);
    renderRound();
    return;
  }

  score = Math.max(0, score - 3);
  scoreEl.textContent = score;
  showFeedback("다시!", false);
}

function tick() {
  timeLeft -= 1;
  timeEl.textContent = timeLeft;

  if (timeLeft <= 0) {
    endGame();
  }
}

function startGame() {
  clearInterval(timerId);
  score = 0;
  timeLeft = GAME_SECONDS;
  isPlaying = true;
  scoreEl.textContent = score;
  timeEl.textContent = timeLeft;
  gameOverEl.classList.add("hidden");
  renderRound();
  timerId = setInterval(tick, 1000);
}

function endGame() {
  clearInterval(timerId);
  isPlaying = false;
  finalScoreEl.textContent = score;
  gameOverEl.classList.remove("hidden");
}

restartButton.addEventListener("click", startGame);
playAgainButton.addEventListener("click", startGame);

startGame();
