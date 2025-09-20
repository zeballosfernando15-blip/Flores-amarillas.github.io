// Sincronizar las letras con la canción
var audio = document.querySelector("audio");
var lyrics = document.querySelector("#lyrics");

// Array de objetos que contiene cada línea y su tiempo de aparición en segundos
var lyricsData = [
  { text: "At the time", time: 515 },
  { text: "The whisper of birds", time: 518 },
  { text: "Lonely before the sun cried", time: 527 },
  { text: "Fell from the sky", time: 532 },
  { text: "Like water drops", time: 533 },
  { text: "Where I'm now? I don't know why", time: 541 },
  { text: "Nice butterflies in my hands", time: 547 },
  { text: "Too much light for twilight", time: 554 },
  { text: "In the mood for the flowers love", time: 559 },
  { text: "That vision", time: 567 },
  { text: "Really strong, blew my mind", time: 572 },
  { text: "Silence Let me see what it was", time: 578 },
  { text: "I only want to live in clouds", time: 583 },
  { text: "Where I'm now? I don't know why", time: 591 },
  { text: "Nice butterflies in my hands", time: 597 },
  { text: "Too much light for twilight", time: 604 },
  { text: "In the mood for the flowers love", time: 608 },
  { text: "At the time", time: 644 },
  { text: "The whisper of birds", time: 648 },
  { text: "Lonely before the sun cried", time: 653 },
  { text: "Fell from the sky", time: 658 },
  { text: "Like water drops", time: 664 },
  { text: "Where I'm now? I don't know why", time: 669 },
  { text: "Nice butterflies in my hands", time: 676 },
  { text: "Too much light for twilight", time: 683 },
  { text: "In the mood for the flowers", time: 688 },
  { text: "Love.", time: 640 },
];

// Animar las letras
function updateLyrics() {
  var time = Math.floor(audio.currentTime);
  var currentLine = lyricsData.find(
    (line) => time >= line.time && time < line.time + 6
  );

  if (currentLine) {
    // Calcula la opacidad basada en el tiempo en la línea actual
    var fadeInDuration = 0.1; // Duración del efecto de aparición en segundos
    var opacity = Math.min(1, (time - currentLine.time) / fadeInDuration);

    // Aplica el efecto de aparición
    lyrics.style.opacity = opacity;
    lyrics.innerHTML = currentLine.text;
  } else {
    // Restablece la opacidad y el contenido si no hay una línea actual
    lyrics.style.opacity = 0;
    lyrics.innerHTML = "";
  }
}

setInterval(updateLyrics, 1000);

//funcion titulo
// Función para ocultar el título después de 216 segundos
function ocultarTitulo() {
  var titulo = document.querySelector(".titulo");
  titulo.style.animation =
    "fadeOut 3s ease-in-out forwards"; /* Duración y función de temporización de la desaparición */
  setTimeout(function () {
    titulo.style.display = "none";
  }, 3000); // Espera 3 segundos antes de ocultar completamente
}

// Llama a la función después de 216 segundos (216,000 milisegundos)
setTimeout(ocultarTitulo, 216000);