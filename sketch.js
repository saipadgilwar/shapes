function setup() {
  createCanvas(400, 400);
}

function draw() {
  background(240);

  // circle
  ellipse(100, 100, 80, 80); // (x, y, width, height)

  // rectangle
  rect(200, 80, 100, 60); // (x, y, width, height)

  // triangle
  triangle(150, 300, 250, 200, 300, 350); // (x1,y1, x2,y2, x3,y3)
}
