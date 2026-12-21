const topics = [
  "If you could delete one meeting type forever, which one goes and why?",
  "What is one skill schools rarely teach that matters most at work?",
  "Does AI make public speaking better or less authentic?",
  "Explain how to stay calm on stage in 30 seconds.",
  "Describe one mistake that made you a better communicator."
];

const topicText = document.getElementById("topic-text");
const timerEl = document.getElementById("timer");
const startBtn = document.getElementById("start-btn");
const resetBtn = document.getElementById("reset-btn");
const topicBtn = document.getElementById("topic-btn");

let seconds = 30;
let intervalId = null;

function renderTimer() {
  timerEl.textContent = `00:${String(seconds).padStart(2, "0")}`;
}

function pickTopic() {
  const random = topics[Math.floor(Math.random() * topics.length)];
  topicText.textContent = `"${random}"`;
}

function stopTimer() {
  clearInterval(intervalId);
  intervalId = null;
  startBtn.textContent = "Start";
}

startBtn.addEventListener("click", () => {
  if (intervalId) {
    stopTimer();
    return;
  }
  if (seconds === 0) seconds = 30;
  startBtn.textContent = "Pause";
  intervalId = setInterval(() => {
    seconds -= 1;
    renderTimer();
    if (seconds <= 0) {
      seconds = 0;
      renderTimer();
      stopTimer();
    }
  }, 1000);
});

resetBtn.addEventListener("click", () => {
  stopTimer();
  seconds = 30;
  renderTimer();
});

topicBtn.addEventListener("click", pickTopic);

pickTopic();
