const questions = [
  { question: "Which language is used to structure the content of a web page?", options: ["HTML", "CSS", "JavaScript", "Python"], answer: 0 },
  { question: "Which HTML tag is used to create a hyperlink?", options: ["<link>", "<a>", "<href>", "<url>"], answer: 1 },
  { question: "What does CSS stand for?", options: ["Computer Style Sheets", "Creative Style System", "Cascading Style Sheets", "Colorful Style Syntax"], answer: 2 },
  { question: "Which property changes the text color in CSS?", options: ["font-style", "text-color", "background-color", "color"], answer: 3 },
  { question: "Which symbol is used for a single-line comment in JavaScript?", options: ["//", "##", "<!--", "**"], answer: 0 },
  { question: "Which method displays a message box in JavaScript?", options: ["print()", "alert()", "message()", "display()"], answer: 1 },
  { question: "Which HTML element is used for the largest heading?", options: ["<heading>", "<h6>", "<h1>", "<head>"], answer: 2 },
  { question: "Which CSS layout system is designed for one-dimensional layouts?", options: ["Grid", "Float", "Table", "Flexbox"], answer: 3 },
  { question: "Which keyword declares a variable that can be reassigned in JavaScript?", options: ["let", "const", "fixed", "static"], answer: 0 },
  { question: "Which event occurs when a user clicks an HTML element?", options: ["onchange", "onclick", "onload", "onmouse"], answer: 1 }
];

const welcomeScreen = document.getElementById("welcome-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const nameInput = document.getElementById("student-name");
const nameError = document.getElementById("name-error");
let currentQuestion = 0;
let userAnswers = Array(questions.length).fill(null);
let studentName = "Student";
let timeLeft = 600;
let timerInterval = null;

document.getElementById("start-btn").addEventListener("click", startQuiz);
document.getElementById("prev-btn").addEventListener("click", () => changeQuestion(-1));
document.getElementById("next-btn").addEventListener("click", () => changeQuestion(1));
document.getElementById("submit-btn").addEventListener("click", finishQuiz);
document.getElementById("restart-btn").addEventListener("click", resetQuiz);
document.getElementById("review-btn").addEventListener("click", toggleReview);

function startQuiz() {
  studentName = nameInput.value.trim();
  if (!studentName) {
    nameError.textContent = "Please enter your name before starting.";
    nameInput.focus();
    return;
  }
  nameError.textContent = "";
  welcomeScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");
  currentQuestion = 0;
  renderQuestion();
  startTimer();
}

function renderQuestion() {
  const item = questions[currentQuestion];
  document.getElementById("question-count").textContent = `Question ${currentQuestion + 1} of ${questions.length}`;
  document.getElementById("progress-percent").textContent = `${Math.round(((currentQuestion + 1) / questions.length) * 100)}%`;
  document.getElementById("progress-bar").style.width = `${((currentQuestion + 1) / questions.length) * 100}%`;
  document.getElementById("question-text").textContent = item.question;

  const optionsContainer = document.getElementById("options-container");
  optionsContainer.innerHTML = "";
  item.options.forEach((option, index) => {
    const label = document.createElement("label");
    label.className = `option ${userAnswers[currentQuestion] === index ? "selected" : ""}`;
    const radio = document.createElement("input");
    radio.type = "radio";
    radio.name = "answer";
    radio.value = index;
    radio.checked = userAnswers[currentQuestion] === index;
    radio.addEventListener("change", () => {
      userAnswers[currentQuestion] = index;
      renderQuestion();
    });
    const text = document.createElement("span");
    text.textContent = option;
    label.append(radio, text);
    optionsContainer.appendChild(label);
  });

  document.getElementById("prev-btn").disabled = currentQuestion === 0;
  document.getElementById("prev-btn").style.opacity = currentQuestion === 0 ? ".45" : "1";
  document.getElementById("next-btn").classList.toggle("hidden", currentQuestion === questions.length - 1);
  document.getElementById("submit-btn").classList.toggle("hidden", currentQuestion !== questions.length - 1);
}

function changeQuestion(direction) {
  currentQuestion = Math.max(0, Math.min(questions.length - 1, currentQuestion + direction));
  renderQuestion();
}

function startTimer() {
  clearInterval(timerInterval);
  updateTimer();
  timerInterval = setInterval(() => {
    timeLeft--;
    updateTimer();
    if (timeLeft <= 0) finishQuiz();
  }, 1000);
}

function updateTimer() {
  const minutes = Math.floor(timeLeft / 60).toString().padStart(2, "0");
  const seconds = (timeLeft % 60).toString().padStart(2, "0");
  document.getElementById("timer").textContent = `${minutes}:${seconds}`;
}

function finishQuiz() {
  clearInterval(timerInterval);
  const correct = questions.reduce((total, question, index) => total + (userAnswers[index] === question.answer ? 1 : 0), 0);
  const percentage = Math.round((correct / questions.length) * 100);
  quizScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");
  document.getElementById("result-name").textContent = studentName;
  document.getElementById("score").textContent = `${correct}/${questions.length}`;
  document.getElementById("percentage").textContent = `${percentage}%`;
  document.getElementById("correct-count").textContent = correct;
  document.getElementById("result-message").textContent = percentage >= 70 ? "Excellent work! Keep learning and improving." : "Good attempt! Review the answers and try again.";
  buildReview();
}

function buildReview() {
  const review = document.getElementById("review-container");
  review.innerHTML = "<h3>Answer review</h3>";
  questions.forEach((question, index) => {
    const isCorrect = userAnswers[index] === question.answer;
    const item = document.createElement("div");
    item.className = "review-item";
    const chosen = userAnswers[index] === null ? "Not answered" : question.options[userAnswers[index]];
    item.innerHTML = `<strong>${index + 1}. ${question.question}</strong><br>
      Your answer: ${escapeHTML(chosen)}<br>
      Correct answer: <span class="correct">${escapeHTML(question.options[question.answer])}</span><br>
      <span class="${isCorrect ? "correct" : "wrong"}">${isCorrect ? "Correct" : "Incorrect"}</span>`;
    review.appendChild(item);
  });
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" })[char]);
}

function toggleReview() {
  document.getElementById("review-container").classList.toggle("hidden");
}

function resetQuiz() {
  clearInterval(timerInterval);
  currentQuestion = 0;
  userAnswers = Array(questions.length).fill(null);
  timeLeft = 600;
  resultScreen.classList.add("hidden");
  welcomeScreen.classList.remove("hidden");
  nameInput.value = "";
  document.getElementById("review-container").classList.add("hidden");
}
