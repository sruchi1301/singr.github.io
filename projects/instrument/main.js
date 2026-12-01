let keyDisplay = document.querySelector(".key-display");
let clearButton = document.querySelector(".clear-button");
let synth;
let firstKey = true;

let fonts = [
  "Arial, sans-serif",
  "'Courier New', monospace",
  "Georgia, serif",
  "'Times New Roman', serif",
  "Verdana, sans-serif",
  "Impact, sans-serif",
  "'Comic Sans MS', cursive"
];
let fontIndex = 0;

async function playSound(event) {
  if (event.key === " ") {
    event.preventDefault();
  }

  await Tone.start();

  if (!synth) {
    synth = new Tone.FMSynth().toDestination();
  }

  if (firstKey) {
    keyDisplay.textContent = "";
    firstKey = false;
  }

  let key = event.key.toLowerCase();

  if (key.length === 1) {
    keyDisplay.textContent += event.key;

    if (key !== " ") {
      keyDisplay.style.fontFamily = fonts[fontIndex];
      fontIndex = (fontIndex + 1) % fonts.length;
    }
  }

  if (key === " ") {
    synth.triggerRelease();
  }
  else if (key === "a") { synth.triggerAttackRelease("C3", "8n"); }
  else if (key === "b") { synth.triggerAttackRelease("D3", "8n"); }
  else if (key === "c") { synth.triggerAttackRelease("E3", "8n"); }
  else if (key === "d") { synth.triggerAttackRelease("F3", "8n"); }
  else if (key === "e") { synth.triggerAttackRelease("G3", "8n"); }
  else if (key === "f") { synth.triggerAttackRelease("A3", "8n"); }
  else if (key === "g") { synth.triggerAttackRelease("B3", "8n"); }
  else if (key === "h") { synth.triggerAttackRelease("C4", "8n"); }
  else if (key === "i") { synth.triggerAttackRelease("D4", "8n"); }
  else if (key === "j") { synth.triggerAttackRelease("E4", "8n"); }
  else if (key === "k") { synth.triggerAttackRelease("F4", "8n"); }
  else if (key === "l") { synth.triggerAttackRelease("G4", "8n"); }
  else if (key === "m") { synth.triggerAttackRelease("A4", "8n"); }
  else if (key === "n") { synth.triggerAttackRelease("B4", "8n"); }
  else if (key === "o") { synth.triggerAttackRelease("C5", "8n"); }
  else if (key === "p") { synth.triggerAttackRelease("D5", "8n"); }
  else if (key === "q") { synth.triggerAttackRelease("E5", "8n"); }
  else if (key === "r") { synth.triggerAttackRelease("F5", "8n"); }
  else if (key === "s") { synth.triggerAttackRelease("G5", "8n"); }
  else if (key === "t") { synth.triggerAttackRelease("A5", "8n"); }
  else if (key === "u") { synth.triggerAttackRelease("B5", "8n"); }
  else if (key === "v") { synth.triggerAttackRelease("C6", "8n"); }
  else if (key === "w") { synth.triggerAttackRelease("D6", "8n"); }
  else if (key === "x") { synth.triggerAttackRelease("E6", "8n"); }
  else if (key === "y") { synth.triggerAttackRelease("F6", "8n"); }
  else if (key === "z") { synth.triggerAttackRelease("G6", "8n"); }
}

function clearDisplay() {
  keyDisplay.textContent = "type anything. spaces have no sound.";
  keyDisplay.style.fontFamily = "";
  firstKey = true;
  clearButton.blur();
}

document.addEventListener("keydown", playSound);

clearButton.addEventListener("click", clearDisplay);
