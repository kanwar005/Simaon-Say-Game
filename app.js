let gameSeq = [];
let userseq = [];

let h2 = document.querySelector("h2");

let btns = ["red" , "blue" , "green" , "yellow"];

let started = false;
let level = 0;

// 🎮 Start game function
function startGame() {
    if (!started) {
        console.log("game started");
        started = true;
        level = 0;
        gameSeq = [];
        levelUp();
    }
}

// 🎮 Restart game function
function restartGame() {
    reset();      // reset all values
    startGame();  // start again
}

// Event listeners for start & restart buttons
document.querySelector(".btn-start").addEventListener("click", startGame);
document.querySelector(".btn-restart").addEventListener("click", restartGame);

// Still allow keypress start (optional)
document.addEventListener("keypress", startGame);

function btnflash(btn) {
    btn.classList.add("flash");
    setTimeout( function () {
        btn.classList.remove("flash");
    }, 200)
}

function levelUp() {
    userseq = [];
    level++;
    h2.innerText = `level ${level}`;

    let randIdx = Math.floor(Math.random()*4);
    let randColor = btns[randIdx];
    let randBtn = document.querySelector(`.${randColor}`);
    gameSeq.push(randColor);
    console.log(gameSeq);
    btnflash(randBtn);

}

function checkAns(idx) {
    if(userseq[idx] === gameSeq[idx]) {
        if(userseq.length == gameSeq.length) {
            setTimeout(levelUp, 1000);
        }
    } else {
        h2.innerHTML = `Game Over! Your Score was <b>${level}</b> <br/> Press restart for new game`;
        document.querySelector("body").style.background = "red";
        setTimeout(function () {
            document.querySelector("body").style.background = "radial-gradient(circle, rgba(238, 174, 202, 1) 0%, rgba(148, 187, 233, 1) 100%)";
        } , 150)
        reset();
    }
}

function btnPress() {
    let btn = this;
    console.log(btn);
    btnflash(btn);

    userColor = btn.getAttribute("id");
    userseq.push(userColor);

    checkAns(userseq.length-1);
}

let allBtns = document.querySelectorAll(".btn");
for(btn of allBtns) {
    btn.addEventListener("click" , btnPress);
} 

function reset() {
    started = false;
    gameSeq = [];
    userseq = [];
    level = 0;
}

