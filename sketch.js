//let rows = 500;
//let collums = 500;
let grid = [];
let cellsize = 1;


function setup() {
  createCanvas(windowWidth, windowHeight);
  background(25);
}

function mouseClicked() {
  x = mouseX;
  y = mouseY;
}


function draw() {
  if(mouseIsPressed){
    r = random(255); // r is a random number between 0 - 255
    g = random(100,200); // g is a random number betwen 100 - 200
    b = random(100); // b is a random number between 0 - 100
    a = random(200,255); 
    fill(r, g, b, a);
    rect(mouseX, mouseY, 55, 50, 20);
  }
}
