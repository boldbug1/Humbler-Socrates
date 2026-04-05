const input = document.getElementById("powerInput");
const button = document.getElementById("generateBtn");
const output = document.getElementById("output");

function generateQuote(power) {
  return `If ${power} is your power, what are you without it? — Socrates`;
}

function speak(text) {
  // stop any ongoing speech
  speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);

  // optional tuning
  utterance.rate = 1;
  utterance.pitch = 1;

  speechSynthesis.speak(utterance);
}

function handleGenerate() {
  const power = input.value.trim();

  if (!power) {
    output.textContent = "Enter a power.";
    return;
  }

  const quote = generateQuote(power);
  output.textContent = quote;

  speak(quote);
}

// button click
button.addEventListener("click", handleGenerate);

// enter key support
input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    handleGenerate();
  }
});