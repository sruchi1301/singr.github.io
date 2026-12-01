var keyDisplay = document.querySelector(".key-display");
var synth;
var fontIndex = 0;

var fonts = [
  "Arial, sans-serif",
  "Georgia, serif",
  "'Courier New', monospace",
  "'Times New Roman', serif",
  "Verdana, sans-serif",
  "'Trebuchet MS', sans-serif",
  "Impact, sans-serif",
  "'Comic Sans MS', cursive"
];

var notes = {
  a: "C3", b: "D3", c: "E3", d: "F3", e: "G3", f: "A3", g: "B3",
  h: "C4", i: "D4", j: "E4", k: "F4", l: "G4", m: "A4", n: "B4",
  o: "C5", p: "D5", q: "E5", r: "F5", s: "G5", t: "A5", u: "B5",
  v: "C6", w: "D6", x: "E6", y: "F6", z: "G6"
};

async function playSound(event) {
  var key = event.key.toLowerCase();

  if (!notes[key]) {
    return;
  }

  await Tone.start();

  if (!synth) {
    synth = new Tone.MonoSynth().toDestination();
  }

  keyDisplay.textContent = key;

  keyDisplay.style.fontFamily = fonts[fontIndex];
  fontIndex = (fontIndex + 1) % fonts.length;

  synth.triggerAttackRelease(notes[key], "8n");

  document.body.classList.add("flash");
  setTimeout(function() {
    document.body.classList.remove("flash");
  }, 150);
}

document.addEventListener("keydown", playSound);
