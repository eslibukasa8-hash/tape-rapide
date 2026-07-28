// ============================
// ELEMENTS HTML
// ============================

const wordElement = document.getElementById("word");
const inputElement = document.getElementById("input");

const timeElement = document.getElementById("time");
const scoreElement = document.getElementById("score");
const wpmElement = document.getElementById("wpm");
const accuracyElement = document.getElementById("accuracy");
const errorsElement = document.getElementById("errors");

const progressBar = document.getElementById("progressBar");

// ============================
// CONFIGURATION
// ============================

const GAME_TIME = 60;

// ============================
// ETAT DU JEU
// ============================

let score = 0;
let errors = 0;
let totalTyped = 0;
let totalCorrectChars = 0;

let currentWord = "";

let timeLeft = GAME_TIME;

let timer = null;

let gameStarted = false;

let availableWords = [...words];

function nextWord() {

    if (availableWords.length === 0) {
        availableWords = [...words];
    }

    const index = Math.floor(Math.random() * availableWords.length);

    currentWord = availableWords[index];

    wordElement.textContent = currentWord;

    availableWords.splice(index, 1);

}

function startGame() {

    if (gameStarted) return;

    gameStarted = true;

    timer = setInterval(updateTimer, 1000);

}

function updateTimer() {

    timeLeft--;

    timeElement.textContent = timeLeft;

    progressBar.style.width = (timeLeft / GAME_TIME) * 100 + "%";

    updateStats();

    if (timeLeft <= 0) {

        finishGame();

    }

}

inputElement.addEventListener("input", handleTyping);

function handleTyping() {

    if (!gameStarted) {

        startGame();

    }

    const value = inputElement.value;

    totalTyped++;

    if (currentWord.startsWith(value)) {

        inputElement.classList.remove("error");
        inputElement.classList.add("success");

    } else {

        inputElement.classList.remove("success");
        inputElement.classList.add("error");

        errors++;

        errorsElement.textContent = errors;

    }

    if (value === currentWord) {

        score++;

        scoreElement.textContent = score;

        totalCorrectChars += currentWord.length;

        inputElement.value = "";

        nextWord();

    }

}

function updateStats() {

    const elapsed = GAME_TIME - timeLeft;

    if (elapsed <= 0) return;

    const wpm = Math.round(score / (elapsed / 60));

    wpmElement.textContent = wpm;

    const accuracy = Math.max(
        0,
        Math.round(((totalTyped - errors) / totalTyped) * 100)
    );

    accuracyElement.textContent = accuracy + "%";

}

function finishGame() {

    clearInterval(timer);

    inputElement.disabled = true;

    alert("Partie terminée !");

}

function restart() {

    location.reload();

}

nextWord();