
<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Math Quiz Game</title>

<style>
* {
    box-sizing: border-box;
}

body {
    margin: 0;
    font-family: Arial, sans-serif;
    background: linear-gradient(135deg, #667eea, #764ba2);
    min-height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 20px;
}

.container {
    background: white;
    width: 100%;
    max-width: 550px;
    padding: 30px;
    border-radius: 25px;
    text-align: center;
    box-shadow: 0 10px 30px #33333340;
}

h1 {
    color: #6546c5;
    font-size: 32px;
}

.subtitle {
    color: #777;
}

.settings {
    margin-top: 25px;
}

select {
    width: 100%;
    padding: 13px;
    margin: 10px 0;
    border: 2px solid #ddd;
    border-radius: 10px;
    font-size: 16px;
}

button {
    cursor: pointer;
    border: none;
    border-radius: 12px;
    padding: 14px;
    font-size: 17px;
    font-weight: bold;
    transition: 0.2s;
}

button:hover {
    transform: scale(1.03);
}

.start-btn {
    width: 100%;
    margin-top: 15px;
    background: #6546c5;
    color: white;
}

.info {
    display: flex;
    justify-content: space-between;
    margin: 20px 0;
    font-weight: bold;
    color: #6546c5;
}

.timer {
    color: #e74c3c;
}

.question {
    font-size: 42px;
    font-weight: bold;
    margin: 35px 0;
    color: #333;
}

.answers {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
}

.answer-btn {
    background: #eeeaff;
    color: #6546c5;
    border: 2px solid transparent;
}

.answer-btn:hover {
    background: #dcd3ff;
}

.correct {
    background: #2ecc71 !important;
    color: white !important;
}

.wrong {
    background: #e74c3c !important;
    color: white !important;
}

.feedback {
    margin: 20px 0;
    font-weight: bold;
    font-size: 18px;
    min-height: 25px;
}

.next-btn {
    width: 100%;
    background: #6546c5;
    color: white;
    margin-top: 15px;
}

.result {
    font-size: 22px;
    color: #6546c5;
    margin: 25px 0;
}

.hidden {
    display: none;
}

.progress {
    width: 100%;
    background: #eee;
    height: 10px;
    border-radius: 10px;
    overflow: hidden;
}

.progress-bar {
    background: #6546c5;
    height: 100%;
    width: 0%;
    transition: 0.3s;
}
</style>
</head>

<body>

<div class="container">

    <div id="home">
        <h1>🧠 Math Quiz Game</h1>
        <p class="subtitle">
            Ayo uji kemampuan matematikamu!
        </p>

        <div class="settings">
            <label>Pilih Operasi Matematika</label>
            <select id="operation">
                <option value="all">Semua Operasi</option>
                <option value="add">Penjumlahan (+)</option>
                <option value="subtract">Pengurangan (-)</option>
                <option value="multiply">Perkalian (×)</option>
                <option value="divide">Pembagian (÷)</option>
            </select>

            <label>Pilih Tingkat Kesulitan</label>
            <select id="difficulty">
                <option value="easy">Easy - Mudah</option>
                <option value="medium">Medium - Sedang</option>
                <option value="hard">Hard - Sulit</option>
            </select>
        </div>

        <button class="start-btn" onclick="startGame()">
            🚀 MULAI QUIZ
        </button>
    </div>

    <div id="game" class="hidden">

        <h1>⚡ Math Challenge</h1>

        <div class="info">
            <span id="questionNumber">Soal 1/10</span>
            <span>⭐ Skor: <span id="score">0</span></span>
            <span class="timer">⏱ <span id="time">15</span>s</span>
        </div>

        <div class="progress">
            <div class="progress-bar" id="progressBar"></div>
        </div>

        <div class="question" id="question">
            10 + 5 = ?
        </div>

        <div class="answers" id="answers"></div>

        <div class="feedback" id="feedback"></div>

        <button class="next-btn hidden" id="nextBtn"
            onclick="nextQuestion()">
            Soal Berikutnya →
        </button>

    </div>

    <div id="result" class="hidden">
        <h1>🏆 Quiz Selesai!</h1>
        <div class="result">
            <p id="finalScore"></p>
            <p id="message"></p>
        </div>

        <button class="start-btn" onclick="backHome()">
            🔄 Main Lagi
        </button>
    </div>

</div>

<script>
let score = 0;
let currentQuestion = 0;
let correctAnswer = 0;
let timeLeft = 15;
let timer;
let answered = false;

const totalQuestions = 10;

function randomNumber(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function startGame() {
    score = 0;
    currentQuestion = 0;

    document.getElementById("home").classList.add("hidden");
    document.getElementById("result").classList.add("hidden");
    document.getElementById("game").classList.remove("hidden");

    showQuestion();
}

function generateQuestion() {
    let operation = document.getElementById("operation").value;
    let difficulty = document.getElementById("difficulty").value;

    let max = difficulty === "easy" ? 10 :
              difficulty === "medium" ? 50 : 100;

    let selected = operation === "all"
        ? ["add", "subtract", "multiply", "divide"]
        : [operation];

    let type = selected[randomNumber(0, selected.length - 1)];

    let a = randomNumber(1, max);
    let b = randomNumber(1, max);

    let symbol = "";

    if (type === "add") {
        symbol = "+";
        correctAnswer = a + b;
    }

    else if (type === "subtract") {
        if (a < b) [a, b] = [b, a];
        symbol = "-";
        correctAnswer = a - b;
    }

    else if (type === "multiply") {
        symbol = "×";
        correctAnswer = a * b;
    }

    else if (type === "divide") {
        b = randomNumber(1, max);
        correctAnswer = randomNumber(1, max);
        a = b * correctAnswer;
        symbol = "÷";
    }

    return `${a} ${symbol} ${b} = ?`;
}

function showQuestion() {
    answered = false;
    timeLeft = 15;

    document.getElementById("time").textContent = timeLeft;
    document.getElementById("score").textContent = score;
    document.getElementById("questionNumber").textContent =
        `Soal ${currentQuestion + 1}/${totalQuestions}`;

    document.getElementById("progressBar").style.width =
        (currentQuestion / totalQuestions * 100) + "%";

    document.getElementById("feedback").textContent = "";
    document.getElementById("nextBtn").classList.add("hidden");

    document.getElementById("question").textContent =
        generateQuestion();

    let choices = [correctAnswer];

    while (choices.length < 4) {
        let wrongAnswer = correctAnswer + randomNumber(-10, 10);

        if (wrongAnswer >= 0 && !choices.includes(wrongAnswer)) {
            choices.push(wrongAnswer);
        }
    }

    choices.sort(() => Math.random() - 0.5);

    const answers = document.getElementById("answers");
    answers.innerHTML = "";

    choices.forEach(answer => {
        let btn = document.createElement("button");
        btn.className = "answer-btn";
        btn.textContent = answer;
        btn.onclick = () => checkAnswer(answer, btn);
        answers.appendChild(btn);
    });

    clearInterval(timer);

    timer = setInterval(() => {
        timeLeft--;
        document.getElementById("time").textContent = timeLeft;

        if (timeLeft <= 0) {
            clearInterval(timer);
            checkAnswer(null, null);
        }
    }, 1000);
}

function checkAnswer(answer, button) {
    if (answered) return;

    answered = true;
    clearInterval(timer);

    const buttons = document.querySelectorAll(".answer-btn");

    buttons.forEach(btn => {
        btn.disabled = true;

        if (Number(btn.textContent) === correctAnswer) {
            btn.classList.add("correct");
        }
    });

    if (answer === correctAnswer) {
        score += 10;
        document.getElementById("feedback").textContent =
            "🎉 Benar! Hebat sekali!";
        document.getElementById("feedback").style.color = "#27ae60";
    } else {
        if (button) button.classList.add("wrong");

        document.getElementById("feedback").textContent =
            answer === null
            ? `⏰ Waktu habis! Jawaban: ${correctAnswer}`
            : `❌ Salah! Jawaban benar: ${correctAnswer}`;

        document.getElementById("feedback").style.color = "#e74c3c";
    }

    document.getElementById("score").textContent = score;

    document.getElementById("nextBtn").textContent =
        currentQuestion === totalQuestions - 1
        ? "Lihat Hasil 🏆"
        : "Soal Berikutnya →";

    document.getElementById("nextBtn").classList.remove("hidden");
}

function nextQuestion() {
    currentQuestion++;

    if (currentQuestion < totalQuestions) {
        showQuestion();
    } else {
        finishGame();
    }
}

function finishGame() {
    clearInterval(timer);

    document.getElementById("game").classList.add("hidden");
    document.getElementById("result").classList.remove("hidden");

    document.getElementById("progressBar").style.width = "100%";
    document.getElementById("finalScore").textContent =
        `Skor kamu: ${score} / 100`;

    let message = score === 100 ? "🌟 Sempurna! Kamu jenius!" :
                  score >= 70 ? "👏 Hebat! Terus berlatih!" :
                  score >= 40 ? "💪 Bagus! Jangan menyerah!" :
                  "📚 Ayo belajar dan coba lagi!";

    document.getElementById("message").textContent = message;
}

function backHome() {
    document.getElementById("result").classList.add("hidden");
    document.getElementById("home").classList.remove("hidden");
}
</script>

</body>
</html>



<button class="start-btn" onclick="startGame()">
    🚀 MULAI QUIZ
</button>

<button class="next-btn hidden" id="nextBtn"
    onclick="nextQuestion()">
    Soal Berikutnya
</button>

<button class="start-btn" onclick="backHome()">
    Main Lagi
</button>
