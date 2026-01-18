let questions = [
  {
    title: "What does HTML stand for?",
    choiceA: "Hyper Text Markup Language",
    choiceB: "Home Tool Markup Language",
    choiceC: "Hyperlinks Text Mark Language",
    choiceD: "Hyper Tool Multi Language",
    correct: "A"
  },
  {
    title: "Which language is used for styling?",
    choiceA: "HTML",
    choiceB: "CSS",
    choiceC: "JS",
    choiceD: "Python",
    correct: "B"
  }
];

let runningQuestionIndex = 0;
let score = 0;

const question = document.getElementById("question");
const A = document.getElementById("A");
const B = document.getElementById("B");
const C = document.getElementById("C");
const D = document.getElementById("D");
const scoreContainer = document.getElementById("scoreContainer");

function renderQuestion() {
  let q = questions[runningQuestionIndex];

  question.innerText = q.title;
  A.innerText = q.choiceA;
  B.innerText = q.choiceB;
  C.innerText = q.choiceC;
  D.innerText = q.choiceD;

  updateProgress();
}

function onPlayerSubmit(answer) {
  if (answer === questions[runningQuestionIndex].correct) {
    score += 20;
  }

  runningQuestionIndex++;

  if (runningQuestionIndex < questions.length) {
    renderQuestion();
  } else {
    showScore();
  }
}

function showScore() {
  let emoji = "😢";
  if (score >= 80) emoji = "🔥";
  else if (score >= 60) emoji = "😃";
  else if (score >= 40) emoji = "😊";
  else if (score >= 20) emoji = "🙂";

  scoreContainer.innerHTML = `<h2>Score: ${score}</h2><h1>${emoji}</h1>`;
}

function updateProgress() {
  let percent = ((runningQuestionIndex + 1) / questions.length) * 100;
  document.getElementById("progress").style.width = percent + "%";
}

renderQuestion();
