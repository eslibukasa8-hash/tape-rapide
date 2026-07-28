// =============================
// LISTE DES MOTS
// =============================

const words = [
    "ordinateur",
    "clavier",
    "javascript",
    "internet",
    "programmation",
    "developpement",
    "ecole",
    "congo",
    "souris",
    "reseau",
    "serveur",
    "application",
    "python",
    "html",
    "css",
    "react",
    "logiciel",
    "algorithme",
    "telephone",
    "innovation"
];

// =============================
// ELEMENTS HTML
// =============================

const word = document.getElementById("word");
const input = document.getElementById("input");

const time = document.getElementById("time");
const score = document.getElementById("score");
const wpm = document.getElementById("wpm");

const progressBar = document.getElementById("progressBar");

const restartButton = document.querySelector("button");

// =============================
// VARIABLES
// =============================

const GAME_TIME = 60;

let timeLeft = GAME_TIME;
let scoreValue = 0;
let timer = null;
let started = false;

let currentWord = "";
let availableWords = [...words];

// =============================
// MOT ALEATOIRE
// =============================

function nextWord(){

    if(availableWords.length===0){

        availableWords=[...words];

    }

    const index=Math.floor(Math.random()*availableWords.length);

    currentWord=availableWords[index];

    availableWords.splice(index,1);

    word.innerHTML="";

    currentWord.split("").forEach(letter=>{

        const span=document.createElement("span");

        span.innerText=letter;

        word.appendChild(span);

    });

}

// =============================
// DEMARRER
// =============================

function startGame(){

    if(started) return;

    started = true;

    timer = setInterval(updateTimer,1000);

}

// =============================
// TIMER
// =============================

function updateTimer(){

    if(timeLeft<=0){

        finishGame();

        return;

    }

    timeLeft--;

    time.textContent = timeLeft;

    progressBar.style.width = (timeLeft/GAME_TIME)*100 + "%";

    updateWPM();

}

// =============================
// WPM
// =============================

function updateWPM(){

    const elapsed = GAME_TIME - timeLeft;

    if(elapsed===0){

        wpm.textContent = 0;

        return;

    }

    const result = Math.round(scoreValue/(elapsed/60));

    wpm.textContent = result;

}

// =============================
// SAISIE
// =============================

input.addEventListener("input", handleTyping);

function handleTyping(){

    if(!started){

        startGame();

    }

    const typed=input.value;

    const letters=document.querySelectorAll("#word span");

    let completed=true;

    letters.forEach((letter,index)=>{

        const char=typed[index];

        letter.classList.remove("correct","incorrect","current");

        if(char==null){

            completed=false;

            if(index===typed.length){

                letter.classList.add("current");

            }

        }

        else if(char===letter.innerText){

            letter.classList.add("correct");

        }

        else{

            letter.classList.add("incorrect");

            completed=false;

        }

    });

    if(typed===currentWord){

        scoreValue++;

        score.textContent=scoreValue;

        input.value="";

        nextWord();

    }

}

// =============================
// FIN
// =============================

function finishGame(){

    clearInterval(timer);

    input.disabled=true;

    alert(
`Temps écoulé !

Score : ${scoreValue}

WPM : ${wpm.textContent}`
    );

}

// =============================
// REJOUER
// =============================

function restart(){

    clearInterval(timer);

    started=false;

    timeLeft=GAME_TIME;

    scoreValue=0;

    time.textContent=GAME_TIME;

    score.textContent=0;

    wpm.textContent=0;

    progressBar.style.width="100%";

    input.disabled=false;

    input.value="";

    availableWords=[...words];

    nextWord();

    input.focus();

}

restartButton.addEventListener("click",restart);

// =============================
// INITIALISATION
// =============================

nextWord();

input.focus();