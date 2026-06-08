function setup() {
  createCanvas(600, 400);
  noLoop();
}

function draw() {
  background(240, 244, 255);

  // 바닥
  fill(232, 234, 240); noStroke();
  rect(0, 280, 600, 120);

  // 몸통 USA 저지
  fill(26, 26, 26); noStroke();
  beginShape();
  vertex(160,310); vertex(230,285); vertex(300,280);
  vertex(370,285); vertex(440,310); vertex(450,400); vertex(150,400);
  endShape(CLOSE);
  beginShape();
  vertex(240,285); vertex(270,295); vertex(300,295);
  vertex(360,285); vertex(340,308); vertex(300,312); vertex(260,308);
  endShape(CLOSE);
  fill(139,26,26); textAlign(CENTER); textStyle(BOLD); textSize(32);
  text("USA", 300, 358);

  // 목
  fill(245,230,208); noStroke();
  rect(272, 268, 56, 35, 6);

  // 귀 (얼굴보다 먼저)
  fill(235,218,192); stroke(180,140,110); strokeWeight(2);
  ellipse(207, 218, 22, 32);
  ellipse(393, 218, 22, 32);

  // 얼굴
  fill(245,230,208); noStroke();
  ellipse(300, 210, 180, 200);

  // 머리카락
  fill(42,30,18); noStroke();
  beginShape();
  curveVertex(210, 210); curveVertex(210, 210);
  curveVertex(200, 170); curveVertex(202, 140);
  curveVertex(220, 105); curveVertex(250, 88);
  curveVertex(300, 82);
  curveVertex(350, 88);  curveVertex(380, 105);
  curveVertex(398, 140); curveVertex(400, 170);
  curveVertex(390, 210); curveVertex(372, 190);
  curveVertex(342, 178); curveVertex(300, 174);
  curveVertex(258, 178); curveVertex(228, 190);
  curveVertex(210, 210); curveVertex(210, 210);
  endShape(CLOSE);

  // 얼굴 외곽선
  noFill(); stroke(42,42,42); strokeWeight(3);
  ellipse(300, 210, 180, 200);

  // 볼 홍조
  noStroke(); fill(255,181,181,120);
  ellipse(248, 242, 40, 24); ellipse(352, 242, 40, 24);

  // 눈썹
  stroke(42,30,18); strokeWeight(4.5); noFill();
  arc(265, 192, 34, 14, PI+0.4, TWO_PI-0.4);
  arc(335, 192, 34, 14, PI+0.4, TWO_PI-0.4);

  // 눈
  fill(26,15,8); noStroke();
  ellipse(265, 213, 18, 24); ellipse(335, 213, 18, 24);
  fill(255);
  ellipse(268, 209, 6, 6); ellipse(338, 209, 6, 6);

  // 코
  stroke(42,42,42); strokeWeight(3); noFill();
  line(297, 227, 295, 248); line(295, 248, 306, 248);

  // 입
  noFill(); stroke(42,42,42); strokeWeight(2.5);
  arc(300, 264, 36, 28, 0.25, PI-0.25);
}
