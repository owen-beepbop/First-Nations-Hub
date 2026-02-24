const messages = [
  "Your story matters. Keep culture strong.",
  "Every language word is a spark of knowledge.",
  "Connection to Country grows stronger when shared.",
  "Creativity today carries ancestors into tomorrow."
];

const button = document.getElementById("storyBtn");
const message = document.getElementById("message");

button.addEventListener("click", () => {
  const choice = messages[Math.floor(Math.random() * messages.length)];
  message.textContent = choice;
});
