let videoGato;
let mic;
let videoCargado = false; // Nueva variable de seguridad
let umbral = 0.02; 

function setup() {
  createCanvas(windowWidth, windowHeight);
  textAlign(CENTER, CENTER);
  textSize(24);
  fill(255);

  // Intentamos cargar el video.
  // IMPORTANTE: Asegúrate de que el archivo esté AL LADO de sketch.js
  videoGato = createVideo('gato.mp4', cuandoElVideoCargue);
  videoGato.hide(); 

  mic = new p5.AudioIn();
  mic.start();
}

// Esta función solo se ejecuta si el video se encuentra y carga bien
function cuandoElVideoCargue() {
  console.log("¡Video encontrado y cargado!");
  videoCargado = true;
  videoGato.setLoop(true); // Bucle infinito
  videoGato.volume(0);     // Silencio (ayuda a que los navegadores no lo bloqueen)
}

function draw() {
  background(0);

  // 1. Si el video NO ha cargado (Error 404 o cargando), mostramos aviso
  if (!videoCargado) {
    text("CARGANDO VIDEO...", width/2, height/2);
    text("Si esto tarda, revisa el nombre del archivo", width/2, height/2 + 40);
    return; // Detenemos el código aquí para evitar errores
  }

  // 2. Si ya cargó, dibujamos el video
  image(videoGato, 0, 0, width, height);

  // 3. Lógica del micrófono
  let vol = mic.getLevel();
  
  // Solo intentamos play/pause si el video está listo
  if (vol > umbral) {
    videoGato.play();
  } else {
    videoGato.pause();
  }
}

function mousePressed() {
  userStartAudio(); // Necesario para activar el micrófono
  if (videoCargado) {
    videoGato.play();
    videoGato.pause(); // Pequeño "empujón" para despertar el video
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}