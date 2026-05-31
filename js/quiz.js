const quizData = [

{
  question:
  "Which language is used for web styling?",

  answers:[
    "HTML",
    "Python",
    "CSS",
    "C++"
  ],

  correct:2
},

{
  question:
  "JavaScript is mainly used for?",

  answers:[
    "Database",
    "Interactivity",
    "Hardware",
    "Styling"
  ],

  correct:1
},

{
  question:
  "Which is used for AI & ML?",

  answers:[
    "Python",
    "CSS",
    "HTML",
    "PHP"
  ],

  correct:0
},

{
  question:
  "Which company created React?",

  answers:[
    "Google",
    "Apple",
    "Meta",
    "Tesla"
  ],

  correct:2
},

{
  question:
  "What does HTML stand for?",

  answers:[
    "Hyper Text Markup Language",
    "Home Tool Markup Language",
    "Hyperlinks Text Mark",
    "HighText Machine Language"
  ],

  correct:0
}

];

/* ELEMENTS */

const question =
document.getElementById("question");

const answers =
document.getElementById("answers");

const scoreValue =
document.getElementById("scoreValue");

const questionNumber =
document.getElementById("questionNumber");

const nextBtn =
document.getElementById("nextBtn");

const timer =
document.getElementById("timer");

const resultSection =
document.querySelector(".result-section");

const finalScore =
document.getElementById("finalScore");

/* VARIABLES */

let currentQuestion = 0;

let score = 0;

let selected = null;

let timeLeft = 15;

let interval;

/* LOAD QUESTION */

function loadQuestion(){

  resetState();

  questionNumber.innerText =
  currentQuestion + 1;

  const q =
  quizData[currentQuestion];

  question.innerText =
  q.question;

  q.answers.forEach((answer,index)=>{

    const button =
    document.createElement("button");

    button.innerText =
    answer;

    button.classList.add("answer-btn");

    button.addEventListener("click",()=>{

      selected = index;

      document
      .querySelectorAll(".answer-btn")
      .forEach(btn=>{

        btn.classList.remove("selected");

      });

      button.classList.add("selected");

      nextBtn.style.display =
      "block";

    });

    answers.appendChild(button);

  });

  startTimer();

}

/* TIMER */

function startTimer(){

  timeLeft = 15;

  timer.innerText =
  timeLeft;

  interval = setInterval(()=>{

    timeLeft--;

    timer.innerText =
    timeLeft;

    if(timeLeft === 0){

      clearInterval(interval);

      nextQuestion();

    }

  },1000);

}

/* RESET */

function resetState(){

  clearInterval(interval);

  answers.innerHTML = "";

  nextBtn.style.display =
  "none";

}

/* NEXT BUTTON */

nextBtn.addEventListener("click",()=>{

  nextQuestion();

});

/* NEXT QUESTION */

function nextQuestion(){

  clearInterval(interval);

  if(

    selected !== null &&

    selected ===
    quizData[currentQuestion].correct

  ){

    score++;

    scoreValue.innerText =
    score;

  }

  currentQuestion++;

  selected = null;

  if(currentQuestion < quizData.length){

    loadQuestion();

  }

  else{

    showResult();

  }

}

/* RESULT */

function showResult(){

  document.querySelector(".quiz-container")
  .style.display = "none";

  document.querySelector(".quiz-hero")
  .style.display = "none";

  resultSection.style.display =
  "flex";

  finalScore.innerText =
  score;

}

/* RESTART */

function restartQuiz(){

  location.reload();

}

/* START */

loadQuestion();