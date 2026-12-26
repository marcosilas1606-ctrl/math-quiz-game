
let score = 0;
let currentQuestion = 0;
let correctAnswer = 0;
let timeLeft = 15;
let timer = null;
let answered = false;

const totalQuestions = 10;

// MULAI GAME
function startGame() {
    score = 0;
    currentQuestion = 0;

    document.getElementById("home").classList.add("hidden");
    document.getElementById("result").classList.add("hidden");
    document.getElementById("game").classList.remove("hidden");

    showQuestion();
}

// ANGKA ACAK
function randomNumber(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// MEMBUAT SOAL
function generateQuestion() {
    const operation = document.getElementById("operation").value;
    const difficulty = document.getElementById("difficulty").value;

    const max = difficulty === "easy" ? 10 :
                difficulty === "medium" ? 50 : 100;

    const operations = operation === "all"
        ? ["add", "subtract", "multiply", "divide"]
        : [operation];

    const type = operations[randomNumber(0, operations.length - 1)];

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

// MENAMPILKAN SOAL
function showQuestion() {
    answered = false;
    timeLeft = 15;

    document.getElementById("time").textContent = timeLeft;
    document.getElementById("score").textContent = score;

    document.getElementById("questionNumber").textContent =
        `Soal ${currentQuestion + 1}/${totalQuestions}`;

    document.getElementById("feedback").textContent = "";
    document.getElementById("nextBtn").classList.add("hidden");

    document.getElementById("question").textContent = generateQuestion();

    // MEMBUAT PILIHAN JAWABAN
    let choices = [correctAnswer];

    while (choices.length < 4) {
        let wrong = correctAnswer + randomNumber(-10, 10);

        if (wrong >= 0 && !choices.includes(wrong)) {
            choices.push(wrong);
        }
    }

    choices.sort(() => Math.random() - 0.5);

    const answers = document.getElementById("answers");
    answers.innerHTML = "";

    choices.forEach(answer => {
        const btn = document.createElement("button");

        btn.className = "answer-btn";
        btn.textContent = answer;

        btn.addEventListener("click", function() {
            checkAnswer(answer, btn);
        });

        answers.appendChild(btn);
    });

    document.getElementById("progressBar").style.width =
        (currentQuestion / totalQuestions * 100) + "%";

    // TIMER
    clearInterval(timer);

    timer = setInterval(function() {
        timeLeft--;

        document.getElementById("time").textContent = timeLeft;

        if (timeLeft <= 0) {
            clearInterval(timer);
            checkAnswer(null, null);
        }
    }, 1000);
}

// CEK JAWABAN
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

    const feedback = document.getElementById("feedback");

    if (answer === correctAnswer) {
        score += 10;
        feedback.textContent = "🎉 Jawaban Benar! Hebat!";
        feedback.style.color = "green";
    } else {
        if (button) button.classList.add("wrong");

        feedback.textContent = answer === null
            ? `⏰ Waktu habis! Jawaban: ${correctAnswer}`
            : `❌ Salah! Jawaban benar: ${correctAnswer}`;

        feedback.style.color = "red";
    }

    document.getElementById("score").textContent = score;

    document.getElementById("nextBtn").textContent =
        currentQuestion === totalQuestions - 1
        ? "Lihat Hasil 🏆"
        : "Soal Berikutnya →";

    document.getElementById("nextBtn").classList.remove("hidden");
}

// SOAL BERIKUTNYA
function nextQuestion() {
    currentQuestion++;

    if (currentQuestion < totalQuestions) {
        showQuestion();
    } else {
        finishGame();
    }
}

// HASIL AKHIR
function finishGame() {
    clearInterval(timer);

    document.getElementById("game").classList.add("hidden");
    document.getElementById("result").classList.remove("hidden");

    document.getElementById("progressBar").style.width = "100%";

    document.getElementById("finalScore").textContent =
        `Skor kamu: ${score} / 100`;

    let message;

    if (score === 100) {
        message = "🌟 Sempurna! Kamu jenius!";
    } else if (score >= 70) {
        message = "👏 Hebat! Terus berlatih!";
    } else if (score >= 40) {
        message = "💪 Bagus! Jangan menyerah!";
    } else {
        message = "📚 Ayo belajar dan coba lagi!";
    }

    document.getElementById("message").textContent = message;
}

// KEMBALI KE MENU
function backHome() {
    clearInterval(timer);

    document.getElementById("result").classList.add("hidden");
    document.getElementById("home").classList.remove("hidden");
}
