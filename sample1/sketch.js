function setup() {
  createCanvas(600, 400);
  noLoop();
}

function draw() {
  background(15, 20, 40); // 우주 배경

  // 별들 배치
  stroke(255);
  strokeWeight(2);
  point(50, 50); point(100, 80); point(150, 30); point(200, 110);
  point(250, 60); point(300, 150); point(350, 40); point(400, 100);
  point(450, 20); point(500, 130); point(550, 70);
  point(80, 250); point(130, 280); point(180, 230); point(230, 310);
  point(280, 260); point(330, 350); point(380, 240); point(430, 300);
  point(480, 220); point(530, 330); point(580, 270);

  // 궤도
  noFill();
  stroke(70, 80, 100);
  strokeWeight(1);
  ellipse(300, 200, 150, 80);  // 수성
  ellipse(300, 200, 200, 100); // 금성
  ellipse(300, 200, 250, 120); // 지구
  ellipse(300, 200, 300, 140); // 화성
  ellipse(300, 200, 400, 200); // 목성
  ellipse(300, 200, 500, 250); // 토성
  ellipse(300, 200, 600, 300); // 천왕성
  ellipse(300, 200, 700, 350); // 해왕성

  // 태양
  noStroke();
  fill(180, 30, 0);
  circle(300, 200, 110);
  // 불꽃 조각들
  fill(255, 100, 0);
  triangle(300, 140, 310, 160, 290, 160);
  triangle(300, 260, 310, 240, 290, 240);
  triangle(240, 200, 260, 190, 260, 210);
  triangle(360, 200, 340, 190, 340, 210);
  triangle(255, 155, 275, 165, 265, 175);
  triangle(345, 155, 325, 165, 335, 175);
  triangle(255, 245, 275, 235, 265, 225);
  triangle(345, 245, 325, 235, 335, 225);
  fill(255, 60, 0);  circle(300, 200, 85);
  fill(255, 150, 0); circle(300, 200, 75);
  fill(255, 230, 0); circle(300, 200, 60);

  // 행성
  fill(150, 150, 150); circle(300 - 60, 200 - 25, 10); // 수성
  fill(255, 204, 0);   circle(300 - 45, 200 - 45, 15); // 금성

  // 지구
  fill(0, 150, 255); circle(300 - 80, 200 - 45, 18);
  fill(50, 200, 50);
  quad(300-87, 200-45, 300-87, 200-50, 300-83, 200-50, 300-85, 200-46);
  rect(300 - 76, 200 - 46, 4, 4);
  triangle(300-88, 200-39, 300-77, 200-39, 300-80, 200-42);

  fill(200, 50, 50); circle(300 + 123, 200 + 40, 14); // 화성

  // 목성
  fill(220, 150, 80); circle(300 + 160, 200 + 60, 45);
  noFill(); stroke(150, 100, 50); strokeWeight(2);
  ellipse(300 + 160, 200 + 60, 65, 20);

  // 토성
  noStroke(); fill(240, 210, 140); circle(300 + 190, 200 + 80, 35);
  noFill(); stroke(200, 180, 130); strokeWeight(3);
  ellipse(300 + 190, 200 + 80, 80, 25);

  // 천왕성 / 해왕성
  noStroke(); fill(100, 255, 220); circle(300 + 150, 200 + 130, 16);
  fill(50, 100, 255); circle(300 + 270, 200 + 110, 18);

  // 혜성
  stroke(255, 255, 0); strokeWeight(2);
  line(550, 50, 580, 70);
  line(550, 50, 575, 65);
  noStroke(); fill(255, 255, 0); circle(550, 50, 10);

  // 메테오
  let meteorHeadX = 80;
  let meteorHeadY = 80;
  let meteorRadius = 15;
  noStroke();
  fill(200, 50, 0);
  quad(meteorHeadX, meteorHeadY, 50, 60, 30, 80, 50, 100);
  fill(255, 120, 0);
  quad(meteorHeadX, meteorHeadY, 65, 75, 55, 80, 65, 85);
  fill(255, 150, 0); circle(meteorHeadX, meteorHeadY, meteorRadius + 6);
  fill(100, 50, 20); circle(meteorHeadX, meteorHeadY, meteorRadius);
  fill(255, 204, 0); circle(meteorHeadX - 3, meteorHeadY + 2, 5);
  fill(255, 200, 50);
  circle(50, 65, 4); circle(40, 85, 3); circle(65, 90, 5);
}
