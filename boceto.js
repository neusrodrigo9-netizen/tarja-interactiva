// Sesión 2 — boceto en blanco
// PASO 4: pega aquí el código de tu sketch exportado desde editor.p5js.org
// (o escribe tu propio setup/draw desde cero).
// Ejemplo mínimo (coméntalo al pegar el tuyo):
/*
function setup(){
  const cont = document.getElementById('contenedor-p5');
  // Si no quieres usar contenedor, basta con createCanvas(600,400);
  const ancho = 600;
  const alto  = 400;
  const lienzo = createCanvas(ancho, alto);
  // lienzo.parent('contenedor-p5'); // usa esta línea si quieres insertar el canvas en el div
  background(240);
}

function draw(){
  ellipse(mouseX, mouseY, 30, 30);
}
*/



function setup(){
  const contenedor = document.getElementById('contenedor-p5');
  const ancho = Math.min(contenedor.clientWidth - 12, 560);
  const alto  = Math.min(contenedor.clientHeight - 12, 380);
  const lienzo = createCanvas(ancho, alto);
  lienzo.parent('contenedor-p5');
  background(30, 35, 45);
  noStroke();
  textAlign(CENTER, CENTER);
  textSize(18);
  textFont('Courier');
  lienzo.parent('contenedor-p5')
}
function draw() {
  background(240);

  // La redonda sigue al cursor
  fill(colorActual);
  ellipse(mouseX, mouseY, 60, 60);
}

function draw(){
  if (borrarFondo) background(30, 35, 45, 25);

  const colores = paletas[indicePaleta % paletas.length];
  const t = millis() * 0.001;
  const radio = tamano + 10 * sin(t*2.1);
  const x = mouseX + 50 * sin(t*1.7);
  const y = mouseY + 50 * cos(t*1.3);

  fill(color(colores[int((t*2 + frameCount*0.01)%colores.length)]));
  circle(x, y, radio);

  fill(255, 220);

}

function mousePressed(){
  indicePaleta++;
    usarVerde = !usarVerde;

  if (usarVerde) {
    colorActual = color(20, 80, 20);
  } else {
    colorActual = color(150, 0, 0); 
  }
}


function keyPressed(){
  if (key.toLowerCase() === 'b') borrarFondo = !borrarFondo;
}

function mouseWheel(evento){
  tamano = constrain(tamano - evento.delta * 0.01, 5, 60);
}

function windowResized(){
  const contenedor = document.getElementById('contenedor-p5');
  const ancho = Math.min(contenedor.clientWidth - 12, 560);
  const alto  = Math.min(contenedor.clientHeight - 12, 380);
  resizeCanvas(ancho, alto);
}


let colorActual;
let usarVerde = true;

function setup() {
  const lienzo = createCanvas(600, 400);
  lienzo.parent('contenedor-p5');
  background(240);
  noStroke();

 
  colorActual = color(20, 80, 20); 
}

function draw() {
  if (mouseIsPressed) {
    fill(colorActual);
    ellipse(mouseX, mouseY, 20, 20);
  }


  noFill();
  stroke(0);
  strokeWeight(1);
  ellipse(mouseX, mouseY, 20, 20);
}

function mousePressed() {

  usarVerde = !usarVerde;

  if (usarVerde) {
    colorActual = color(20, 80, 20);
  } else {
    colorActual = color(150, 0, 0); 
  }
}

function keyPressed() {

  if (key === 'b' || key === 'B') {
    background(240);
  }
}
