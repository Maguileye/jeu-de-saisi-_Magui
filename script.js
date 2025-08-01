const words = ["ordinateur", "clavier", "écran", "souris", "internet", "javascript", "développeur", "réseau", "serveur", "application"];
let score = 0;
let time = 60;
let interval;
let currentWord = "";
let totalTyped = 0;
let correctTyped = 0;
let currentStreak = 0;
let bestStreak = 0;

const scoreEl = document.getElementById("score");
const timeEl = document.getElementById("time");
const mpmEl = document.getElementById("mpm");
const precisionEl = document.getElementById("precision");
const wordInput = document.getElementById("word-input");
const wordDisplay = document.getElementById("word-display");
const startBtn = document.getElementById("start-btn");
const resetBtn = document.getElementById("reset-btn");
const progress = document.getElementById("progress");
const endMessage = document.getElementById("end-message");

function startGame() {
    score = 0;
    time = 60;
    totalTyped = 0;
    correctTyped = 0;
    currentStreak = 0;
    bestStreak = 0;
    updateStats();
    wordInput.disabled = false;
    wordInput.value = "";
    wordInput.focus();
    wordDisplay.textContent = getNewWord();
    endMessage.textContent = "";
    progress.style.width = "0%";
    interval = setInterval(updateTime, 1000);
}

function updateTime() {
    time--;
    const percent = ((60 - time) / 60) * 100;
    progress.style.width = percent + "%";
    timeEl.textContent = time;
    if (time <= 0) {
        endGame();
    }
}

function endGame() {
    clearInterval(interval);
    wordInput.disabled = true;
    wordDisplay.textContent = "Partie terminée !";
    mpmEl.textContent = bestStreak;
    let precision = totalTyped === 0 ? 0 : Math.round((correctTyped / totalTyped) * 100);
    precisionEl.textContent = precision + "%";
    endMessage.innerHTML = `🎉 Partie terminée !<br>Votre score final : ${score} mots<br>Meilleure série : ${bestStreak} mots corrects d'affilée<br>Précision finale : ${precision}%`;
}

function getNewWord() {
    currentWord = words[Math.floor(Math.random() * words.length)];
    return currentWord;
}

wordInput.addEventListener("input", () => {
    if (wordInput.value.trim() === currentWord) {
        score++;
        correctTyped++;
        totalTyped++;
        currentStreak++;
        if (currentStreak > bestStreak) {
            bestStreak = currentStreak;
        }
        updateStats();
        flashColor("green");
        wordInput.value = "";
        wordDisplay.textContent = getNewWord();
    } else if (wordInput.value.length >= currentWord.length) {
        totalTyped++;
        currentStreak = 0;
        updateStats();
        flashColor("red");
        wordInput.value = "";
    }
});

function updateStats() {
    scoreEl.textContent = score;
    mpmEl.textContent = bestStreak;
    let precision = totalTyped === 0 ? 100 : Math.round((correctTyped / totalTyped) * 100);
    precisionEl.textContent = precision + "%";
}

function flashColor(color) {
    if (color === "green") {
        wordDisplay.style.backgroundColor = "#28a745";
    } else {
        wordDisplay.style.backgroundColor = "#dc3545";
    }
    setTimeout(() => {
        wordDisplay.style.backgroundColor = "#fff";
    }, 300);
}

startBtn.addEventListener("click", startGame);
resetBtn.addEventListener("click", () => location.reload());