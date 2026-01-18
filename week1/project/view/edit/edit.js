// SHARED DATA (same structure as play.js)
let questions = [
  {
    title: "What does HTML stand for?",
    choiceA: "Hyper Text Markup Language",
    choiceB: "Home Tool Markup Language",
    choiceC: "Hyperlinks Text Mark Language",
    choiceD: "Hyper Tool Multi Language",
    correct: "A"
  }
];

const list = document.getElementById("questionList");

// Render all questions
function renderEditor() {
  list.innerHTML = "";

  questions.forEach((q, index) => {
    list.innerHTML += `
      <li>
        <strong>${q.title}</strong> (Correct: ${q.correct})
        <button onclick="editQuestion(${index})">Edit</button>
      </li>
    `;
  });
}

// Edit existing question
function editQuestion(index) {
  let q = questions[index];

  q.title = prompt("Question:", q.title);
  q.choiceA = prompt("Choice A:", q.choiceA);
  q.choiceB = prompt("Choice B:", q.choiceB);
  q.choiceC = prompt("Choice C:", q.choiceC);
  q.choiceD = prompt("Choice D:", q.choiceD);
  q.correct = prompt("Correct answer (A / B / C / D):", q.correct);

  renderEditor();
}

// Add new question
function addQuestion() {
  questions.push({
    title: "New question",
    choiceA: "A",
    choiceB: "B",
    choiceC: "C",
    choiceD: "D",
    correct: "A"
  });

  renderEditor();
}

renderEditor();
