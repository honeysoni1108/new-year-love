// Navigation
function goToGame() {
  window.location.href = "game.html";
}

// QUIZ DATA
const quiz = [
  {
    question: "What do you think I noticed first about you?",
    options: ["Your smile 😏", "The way you look at me", "Everything about you"]
  },
  {
    question: "What kind of couple are we?",
    options: ["Calm & comforting", "Cute & chaotic", "Lowkey obsessed 😌"]
  },
  {
    question: "Be honest… would you kiss me right now?",
    options: ["Yes 😌", "Obviously 😏", "Don’t expose me"]
  }
];

let quizIndex = 0;

function startQuiz() {
  showQuestion();
}

function showQuestion() {
  const q = document.getElementById("question");
  const o = document.getElementById("options");

  if (quizIndex < quiz.length) {
    q.innerText = quiz[quizIndex].question;
    o.innerHTML = "";

    quiz[quizIndex].options.forEach(option => {
      const btn = document.createElement("button");
      btn.innerText = option;
      btn.onclick = () => {
        quizIndex++;
        showQuestion();
      };
      o.appendChild(btn);
    });
  } else {
    window.location.href = "confessions.html";
  }
}

// CONFESSIONS
const confessions = [
  "I feel safe with you.",
  "I notice the little things you do.",
  "This is our first festival together.",
  "I like that you’re mine.",
  "Loving you feels natural."
];

let confessionIndex = 0;

function nextConfession() {
  const text = document.getElementById("confession-text");

  if (confessionIndex < confessions.length) {
    text.innerText = confessions[confessionIndex];
    confessionIndex++;
  } else {
    window.location.href = "midnight.html";
  }
}
