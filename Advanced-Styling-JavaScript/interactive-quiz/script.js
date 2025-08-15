const questions = [
  {
    question: "What is 2 + 2?",
    answers: ["3", "4", "5", "6"],
    correct: 1
  },
  {
    question: "Which language runs in the browser?",
    answers: ["Python", "Java", "C++", "JavaScript"],
    correct: 3
  }
];

let current = 0;
let score = 0;

const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const nextBtn = document.getElementById("next");

function showQuestion() {
  const q = questions[current];
  questionEl.textContent = q.question;
  answersEl.innerHTML = "";
  q.answers.forEach((ans, index) => {
    const btn = document.createElement("button");
    btn.textContent = ans;
    btn.onclick = () => {
      if (index === q.correct) score++;
      current++;
      if (current < questions.length) showQuestion();
      else showResult();
    };
    answersEl.appendChild(btn);
  });
}

function showResult() {
  questionEl.textContent = `You scored ${score} out of ${questions.length}!`;
  answersEl.innerHTML = "";
  nextBtn.style.display = "none";
}

showQuestion();
