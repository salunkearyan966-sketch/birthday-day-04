const quizData = [

{
question: "What's your favorite season? 🌸",
options: ["Spring", "Winter", "Monsoon", "Summer"]
},

{
question: "Coffee or Tea? ☕",
options: ["Coffee", "Tea"]
},

{
question: "Chess or Singing? 🎶",
options: ["Chess", "Singing"]
},

{
question: "Whats our favorite Day? 🎉",
options: ["Csmt Vala", "first Time Auto Vala", "First Date", "Everyday Being with each other"]
},

{
question: "Choose one word that describes your Arshiii ✨",
options: ["Shrees Kidoo", "Shrees safe Place", "Shrees Best Friend", "Shrees everything"]
}

];

let currentQuestion = 0;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const progressBar = document.getElementById("progressBar");
const resultBox = document.getElementById("resultBox");
const quizBox = document.getElementById("quizBox");

function loadQuestion() {

const q = quizData[currentQuestion];

questionEl.innerHTML = q.question;

optionsEl.innerHTML = "";

q.options.forEach(option => {

const button = document.createElement("button");

button.innerText = option;

button.classList.add("option-btn");

button.onclick = nextQuestion;

optionsEl.appendChild(button);

});

updateProgress();

}

function nextQuestion() {

currentQuestion++;

if(currentQuestion < quizData.length){

loadQuestion();

}
else{

quizBox.style.display = "none";

resultBox.style.display = "block";

progressBar.style.width = "100%";

createConfetti();

}

}

function updateProgress(){

let progress =
(currentQuestion / quizData.length) * 100;

progressBar.style.width = progress + "%";

}

function createConfetti(){

for(let i=0;i<80;i++){

const confetti =
document.createElement("div");

confetti.innerHTML = ["🎉","❤️","🌸","✨"][Math.floor(Math.random()*4)];

confetti.style.position = "fixed";

confetti.style.left =
Math.random()*100 + "vw";

confetti.style.top = "-20px";

confetti.style.fontSize =
Math.random()*20 + 15 + "px";

confetti.style.animation =
`fall ${Math.random()*3+3}s linear forwards`;

document.body.appendChild(confetti);

setTimeout(() => {
confetti.remove();
},6000);

}

}

const style = document.createElement("style");

style.innerHTML = `
@keyframes fall{
to{
transform:translateY(110vh) rotate(360deg);
opacity:0;
}
}
`;

document.head.appendChild(style);

loadQuestion();