// DOMS ELEMENTS  ---------------------------------------------------------
const dom_quiz = document.querySelector("#quiz");
const dom_question = document.querySelector("#question");
const dom_choiceA = document.querySelector("#A");
const dom_choiceB = document.querySelector("#B");
const dom_choiceC = document.querySelector("#C");
const dom_choiceD = document.querySelector("#D");
const dom_score = document.querySelector("#scoreContainer");
const dom_start = document.querySelector("#start");

dom_start.addEventListener("click", onStart);

// DATA  ---------------------------------------------------------
let questions = [
  {
    title: "What does HTML stand for?",
    choiceA: "Hi Thierry More Laught",
    choiceB: "How To move Left",
    choiceC: "Ho Theary Missed the Laundry !",
    choiceD: "Hypertext Markup Language",
    correct: "D",
  },
  {
    title: "What does CSS stand for?",
    choiceA: "Cisco and Super Start",
    choiceB: "Ci So Sa",
    choiceC: "Cascading Style Sheets ",
    choiceD: "I don't know !",
    correct: "C",
  },
  {
    title: "What does JS stand for?",
    choiceA: "Junior stars",
    choiceB: "Justing Star",
    choiceC: "Javascript",
    choiceD: "RonanScript",
    correct: "C",
  },
];
let runningQuestionIndex = 0;
let score = 0;

// FUNCTIONS ---------------------------------------------------------

// Hide a given element
function hide(element) {
  // TODO
  element.style.display = "none";
  
}

function show(element) {
  // TODO
  element.style.display = "block";
}

function onStart() {
  // Render the current question
  hide(dom_start)
  hide(dom_score);
  // Display the quiz view,;
  show(dom_quiz);
  runningQuestionIndex = 0;
  score = 0;

  renderQuestion();

}

function renderQuestion() {
  // Render the current question on the quiz view
  let q = questions[runningQuestionIndex];
  dom_question.innerText = q.title;
  dom_choiceA.innerText = q.choiceA;
  dom_choiceB.innerText = q.choiceB;
  dom_choiceC.innerText = q.choiceC;
  dom_choiceD.innerText = q.choiceD;
}

function onPlayerSubmit(answer) {
  // Update the score, display the next question or the score view
  let currentQuestion = questions[runningQuestionIndex];

  if ( answer === currentQuestion.correct){
    score += 20;
  }
  runningQuestionIndex++;

  if (runningQuestionIndex < questions.length){
    renderQuestion();
  }else{
    hide(dom_quiz);
    show(dom_score);
    renderSCore();
  }
}

function renderSCore() {
  // calculate the amount of question percent answered by the user
  // choose the image based on the scorePerCent 
  function renderSCore() {
  let scorePercent = (score / (questions.length * 20)) * 100;
  let emoji = "😢";

  if (scorePercent >= 20 && scorePercent < 40) emoji = "🙂";
  else if (scorePercent >= 40 && scorePercent < 60) emoji = "😊";
  else if (scorePercent >= 60 && scorePercent < 80) emoji = "😃";
  else if (scorePercent >= 80) emoji = "🔥";

  dom_score.innerHTML = `
    <h2>Your score: ${score}</h2>
    <h1>${emoji}</h1>
  `;
}

}

// FUNCTIONS ---------------------------------------------------------
show(dom_start);
hide(dom_quiz);
hide(dom_score);
