let video = document.getElementById("video");
let output = document.getElementById("output");

async function startCamera() {
  let stream = await navigator.mediaDevices.getUserMedia({
    video: { facingMode: "environment" }
  });
  video.srcObject = stream;
}

function analyze() {
  // fake AI (since no backend on GitHub Pages)
  
  let options = [
    "Path clear. Keep forward.",
    "Obstacle ahead. Move right.",
    "Obstacle left. Keep forward.",
    "Path blocked. Stop."
  ];

  let result = options[Math.floor(Math.random() * options.length)];

  output.innerText = result;

  // voice
  let speech = new SpeechSynthesisUtterance(result);
  speechSynthesis.speak(speech);
}