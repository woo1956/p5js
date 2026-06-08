/*********************************************
  1. mouse:
    - 마우스 클릭 시 웃음 ON/OFF + 조명 ON/OFF
    - 마우스 포인터 이동 시 눈동자가 마우스 방향을 따라 이동
  2. keyboard: (캔버스 클릭 후 사용 가능)
    - SPACE 키: 어깨 으쓱 + 음표 ON/OFF
    - Q 키: 왼쪽 눈 윙크 ON/OFF
    - W 키: 오른쪽 눈 윙크 ON/OFF
    - S 키: 10초 GIF 저장
***********************************************/
let smiling = false;
let lightOn = false;
let winkL = false;
let winkR = false;
let dancing = false;
let shoulderY = 0;
let shoulderDir = 1;
let noteOffset = 0;
let beamX = 220;
let beamDir = 1;

function setup() {
  createCanvas(600, 400);
}

function draw() {
  background(235, 230, 255);
  fill(215, 210, 240); noStroke();
  rect(0, 280, 600, 120);
  stroke(195, 190, 220); strokeWeight(1.5);
  line(0, 295, 600, 295); line(0, 315, 600, 315);
  line(0, 335, 600, 335); line(0, 355, 600, 355);
  stroke(195, 190, 220); strokeWeight(1);
  line(80, 280, 80, 400); line(180, 280, 180, 400);
  line(300, 280, 300, 400); line(420, 280, 420, 400); line(520, 280, 520, 400);

  if (dancing) {
    noteOffset += 1.5;
    shoulderY += shoulderDir * 1.2;
    if (shoulderY > 10) shoulderDir = -1;
    if (shoulderY < -10) shoulderDir = 1;
  } else {
    shoulderY = 0;
    shoulderDir = 1;
  }

  if (lightOn) {
    beamX += beamDir * 2;
    if (beamX > 350) beamDir = -1;
    if (beamX < 100) beamDir = 1;
    noStroke(); fill(255, 245, 160, 105);
    beginShape();
    vertex(42, 18); vertex(0, 400); vertex(beamX, 400);
    endShape(CLOSE);
    beginShape();
    vertex(558, 18); vertex(600 - beamX, 400); vertex(600, 400);
    endShape(CLOSE);
  }

  stroke(lightOn ? color(80,80,90) : color(60,60,70)); strokeWeight(8);
  line(42, 18, 65, 4);
  fill(lightOn ? color(255,228,80) : color(70,70,80)); noStroke();
  ellipse(42, 18, 18, 18);
  fill(lightOn ? color(255,250,200) : color(50,50,60));
  ellipse(42, 18, 9, 9);
  stroke(lightOn ? color(80,80,90) : color(60,60,70)); strokeWeight(8);
  line(558, 18, 535, 4);
  fill(lightOn ? color(255,228,80) : color(70,70,80)); noStroke();
  ellipse(558, 18, 18, 18);
  fill(lightOn ? color(255,250,200) : color(50,50,60));
  ellipse(558, 18, 9, 9);

  if (dancing) {
    fill(80, 60, 200); noStroke();
    textStyle(NORMAL); textSize(22); textAlign(CENTER);
    text("♪", 185, 260 - (noteOffset % 100));
    text("♫", 158, 260 - ((noteOffset + 33) % 100));
    text("♩", 190, 260 - ((noteOffset + 66) % 100));
    text("♪", 415, 260 - (noteOffset % 100));
    text("♫", 442, 260 - ((noteOffset + 33) % 100));
    text("♩", 410, 260 - ((noteOffset + 66) % 100));
  }

  fill(26, 26, 26); noStroke();
  beginShape();
  vertex(160, 310 + shoulderY); vertex(230, 285 + shoulderY); vertex(300, 280 + shoulderY);
  vertex(370, 285 + shoulderY); vertex(440, 310 + shoulderY); vertex(450, 400); vertex(150, 400);
  endShape(CLOSE);
  beginShape();
  vertex(240, 285 + shoulderY); vertex(270, 295 + shoulderY); vertex(300, 295 + shoulderY);
  vertex(360, 285 + shoulderY); vertex(340, 308 + shoulderY); vertex(300, 312 + shoulderY); vertex(260, 308 + shoulderY);
  endShape(CLOSE);
  fill(139, 26, 26);
  textAlign(CENTER); textStyle(BOLD); textSize(32);
  text("USA", 300, 358);

  fill(245, 230, 208); noStroke();
  rect(272, 268 + shoulderY, 56, 35, 6);
  ellipse(300, 210, 180, 200);

  fill(42, 30, 18); noStroke();
  beginShape();
  curveVertex(205, 208); curveVertex(205, 208);
  curveVertex(195, 175); curveVertex(198, 148);
  curveVertex(220, 108); curveVertex(245, 92);
  curveVertex(300, 80);  curveVertex(355, 92);
  curveVertex(380, 108); curveVertex(402, 148);
  curveVertex(405, 175); curveVertex(395, 208);
  curveVertex(375, 185); curveVertex(348, 178);
  curveVertex(300, 173); curveVertex(252, 178);
  curveVertex(225, 185); curveVertex(205, 208);
  curveVertex(205, 208);
  endShape(CLOSE);

  fill(245, 230, 208);
  ellipse(288, 160, 30, 28); ellipse(312, 160, 30, 28);
  beginShape();
  curveVertex(274, 164); curveVertex(274, 164);
  curveVertex(280, 178); curveVertex(300, 190);
  curveVertex(320, 178); curveVertex(326, 164);
  curveVertex(313, 172); curveVertex(300, 174);
  curveVertex(287, 172); curveVertex(274, 164);
  curveVertex(274, 164);
  endShape(CLOSE);

  noFill(); stroke(42, 30, 18); strokeWeight(8);
  arc(300, 210, 180, 200, PI + 0.65, TWO_PI - 0.65);
  noFill(); stroke(42, 42, 42); strokeWeight(3);
  ellipse(300, 210, 180, 200);

  noStroke(); fill(255, 181, 181, 128);
  ellipse(248, 242, 40, 24); ellipse(352, 242, 40, 24);

  stroke(42, 30, 18); strokeWeight(4.5); noFill();
  if (winkL) { arc(265, 196, 34, 10, PI+0.4, TWO_PI-0.4);
  } else { arc(265, 192, 34, 14, PI+0.4, TWO_PI-0.4); }
  if (winkR) { arc(335, 196, 34, 10, PI+0.4, TWO_PI-0.4);
  } else { arc(335, 192, 34, 14, PI+0.4, TWO_PI-0.4); }

  let ex = constrain((mouseX - 300) / 30, -3, 3);
  let ey = constrain((mouseY - 210) / 30, -3, 3);

  if (winkL) {
    fill(245, 230, 208); noStroke(); ellipse(265, 213, 22, 26);
    stroke(26, 15, 8); strokeWeight(3); noFill();
    arc(265, 213, 20, 14, PI + 0.2, TWO_PI - 0.2);
  } else {
    fill(26, 15, 8); noStroke(); ellipse(265, 213, 18, 24);
    fill(255); ellipse(265 + ex, 210 + ey, 7, 7);
  }
  if (winkR) {
    fill(245, 230, 208); noStroke(); ellipse(335, 213, 22, 26);
    stroke(26, 15, 8); strokeWeight(3); noFill();
    arc(335, 213, 20, 14, PI + 0.2, TWO_PI - 0.2);
  } else {
    fill(26, 15, 8); noStroke(); ellipse(335, 213, 18, 24);
    fill(255); ellipse(335 + ex, 210 + ey, 7, 7);
  }

  stroke(42, 42, 42); strokeWeight(3); noFill();
  line(297, 227, 295, 248); line(295, 248, 306, 248);

  noFill(); stroke(42, 42, 42); strokeWeight(2.5);
  if (smiling) { arc(300, 260, 52, 44, 0.1, PI - 0.1);
  } else { arc(300, 264, 36, 28, 0.25, PI - 0.25); }

  fill(245, 230, 208); noStroke();
  ellipse(300, 180, 30, 30);

  fill(100, 90, 140); noStroke();
  textStyle(NORMAL); textSize(11); textAlign(LEFT);
  text("클릭: 웃음+조명  |  SPACE: 어깨으쓱  |  Q: 왼윙크  |  W: 오른윙크  |  S: GIF저장", 10, 395);
}

function mousePressed() {
  smiling = !smiling;
  lightOn = !lightOn;
}

function keyPressed() {
  if (key == ' ') {
    dancing = !dancing;
    if (!dancing) noteOffset = 0;
  }
  if (key == 'q' || key == 'Q') winkL = !winkL;
  if (key == 'w' || key == 'W') winkR = !winkR;
  if (key == 's' || key == 'S') saveGif('caricature', 8);
}
