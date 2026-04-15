//hanzhe zhong
//hzhon003@gold.ac.uk
//33799185
//04/10/2026

let video, hands, camera;
let handOpenness = 0; // Palm openness degree, from 0 closed to 1 fully open
let handPresent = false; 
let isHandsTogether = false; 
let dots = [];
const NUM_DOTS = 1000; 

let currentScale = 100;
const SKEW_VAL = 1;
const FOCUS_VAL = 1.588;
const STEPS_VAL = 100;
const ELLIPSE_STEPS_VAL = 70;

const retroColors = [
  '#FF0000', '#00A2FF', '#FFCC00', '#00CC00', '#FF6600', '#FF00FF', '#FFFFFF'
];//Imitate the color scheme of Super Mario.

function setup() {
  createCanvas(windowWidth, windowHeight);
  
  video = createCapture(VIDEO);
  video.size(600, 600); 
  video.hide(); 
  
  hands = new Hands({
    locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`
  });//MediaPipe
  
  hands.setOptions({
    maxNumHands: 2, 
    modelComplexity: 1,
    minDetectionConfidence: 0.6,
    minTrackingConfidence: 0.6
  });
  hands.onResults(onHandResults);

  camera = new Camera(video.elt, {
    onFrame: async () => { await hands.send({image: video.elt}); },
    width: 600, height: 600
  });
  camera.start();

  for (let i = 0; i < NUM_DOTS; i++) {
    dots.push({
      x: random(width),             
      y: random(height),            
      size: random(3.0, 8.0),       
      rate: random(0.002, 0.005),   
      phase: random(TWO_PI)         
    });
  }
}

function draw() {
  background(255);

  let speedMultiplier = handPresent ? map(handOpenness, 0, 1, 1, 20, true) : 1;

  push();
  strokeWeight(3.5); 
  noFill();
  translate(width / 2, height / 2);
  scale(width / 300); 

  let smoothTime = frameCount * 0.005 * speedMultiplier;
  let randomTime = frameCount * 0.001 * speedMultiplier;
  let smoothWave = sin(smoothTime); 
  let baseGridSize = map(smoothWave, -1, 1, 18, 25);//map range
  let randomWave = noise(randomTime);
  let jitter = map(randomWave, 0, 1, -1, 1);
  //Combine them together and ensure that the result is an integer and does not exceed the limit.
  let finalSize = baseGridSize + jitter;
  finalSize = round(finalSize); // Convert to integer
  let grid_size = constrain(finalSize, 18, 25); 

  let seedWave = sin(randomTime);
  let seed = round(map(seedWave, -1, 1, 0, 100));

  let grid_step = 300 / grid_size;
  let flashDelay = floor(map(handOpenness, 0, 1, 30, 3, true)); 
  let globalTimeStep = floor(frameCount / flashDelay);

  for (let y = 0; y < grid_size; y++) {
    for (let x = 0; x < grid_size; x++) {
      let o = customRandom(x, y, seed, 0, 0);
      drawTile(x, y, o, grid_step, 10, 0, 1, 300, globalTimeStep);
    }
  }
  pop(); 

  let t = millis(); 
  noStroke();
  for (let d of dots) {
    let blink = (sin(t * d.rate + d.phase) + 1) / 2;
    if (blink > 0.02) {
      fill(0, blink * 255);
      circle(d.x, d.y, d.size); 
    }
  }

  let ellipseAlpha = isHandsTogether ? 255 : map(handOpenness, 0.1, 0.9, 0, 255, true);

  if (ellipseAlpha > 0) {
    push();
    translate(width / 2, height / 2);
    
    currentScale = isHandsTogether ? currentScale + 5 : 100;

    stroke(0, ellipseAlpha); 
    strokeWeight(1); 
    noFill();

    for (let i = 0; i < STEPS_VAL; i++) {
      drawEllipse(
        ELLIPSE_STEPS_VAL,
        (1 - SKEW_VAL) * currentScale * sin(i),
        (1 + SKEW_VAL) * currentScale * cos(i),
        FOCUS_VAL * i, 0, 0
      );
    }
    pop();
  }

  let blackHoleSize = map(currentScale, 400, 1000, 0, 1500, true);
  
  if (blackHoleSize > 0) {
    push();
    translate(width / 2, height / 2);
    fill(0);
    noStroke();
    
    beginShape();
    for (let angle = 0; angle < TWO_PI; angle += 0.05) {
      let n = noise(cos(angle) * 8, sin(angle) * 8, frameCount * 0.08);
      let r = blackHoleSize * map(n, 0, 1, 0.1, 2.5); 
      vertex(r * cos(angle), r * sin(angle));
    }
    endShape(CLOSE);
    pop();
  }
}

function drawEllipse(steps, a, b, theta, x_center, y_center) {
  let t = TWO_PI / steps; 
  beginShape();
  for (let i = 0; i <= steps; i++) {
    let baseY = x_center + a * cos(theta) * cos(t * i) - b * sin(theta) * sin(t * i);
    let baseX = y_center + a * sin(theta) * cos(t * i) + b * cos(theta) * sin(t * i);
    
    let jitterX = map(noise(baseX * 0.05, baseY * 0.05, frameCount * 0.02), 0, 1, -4, 4);
    let jitterY = map(noise(baseX * 0.05 + 100, baseY * 0.05 + 100, frameCount * 0.02), 0, 1, -4, 4);
    
    vertex(baseX + jitterX, baseY + jitterY);
  }
  endShape();
}
//Hand-to-hand interaction - Finger calculation
function drawTile(x, y, orientation, grid_step, precision, rotation, line_count, canvas_size, timeStep) {
  const angle = floor(orientation * 2) * HALF_PI + QUARTER_PI;
  const r = rotation * QUARTER_PI;
  const cx = -canvas_size / 2 + x * grid_step + grid_step / 2;
  const cy = -canvas_size / 2 + y * grid_step + grid_step / 2;
  const dx = rotX(cx, cy, r);
  const dy = rotY(cx, cy, r);
  const count = floor(line_count / 2);
  const stepSize = HALF_PI / precision;
  const gridStepSqrt2 = grid_step / sqrt(2);

  for (let o = -count; o <= count; o++) {
    const ro = grid_step / 2 * (1 + o / 10);
    for (let s = 0; s < 2; s++) {
      const ox = dx + cos(angle + r + s * PI) * gridStepSqrt2;
      const oy = dy + sin(angle + r + s * PI) * gridStepSqrt2;
      
      let prevX, prevY;
      let segmentIndex = 0; 
      
      for (let a = 0; a < HALF_PI + stepSize / 2; a += stepSize) {
        const bx = ox + cos(a + r + angle + s * PI + 3 * QUARTER_PI) * ro;
        const by = oy + sin(a + r + angle + s * PI + 3 * QUARTER_PI) * ro;
        
        if (prevX !== undefined) {
          let randomHash = abs(sin(x * 12.989 + y * 78.233 + segmentIndex * 39.11 + timeStep) * 43758.545);
          stroke(retroColors[floor(randomHash) % retroColors.length]);
          line(prevX, prevY, bx, by);
          segmentIndex++;
        }
        prevX = bx;
        prevY = by;
      }
    }
  }
}

function onHandResults(results) {
  if (results.multiHandLandmarks && results.multiHandLandmarks.length > 0) {
    handPresent = true;
    let hand1 = results.multiHandLandmarks[0]; 
    let totalDist = [4, 8, 12, 16, 20].reduce((acc, idx) => 
      acc + dist(hand1[0].x * width, hand1[0].y * height, hand1[idx].x * width, hand1[idx].y * height), 0
    );
    handOpenness = map(totalDist, 200, 1100, 0, 1, true);

    if (results.multiHandLandmarks.length >= 2) {
      let palm1 = hand1[9], palm2 = results.multiHandLandmarks[1][9];
      isHandsTogether = dist(palm1.x * width, palm1.y * height, palm2.x * width, palm2.y * height) < 120;
    } else {
      isHandsTogether = false; 
    }
  } else {
    handPresent = isHandsTogether = false;
    handOpenness = 0;
  }
}

function rotX(x, y, a) { return cos(a) * x - sin(a) * y; }
function rotY(x, y, a) { return sin(a) * x + cos(a) * y; }

function customRandom(x, y, seed, x_rand, y_rand) {
  if (x_rand > 0 || y_rand > 0) return ((seed + 1) * (x * x_rand + y * y_rand)) / 1000;
  if (seed === 0) return random();
  let rng = new RNG(seed + x + y * 1000);
  for (let skip = 0; skip < 100; skip++) rng.nextFloat();
  return rng.nextFloat();
}

class RNG {
  constructor(t) {
    this.m = 2147483648; this.a = 1103515245; this.c = 12345;
    this.state = t || floor(random() * (this.m - 1));
  }
  nextFloat() {
    this.state = (this.a * this.state + this.c) % this.m;
    return this.state / (this.m - 1);
  }
}