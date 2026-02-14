const playButton = document.getElementById("playButton");
const statusText = document.getElementById("statusText");
const confetti = document.querySelector(".confetti");

const messages = [
  "Sending you 1000 kisses...",
  "Warming up the stardust...",
  "Folding love notes into the sky...",
  "Almost ready. Close your eyes...",
  "There. That’s all my love for you."
];

const colors = ["#ff6aa2", "#ff9bd7", "#6df2ff", "#ffd166", "#cdb4ff"];

const createConfetti = () => {
  confetti.innerHTML = "";
  const count = 120;

  for (let i = 0; i < count; i += 1) {
    const piece = document.createElement("span");
    const size = Math.random() * 8 + 6;
    const left = Math.random() * 100;
    const delay = Math.random() * 1.5;
    const duration = Math.random() * 2.5 + 3.5;
    const color = colors[Math.floor(Math.random() * colors.length)];

    piece.style.left = `${left}vw`;
    piece.style.width = `${size}px`;
    piece.style.height = `${size + 4}px`;
    piece.style.background = color;
    piece.style.animationDuration = `${duration}s`;
    piece.style.animationDelay = `${delay}s`;

    confetti.appendChild(piece);
  }

  confetti.classList.add("active");
};

const cycleMessages = () => {
  let index = 0;
  statusText.textContent = messages[index];

  const intervalId = setInterval(() => {
    index += 1;
    statusText.textContent = messages[index];

    if (index === messages.length - 1) {
      clearInterval(intervalId);
    }
  }, 1200);
};

playButton.addEventListener("click", () => {
  playButton.disabled = true;
  playButton.textContent = "Magic activated ✨";
  cycleMessages();
  createConfetti();

  setTimeout(() => {
    confetti.classList.remove("active");
    playButton.disabled = false;
    playButton.textContent = "Press for magic ✨";
    statusText.textContent = "Love, always.";
  }, 7000);
});
