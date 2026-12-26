const maroon = "#64192e";
const duration = 6500;
const bismillah = "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ";
const arabicFont = '69px "Amiri Quran"';

const paper = new Path2D("M-248 -260 Q-218 -270 -211 -303 H211 Q218 -270 248 -260 V260 Q218 270 211 303 H-211 Q-218 270 -248 260 Z");
const frame = new Path2D("M0 -281 H-194 Q-202 -251 -225 -245 V245 Q-202 251 -194 281 H194 Q202 251 225 245 V-245 Q202 -251 194 -281 Z");
const cornerLines = new Path2D("M0 62 C0 22 28 2 71 0 M4 49 C15 38 23 38 38 38 M14 31 C13 19 20 12 30 9 M30 17 C42 20 53 15 60 7");
const cornerLeaves = new Path2D("M14 31 Q6 20 16 10 Q22 23 14 31 Z M32 17 Q31 6 42 3 Q43 12 32 17 Z M36 38 Q43 30 52 37 Q43 42 36 38 Z M10 45 Q4 38 9 30 Q15 36 10 45 Z");
const lozenge = new Path2D("M0 -14 Q3 -3 14 0 Q3 3 0 14 Q-3 3 -14 0 Q-3 -3 0 -14 Z");
const ribbon = new Path2D("M-510 -284 C-309 -391 -140 -240 15 -96 C158 39 276 267 523 231 L506 307 C259 346 112 116 -30 -37 C-167 -184 -299 -274 -481 -218 Z");
const ribbonEdge = new Path2D("M-501 -271 C-309 -378 -140 -229 15 -84 C158 51 276 280 521 243 M-483 -231 C-299 -287 -167 -194 -30 -48 C112 105 259 333 509 293");

function ease(value) {
  const fraction = Math.max(0, Math.min(1, value));
  return fraction * fraction * (3 - 2 * fraction);
}

function lightAlong(context, phase, spread) {
  const shine = -230 + phase * 460;
  const gradient = context.createLinearGradient(shine - spread, -140, shine + spread, 140);
  gradient.addColorStop(0, "#b78124");
  gradient.addColorStop(.35, "#d7a949");
  gradient.addColorStop(.5, "#fff0b4");
  gradient.addColorStop(.68, "#e2b85e");
  gradient.addColorStop(1, "#c08a2a");
  return gradient;
}

function drawSetting(context, width, height, time) {
  const backdrop = context.createRadialGradient(-95, -130, 25, 0, 10, Math.hypot(width, height) / 2);
  backdrop.addColorStop(0, "#ffffff");
  backdrop.addColorStop(.6, "#fcf9f1");
  backdrop.addColorStop(1, "#f3e8d5");
  context.fillStyle = backdrop;
  context.fillRect(-width / 2, -height / 2, width, height);

  context.save();
  context.translate(0, (1 - ease(time / 1.4)) * 35);
  const fabric = context.createLinearGradient(-170, -240, 168, 270);
  fabric.addColorStop(0, "#781f38");
  fabric.addColorStop(.2, "#541125");
  fabric.addColorStop(.48, "#7d2940");
  fabric.addColorStop(.72, "#61162c");
  fabric.addColorStop(1, "#8c344b");
  context.shadowColor = "#43201244";
  context.shadowBlur = 16;
  context.shadowOffsetY = 9;
  context.fillStyle = fabric;
  context.fill(ribbon);
  context.shadowColor = "transparent";
  context.strokeStyle = "#f4d58b99";
  context.lineWidth = .9;
  context.stroke(ribbonEdge);
  context.restore();
}

function drawCard(context, time) {
  const ivory = context.createLinearGradient(-225, -270, 245, 300);
  ivory.addColorStop(0, "#fffefa");
  ivory.addColorStop(.43, "#ffffff");
  ivory.addColorStop(1, "#fcf6e9");
  context.fillStyle = ivory;
  context.shadowColor = "#4e282635";
  context.shadowBlur = 30;
  context.shadowOffsetY = 17;
  context.fill(paper);
  context.shadowColor = "transparent";
  context.strokeStyle = "#dfcaa1";
  context.lineWidth = .85;
  context.stroke(paper);

  context.save();
  context.clip(paper);
  context.fillStyle = "#aa864e";
  context.globalAlpha = .09;
  for (let fleck = 0; fleck < 420; fleck += 1) {
    const x = (fleck * 131.27) % 500 - 250;
    const y = (fleck * 73.11) % 610 - 305;
    context.fillRect(x, y, fleck % 11 === 0 ? 1.2 : .55, .6);
  }
  context.restore();

  context.save();
  context.translate(0, 1.6);
  context.strokeStyle = "#b879312f";
  context.lineWidth = 2;
  context.stroke(frame);
  context.restore();

  const foil = lightAlong(context, ease((time - .9) / 3.5), 125);
  const trace = ease((time - .2) / 2);
  context.strokeStyle = foil;
  context.lineWidth = 1.65;
  context.lineDashOffset = 2060 * (1 - trace);
  context.setLineDash([2060, 2060]);
  context.stroke(frame);
  context.setLineDash([]);
  context.save();
  context.globalAlpha = .55 * trace;
  context.scale(.965, .967);
  context.lineWidth = .65;
  context.stroke(frame);
  context.restore();

  context.globalAlpha = ease((time - .8) / 1.1);
  context.strokeStyle = foil;
  context.fillStyle = foil;
  for (const [horizontal, vertical] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) {
    context.save();
    context.translate(202 * horizontal, 257 * vertical);
    context.scale(-horizontal, -vertical);
    context.lineWidth = 1;
    context.stroke(cornerLines);
    context.fill(cornerLeaves);
    context.restore();
  }

  for (const y of [-161, 156]) {
    context.save();
    context.translate(0, y);
    context.beginPath();
    context.moveTo(-54, 0);
    context.lineTo(-20, 0);
    context.moveTo(20, 0);
    context.lineTo(54, 0);
    context.lineWidth = .8;
    context.stroke();
    context.fill(lozenge);
    context.restore();
  }
  context.globalAlpha = 1;
}

function drawCoverTitle(context) {
  context.fillStyle = maroon;
  context.font = "600 10px Arial";
  context.letterSpacing = "3px";
  context.fillText("TOGETHER WITH OUR FAMILIES", 0, -50);
  context.letterSpacing = "0px";
  context.font = "49px Georgia";
  context.fillText("Ammar & Khaula", 0, 16, 390);
}

function drawBismillah(context, time) {
  const settle = ease((time - 1.25) / 1.35);
  context.save();
  context.globalAlpha = settle;
  context.translate(0, (1 - settle) * 16);
  context.direction = "rtl";
  context.font = arabicFont;
  const lettering = context.createLinearGradient(0, -46, 0, 58);
  lettering.addColorStop(0, "#80314a");
  lettering.addColorStop(.45, maroon);
  lettering.addColorStop(1, "#4c1123");
  context.fillStyle = lettering;
  context.shadowColor = "#cfa35d34";
  context.shadowOffsetY = 2;
  context.shadowBlur = 3;
  context.fillText(bismillah, 0, 10, 405);
  context.restore();
}

function drawMarch(context, elapsed, cover = false) {
  const time = Math.min(elapsed, duration) / 1000;
  const { width, height } = context.canvas;
  const scale = Math.min(width / 590, height / 745);
  context.clearRect(0, 0, width, height);
  context.save();
  context.translate(width / 2, height / 2);
  context.scale(scale, scale);
  context.textAlign = "center";
  context.textBaseline = "middle";
  drawSetting(context, width / scale, height / scale, time);

  const arrives = ease(time / 1.15);
  context.translate(0, (1 - arrives) * 28);
  context.rotate((1 - arrives) * -.035);
  const cardScale = .94 + arrives * .06;
  context.scale(cardScale, cardScale);
  drawCard(context, time);
  if (cover) drawCoverTitle(context);
  else drawBismillah(context, time);
  context.restore();
}

export { arabicFont, bismillah, drawMarch, duration };
