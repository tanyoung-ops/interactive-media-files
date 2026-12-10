// disclaimer: some concepts here were not taught in class, i followed a tutorial onlineand can provide the link to that!

(function () {
  console.log("Running JS!");

  const restart = document.getElementById("restart");
  const timerElement = document.getElementById("timer");
  const gameOverContainer = document.getElementById("gameOverContainer");
  const gameOverMessage = document.querySelector(".gameOver");

  let timerStarted = false;
  let clickedCards = [];
  let matchedCards = 0;

  const images = [...Array(2)].flatMap(() => [
    "images/icon1-GAME.png",
    "images/icon2-GAME.png",
    "images/icon3-GAME.png",
    "images/icon4-GAME.png",
    "images/icon5-GAME.png",
    "images/icon6-GAME.png",
    "images/icon7-GAME.png",
    "images/icon8-GAME.png",
  ]);

  const flipSound = new Audio("audio/flipcard.mp3");
  const matchSound = new Audio("audio/match.mp3");

  const cards = document.querySelectorAll(".card");

  let timer;
  let timeLeft = 60;

  function setupCards() {
    const shuffledImages = [...images].sort(() => 0.5 - Math.random());
    cards.forEach((card, index) => {
      card.classList.remove("flipped");
      card.dataset.image = shuffledImages[index];
      card.querySelector(".card-front").innerHTML =
        `<img src="${shuffledImages[index]}" alt="card icon">`;
    });
  }

  restart.addEventListener("click", restartGame);

  function startTimer() {
    timer = setInterval(() => {
      timeLeft--;
      const minutes = Math.floor(timeLeft / 60);
      const seconds = timeLeft % 60;
      timerElement.innerHTML = `Time remaining: ${minutes}:${
        seconds < 10 ? "0" : ""
      }${seconds}`;

      if (timeLeft <= 0) {
        clearInterval(timer);
        endGame(false);
      }
    }, 1000);
  }

  function restartGame() {
    gameOverContainer.classList.remove("show");
    timeLeft = 60;
    timerElement.textContent = "Time remaining: 1:00";
    clearInterval(timer);
    timerStarted = false;
    clickedCards = [];
    matchedCards = 0;
    setupCards();
  }

  function endGame(isWin) {
    gameOverMessage.textContent = isWin
      ? "Congratulations! You actually won :D!"
      : "Womp Womp...you have failed :(";
    gameOverMessage.style.color = isWin ? "green" : "red";
    gameOverContainer.classList.add("show");
  }

  setupCards();

  cards.forEach((card) => {
    card.addEventListener("click", () => {
      // this prevents users from clicking already flipped cards
      if (card.classList.contains("flipped") || clickedCards.length === 2)
        return;

      if (!timerStarted) {
        startTimer();
        timerStarted = true;
      }

      flipSound.play();
      flipSound.currentTime = 0;

      card.classList.add("flipped");
      clickedCards.push(card);

      if (clickedCards.length === 2) {
        if (clickedCards[0].dataset.image === clickedCards[1].dataset.image) {
          matchSound.play();
          matchSound.currentTime = 0;
          clickedCards = [];
          matchedCards += 2;
          if (matchedCards === cards.length) {
            clearInterval(timer);
            endGame(true);
          }
        } else {
          setTimeout(() => {
            clickedCards.forEach((c) => c.classList.remove("flipped"));
            clickedCards = [];
          }, 1000);
        }
      }
    });
  });
})();
