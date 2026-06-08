// 과제 4 - 추상화에 시간에 따른 움직임 넣기
// 20211678 김우석

function setup() {
  createCanvas(600, 400);
  // saveGif 제거 (웹 배포용)
}

function draw() {
  background(15, 20, 40); // 우주 배경
  let t = frameCount * 0.01;

  // 별들: sin으로 깜빡임 + random() 으로 가끔 순간 반짝임
  let stars = [
    [50,50],[100,80],[150,30],[200,110],[250,60],[300,150],[350,40],[400,100],
    [450,20],[500,130],[550,70],[80,250],[130,280],[180,230],[230,310],
    [280,260],[330,350],[380,240],[430,300],[480,220],[530,330],[580,270]
  ];
  for (let s of stars) {
    let brightness = map(sin(frameCount * 0.04 + s[0] * 0.3 + s[1] * 0.1), -1, 1, 120, 255);
    let sw = map(sin(frameCount * 0.06 + s[0] * 0.2), -1, 1, 1, 2.5);
    if (random() > 0.997) brightness = 255;
    stroke(brightness);
    strokeWeight(sw);
    point(s[0], s[1]);
  }

  // 궤도
  noFill();
  stroke(70, 80, 100);
  strokeWeight(1);
  ellipse(300, 200, 150, 80);
  ellipse(300, 200, 200, 100);
  ellipse(300, 200, 250, 120);
  ellipse(300, 200, 300, 140);
  ellipse(300, 200, 400, 200);
  ellipse(300, 200, 500, 250);
  ellipse(300, 200, 600, 300);
  ellipse(300, 200, 700, 350);

  // 태양 코로나 글로우
  noStroke();
  let pulse = sin(frameCount * 0.05) * 5;
  for (let i = 6; i > 0; i--) {
    fill(255, 100, 0, i * 8);
    circle(300, 200, 120 + i * 22 + pulse);
  }

  // 태양 바깥 열기
  let sunR = map(sin(frameCount * 0.04), -1, 1, 155, 205);
  fill(sunR, 30, 0);
  circle(300, 200, 110 + pulse);

  // 태양 불꽃: colorMode(HSB)
  colorMode(HSB, 360, 100, 100, 100);
  let fr = frameCount * 0.03;
  for (let i = 0; i < 8; i++) {
    let a = fr + (PI * 2 / 8) * i;
    let hue = (frameCount * 1.5 + i * 4) % 36;
    fill(hue, 100, 100, 95);
    let tipX = 300 + 57 * cos(a);
    let tipY = 200 + 57 * sin(a);
    let b1X  = 300 + 42 * cos(a + 0.26);
    let b1Y  = 200 + 42 * sin(a + 0.26);
    let b2X  = 300 + 42 * cos(a - 0.26);
    let b2Y  = 200 + 42 * sin(a - 0.26);
    triangle(tipX, tipY, b1X, b1Y, b2X, b2Y);
  }
  colorMode(RGB, 255);

  // 태양 본체: lerpColor()
  let lerpAmt = map(sin(frameCount * 0.04), -1, 1, 0, 1);
  fill(lerpColor(color(255, 55, 0), color(210, 30, 0), lerpAmt));
  circle(300, 200, 85 + pulse * 0.5);
  fill(lerpColor(color(255, 140, 0), color(255, 195, 40), lerpAmt));
  circle(300, 200, 75 + pulse * 0.3);
  fill(lerpColor(color(255, 220, 0), color(255, 245, 90), lerpAmt));
  circle(300, 200, 60 + pulse * 0.2);

  // 행성 공전
  noStroke();

  // 수성
  let mercA = t * 4.0;
  fill(150, 150, 150);
  circle(300 + 75 * cos(mercA), 200 + 40 * sin(mercA), 10);

  // 금성 - 색상 변화
  let venA = t * 3.0;
  let venX = 300 + 100 * cos(venA);
  let venY = 200 + 50 * sin(venA);
  let venG = map(sin(frameCount * 0.05), -1, 1, 170, 220);
  fill(255, venG, 0);
  circle(venX, venY, 15);

  // 지구 + 달
  let earA = t * 2.0;
  let earX = 300 + 125 * cos(earA);
  let earY = 200 + 60 * sin(earA);
  fill(0, 150, 255);
  circle(earX, earY, 18);
  fill(50, 200, 50);
  quad(earX-7, earY, earX-7, earY-5, earX-3, earY-5, earX-5, earY-1);
  rect(earX+1, earY-1, 4, 4);
  triangle(earX-8, earY+6, earX+3, earY+6, earX, earY+3);
  let moonA = t * 12.0;
  fill(200, 200, 210);
  circle(earX + 15 * cos(moonA), earY + 8 * sin(moonA), 5);

  // 화성
  let marA = t * 1.5;
  fill(200, 50, 50);
  circle(300 + 150 * cos(marA), 200 + 70 * sin(marA), 14);

  // 목성
  let jupA = t * 0.8;
  let jupX = 300 + 200 * cos(jupA);
  let jupY = 200 + 100 * sin(jupA);
  fill(220, 150, 80);
  circle(jupX, jupY, 45);
  noFill(); stroke(150, 100, 50); strokeWeight(2);
  ellipse(jupX, jupY, 65, 20);

  // 토성
  noStroke();
  let satA = t * 0.5;
  let satX = 300 + 250 * cos(satA);
  let satY = 200 + 125 * sin(satA);
  fill(240, 210, 140);
  circle(satX, satY, 35);
  noFill(); stroke(200, 180, 130); strokeWeight(3);
  ellipse(satX, satY, 80, 25);

  // 천왕성 - 색상 변화
  noStroke();
  let uraA = t * 0.35;
  let uraX = 300 + 300 * cos(uraA);
  let uraY = 200 + 150 * sin(uraA);
  let uraG = map(sin(frameCount * 0.03), -1, 1, 200, 255);
  fill(100, uraG, 220);
  circle(uraX, uraY, 16);

  // 해왕성
  let nepA = t * 0.25;
  fill(50, 100, 255);
  circle(300 + 350 * cos(nepA), 200 + 175 * sin(nepA), 18);

  // 혜성: colorMode(HSB) 무지개 꼬리
  let cometX = 600 - (frameCount * 1.0) % 800;
  let cometY = 50 + sin(frameCount * 0.02) * 15;
  colorMode(HSB, 360, 100, 100, 100);
  let cometHue = (frameCount * 2) % 360;
  stroke(cometHue, 75, 100, 90);
  strokeWeight(2);
  line(cometX, cometY, cometX + 35, cometY - 5);
  line(cometX, cometY, cometX + 35, cometY + 5);
  noStroke();
  fill(cometHue, 60, 100, 100);
  circle(cometX, cometY, 10);
  colorMode(RGB, 255);

  // 메테오: millis() 기반 이동
  let metProgress = (millis() * 0.08) % 750;
  let metX = metProgress - 50;
  let metY = 80 + (metProgress * 0.1);
  noStroke();
  fill(200, 50, 0);
  quad(metX, metY, metX-30, metY-20, metX-50, metY, metX-30, metY+20);
  fill(255, 120, 0);
  quad(metX, metY, metX-15, metY-5, metX-25, metY, metX-15, metY+5);
  fill(255, 150, 0); circle(metX, metY, 21);
  fill(100, 50, 20); circle(metX, metY, 15);
  fill(255, 204, 0); circle(metX-3, metY+2, 5);
  fill(255, 200, 50);
  circle(metX-30, metY-15, 4);
  circle(metX-40, metY+5, 3);
  circle(metX-15, metY+10, 5);
}
