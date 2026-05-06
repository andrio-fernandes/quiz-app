const questions = [
  {
    question: "What is HTML?",
    options: ["Programming Language", "Markup Language", "Database", "OS"],
    answer: "Markup Language"
  },
  {
    question: "What is CSS used for?",
    options: ["Logic", "Styling", "Database", "Server"],
    answer: "Styling"
  },
  {
    question: "Which language runs in browser?",
    options: ["Python", "Java", "C++", "JavaScript"],
    answer: "JavaScript"
  },
  {
    question: "What does API stand for?",
    options: ["Application Programming Interface", "Advanced Program Input", "App Process Integration", "None"],
    answer: "Application Programming Interface"
  },
  {
    question: "Which is a database?",
    options: ["HTML", "CSS", "MongoDB", "JS"],
    answer: "MongoDB"
  },
  {
  question: "Which HTML tag is used for links?",
  options: ["<a>", "<link>", "<href>", "<url>"],
  answer: "<a>"
},
{
  question: "Which CSS property controls text size?",
  options: ["font-style", "text-size", "font-size", "text-style"],
  answer: "font-size"
},
{
  question: "Which symbol is used for comments in JavaScript?",
  options: ["//", "<!-- -->", "#", "**"],
  answer: "//"
},
{
  question: "What does DOM stand for?",
  options: ["Document Object Model", "Data Object Model", "Digital Output Mode", "None"],
  answer: "Document Object Model"
},
{
  question: "Which HTTP method is used to send data?",
  options: ["GET", "POST", "FETCH", "UPDATE"],
  answer: "POST"
},
];

let current = 0;
let score = 0;
let answered = false;
let timeLeft = 10;
let timer;

const questionEl = document.getElementById("question");
const optionBtns = document.querySelectorAll(".option");
const nextBtn = document.getElementById("nextBtn");
const scoreEl = document.getElementById("score");
const timerEl = document.getElementById("timer");
const restartBtn = document.getElementById("restartBtn");

function startTimer() {
  clearInterval(timer);
  timeLeft = 10;
  timerEl.innerText = "Time: " + timeLeft + "s";

  timer = setInterval(() => {
    timeLeft--;
    timerEl.innerText = "Time: " + timeLeft + "s";

    if (timeLeft === 0) {
      clearInterval(timer);
      lockAnswers();
    }
  }, 1000);
}

function loadQuestion() {
  answered = false;
  const q = questions[current];
  questionEl.innerText = q.question;

  optionBtns.forEach((btn, i) => {
    btn.innerText = q.options[i];
    btn.style.background = "";
    btn.disabled = false;
  });

  startTimer();
}

function lockAnswers() {
  const correct = questions[current].answer;

  optionBtns.forEach(btn => {
    btn.disabled = true;
    if (btn.innerText === correct) {
      btn.style.background = "green";
    }
  });
}

optionBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    if (answered) return;

    answered = true;
    clearInterval(timer);

    const correct = questions[current].answer;

    optionBtns.forEach(b => {
      b.disabled = true;

      if (b.innerText === correct) {
        b.style.background = "green";
      } else if (b === btn) {
        b.style.background = "red";
      }
    });

    if (btn.innerText === correct) {
      score++;
    }
  });
});

nextBtn.addEventListener("click", () => {
  current++;

  if (current < questions.length) {
    loadQuestion();
  } else {
    finishQuiz();
  }
});

function finishQuiz() {
  questionEl.innerText = "Quiz Finished!";

  const percent = Math.round((score / questions.length) * 100);
  scoreEl.innerText = `Score: ${score}/${questions.length} (${percent}%)`;

  // 🔥 HIDE OPTIONS
  optionBtns.forEach(btn => {
    btn.style.display = "none";
  });

  nextBtn.style.display = "none";
  restartBtn.style.display = "block";
  timerEl.style.display = "none";
}

restartBtn.addEventListener("click", () => {
  current = 0;
  score = 0;

  // 🔥 SHOW OPTIONS AGAIN
  optionBtns.forEach(btn => {
    btn.style.display = "block";
  });

  nextBtn.style.display = "block";
  restartBtn.style.display = "none";
  timerEl.style.display = "block";
  scoreEl.innerText = "";

  loadQuestion();
});

loadQuestion();