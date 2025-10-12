//let rows = 500;
//let collums = 500;
let grid = [];
let cellsize = 1;
let movementX = 0;
let movementY = 0;
let interval = 5000;
let rectangleAmount = 0;
let borders = true;
let Xoffset;
let Yoffset;
let gravitySlider;
let growthSlider;
let fertilitySlider;
let plantAmount = 0;

function setup() {
  growthSlider = createSlider(0, 255, 0);
  growthSlider.position(10, 30);
  growthSlider.size(80);
  gravitySlider = createSlider(0, 255, 0);
  gravitySlider.position(10, 10);
  gravitySlider.size(80);
  createCanvas(windowWidth, windowHeight);
  background(25);
}

function mouseClicked() {
  movementX = 0;
  movementY = 0;
  movementX = mouseX;
  movementY = mouseY;
  rectangleAmount += random(1,5)-plantAmount;
  if(rectangleAmount < 0 ){
    rectangleAmount = 1
  }
  console.log(rectangleAmount);
  plantAmount++;

}




function draw() {
  gravity = -gravitySlider.value() * 0.125;
  growth = -growthSlider.value() * 0.125;

 // translate(movementX, movementY);
 let rectangle = createRectangle();
  r = random(255); // r is a random number between 0 - 255
  g = random(100,200); // g is a random number betwen 100 - 200
  b = random(100); // b is a random number between 0 - 100
  a = random(200,255); 
  Yoffset = growth-gravity;

 /* if(!borders){
    noStroke();
  }*/
  rectMode(CENTER);
  fill(r, g, b, a);
  for(let i = 0; i < rectangleAmount; i++){
      rect(movementX, movementY, 55, 50, 20);
      movementX = random(-10, 10)+movementX;
      movementY = random(-10, 10)+movementY+Yoffset;
  }
}

function createRectangle() {
  let rectangle = {
    x: random(20,380),
    y: random(20,380),
    size: random(20,75),
    lifespan: random(255,300),
    color: color(random(255), random(255), random(255)),
  };
  
  return rectangle;
}

function toggleBorders(){
  borders = !borders;
  if(!borders){
    noStroke();
  } else{
    stroke();
  }
}

