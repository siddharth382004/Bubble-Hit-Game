let timer = 60;
let score = 0;
let timerInt;
let hitIndex;

// Generate bubbles
function makeBubbles() {
  let clutter = "";
  for (let i = 0; i < 120; i++) {
    let num = Math.floor(Math.random() * 10);
    clutter += `<div class="bubble">${num}</div>`;
  }
  document.querySelector("#pbottom").innerHTML = clutter;
}

// Timer
function runTimer() {
  timerInt = setInterval(() => {
    if (timer > 0) {
      timer--;
      document.querySelector("#timerval").textContent = timer;
    } else {
      clearInterval(timerInt);
      endGame();
    }
  }, 1000);
}

// Select new hit bubble
function newHit() {
  let bubbles = document.querySelectorAll(".bubble");
  bubbles.forEach(b => b.classList.remove("hit"));
  if (bubbles.length === 0) return;

  let rn = Math.floor(Math.random() * bubbles.length);
  bubbles[rn].classList.add("hit");
  hitIndex = rn;

  // Update Hit value
  document.querySelector("#hitval").textContent = bubbles[rn].textContent;
}

// Click on bubble
document.querySelector("#pbottom").addEventListener("click", function (e) {
  if (e.target.classList.contains("hit")) {
    score++;
    document.querySelector("#scoreval").textContent = score;

    e.target.classList.remove("hit");
    e.target.classList.add("pop");
    setTimeout(() => e.target.remove(), 200);

    newHit();
  }
});

// End Game
function endGame() {
  clearInterval(timerInt);
  document.querySelector("#gameover").style.display = "block";
  document.querySelector("#start").style.display = "none";
  document.querySelector("#pbottom").innerHTML = "";

  document.querySelector("#finalscore").textContent = `Your Score: ${score}`;

  // High score
  let high = localStorage.getItem("highscore") || 0;
  if (score > high) {
    high = score;
    localStorage.setItem("highscore", high);
  }
  document.querySelector("#highscore").textContent = `High Score: ${high}`;
}

// Start / Restart game
function startGame() {
  score = 0;
  timer = 60;
  document.querySelector("#scoreval").textContent = score;
  document.querySelector("#timerval").textContent = timer;
  document.querySelector("#hitval").textContent = "-";
  document.querySelector("#gameover").style.display = "none";
  document.querySelector("#start").style.display = "none";

  makeBubbles();
  newHit();
  runTimer();
}

// Event listeners
document.querySelector("#start").addEventListener("click", startGame);
document.querySelector("#reset").addEventListener("click", startGame);
