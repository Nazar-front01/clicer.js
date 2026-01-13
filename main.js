let score = 0;
let record = 0;
let timeLeft = 30;
let bonusActive = false;

const button = document.getElementById("click-btn");
const scoreDisplay = document.getElementById("score");
const recordDisplay = document.getElementById("record");
const timerDisplay = document.getElementById("timer");

// Звук кліку
const clickSound = new Audio("https://freesound.org/data/previews/256/256113_3263906-lq.mp3");

// Таймер
let timer = setInterval(() => {
    if (timeLeft > 0) {
        timeLeft--;
        timerDisplay.textContent = `Time: ${timeLeft}`;
    } else {
        clearInterval(timer);
        alert(`Time's up! Final score: ${score}`);
        if (score > record) {
            record = score;
            recordDisplay.textContent = `Record: ${record}`;
        }
        score = 0;
        scoreDisplay.textContent = `Score: ${score}`;
        timeLeft = 30;
        startTimer();
    }
}, 1000);

function startTimer() {
    timer = setInterval(() => {
        if (timeLeft > 0) {
            timeLeft--;
            timerDisplay.textContent = `Time: ${timeLeft}`;
        }
    }, 1000);
}

button.addEventListener("click", (e) => {
    score++;
    scoreDisplay.textContent = `Score: ${score}`;

    // Анімація очок
    scoreDisplay.classList.add("animate");
    setTimeout(() => scoreDisplay.classList.remove("animate"), 200);

    // бонус 10%
    if (!bonusActive && Math.random() < 0.1) {
        bonusActive = true;
        score += 5;

        const bonusEl = document.createElement("div");
        bonusEl.classList.add("bonus-effect");
        bonusEl.style.left = `${e.clientX}px`;
        bonusEl.style.top = `${e.clientY}px`;
        bonusEl.textContent = "+5!";
        document.body.appendChild(bonusEl);
        setTimeout(() => bonusEl.remove(), 1000);

        setTimeout(() => bonusActive = false, 3000);
    }

    clickSound.play();
});