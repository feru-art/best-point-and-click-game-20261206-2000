export function drawPaintedRooftop(ctx, state) {
  drawDawnSky(ctx);
  drawFloodedCity(ctx);
  drawRooftopPostOffice(ctx, state);
  drawReturnedLetterBoard(ctx);
  drawMoonseedVine(ctx, state);
  drawMothGate(ctx, state);
  drawSelaMothkeeper(ctx, state);
  drawNaraCourier(ctx, state);
  drawDawnMoths(ctx, state);
}

function drawDawnSky(ctx) {
  const sky = ctx.createLinearGradient(0, 0, 0, 430);
  sky.addColorStop(0, "#7fb2d9");
  sky.addColorStop(0.45, "#f6b37a");
  sky.addColorStop(1, "#ffe3a3");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 1280, 720);

  ctx.fillStyle = "#fff3b0";
  ctx.beginPath();
  ctx.arc(1040, 118, 58, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "rgba(255, 243, 176, 0.35)";
  ctx.beginPath();
  ctx.arc(1040, 118, 96, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "rgba(255,255,255,0.55)";
  drawCloud(ctx, 170, 92, 1.1);
  drawCloud(ctx, 520, 70, 0.8);
  drawCloud(ctx, 820, 150, 0.65);
}

function drawCloud(ctx, x, y, scale) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.beginPath();
  ctx.ellipse(0, 0, 74, 24, 0, 0, Math.PI * 2);
  ctx.ellipse(48, -12, 54, 28, 0, 0, Math.PI * 2);
  ctx.ellipse(-52, -8, 48, 22, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawFloodedCity(ctx) {
  ctx.fillStyle = "#5d7f9e";
  ctx.fillRect(0, 392, 1280, 110);
  ctx.fillStyle = "rgba(255, 227, 163, 0.5)";
  for (let i = 0; i < 18; i += 1) {
    ctx.fillRect(40 + i * 70, 420 + (i % 4) * 13, 34, 4);
  }

  const towers = [
    [28, 300, 86, 130], [150, 338, 64, 92], [250, 282, 92, 148],
    [386, 330, 70, 100], [1010, 318, 78, 112], [1130, 286, 96, 144]
  ];
  for (const [x, y, w, h] of towers) {
    ctx.fillStyle = "#486a86";
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = "#ffd98a";
    for (let row = 0; row < 4; row += 1) {
      for (let col = 0; col < 3; col += 1) {
        if ((row + col) % 2 === 0) ctx.fillRect(x + 12 + col * 22, y + 16 + row * 24, 10, 12);
      }
    }
  }
}

function drawRooftopPostOffice(ctx, state) {
  ctx.fillStyle = "#8a5a2b";
  ctx.fillRect(0, 470, 1280, 250);
  ctx.fillStyle = "#a06a35";
  for (let i = 0; i < 12; i += 1) ctx.fillRect(i * 112, 482 + (i % 2) * 8, 88, 10);

  ctx.fillStyle = "#6b4423";
  ctx.fillRect(58, 318, 236, 162);
  ctx.fillStyle = "#4b2f1a";
  ctx.beginPath();
  ctx.moveTo(38, 324);
  ctx.lineTo(176, 262);
  ctx.lineTo(316, 324);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#fff7e6";
  ctx.font = "700 23px Georgia, serif";
  ctx.fillText("MOONSEED POST", 82, 362);
  ctx.fillStyle = "#ffd98a";
  ctx.fillRect(96, 382, 54, 66);
  ctx.fillRect(190, 382, 54, 66);
  ctx.fillStyle = "#4b2f1a";
  ctx.fillRect(116, 398, 13, 13);
  ctx.fillRect(210, 398, 13, 13);

  if (state.ending) {
    ctx.fillStyle = "rgba(255, 243, 176, 0.2)";
    ctx.fillRect(0, 0, 1280, 720);
  }
}

function drawReturnedLetterBoard(ctx) {
  ctx.fillStyle = "#5a3a20";
  ctx.fillRect(372, 302, 150, 108);
  ctx.fillStyle = "#fff7e6";
  ctx.fillRect(386, 316, 122, 80);
  ctx.fillStyle = "#6b4423";
  ctx.font = "700 17px Georgia, serif";
  ctx.fillText("RETURNED", 406, 342);
  ctx.font = "15px Georgia, serif";
  ctx.fillText("moths follow", 402, 366);
  ctx.fillText("moonseed scent", 398, 386);
  ctx.strokeStyle = "#c98a4b";
  ctx.lineWidth = 4;
  ctx.strokeRect(372, 302, 150, 108);
}

function drawMoonseedVine(ctx, state) {
  ctx.strokeStyle = "#2f7d4f";
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.moveTo(560, 520);
  ctx.bezierCurveTo(540, 430, 610, 390, 590, 310);
  ctx.bezierCurveTo(575, 250, 640, 220, 690, 260);
  ctx.stroke();

  ctx.fillStyle = "#3fa35f";
  const leaves = [[552, 452], [596, 392], [578, 322], [642, 272], [690, 300], [620, 470]];
  for (const [x, y] of leaves) {
    ctx.beginPath();
    ctx.ellipse(x, y, 34, 16, -0.5, 0, Math.PI * 2);
    ctx.fill();
  }

  if (!state.hasMoonseed) {
    const seeds = [[604, 356], [650, 306], [568, 428], [704, 340]];
    for (const [x, y] of seeds) {
      ctx.fillStyle = "#fff3b0";
      ctx.beginPath();
      ctx.arc(x, y, 15, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#c98a4b";
      ctx.beginPath();
      ctx.arc(x - 4, y - 3, 5, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

function drawMothGate(ctx, state) {
  ctx.fillStyle = "#4b2f1a";
  ctx.fillRect(768, 228, 330, 262);
  ctx.fillStyle = state.gateOpen ? "#ffe3a3" : "#7a4b24";
  ctx.fillRect(798, 258, 270, 232);
  ctx.strokeStyle = "#2d1b0e";
  ctx.lineWidth = 8;
  ctx.strokeRect(798, 258, 270, 232);
  ctx.beginPath();
  ctx.moveTo(933, 258);
  ctx.lineTo(933, 490);
  ctx.stroke();

  ctx.fillStyle = state.gateOpen ? "#6b4423" : "#ffd98a";
  ctx.font = "700 24px Georgia, serif";
  ctx.fillText("MOTH GATE", 850, 298);
  ctx.fillStyle = "#2d1b0e";
  ctx.beginPath();
  ctx.arc(933, 386, 24, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(925, 386, 16, 34);

  ctx.fillStyle = state.mothsFed ? "#fff3b0" : "#d8c7a3";
  ctx.beginPath();
  ctx.ellipse(933, 468, 82, 18, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#6b4423";
  ctx.font = "700 15px Georgia, serif";
  ctx.fillText(state.mothsFed ? "moths fed" : "feeder", 898, 474);
}

function drawSelaMothkeeper(ctx, state) {
  const x = 706;
  const y = 414;
  ctx.fillStyle = "#20324a";
  ctx.beginPath();
  ctx.ellipse(x, y + 58, 42, 66, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#f2c49b";
  ctx.beginPath();
  ctx.arc(x, y - 18, 27, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#2d1b0e";
  ctx.beginPath();
  ctx.arc(x, y - 34, 30, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(x + 24, y - 48, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#2d1b0e";
  ctx.beginPath();
  ctx.arc(x - 9, y - 18, 3, 0, Math.PI * 2);
  ctx.arc(x + 9, y - 18, 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#2d1b0e";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(x, y - 8, 8, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();
  ctx.fillStyle = "#1f8a8a";
  ctx.fillRect(x - 38, y + 6, 76, 18);
  ctx.fillRect(x + 24, y + 18, 16, 54);
  ctx.fillStyle = "#ffd98a";
  ctx.beginPath();
  ctx.arc(x + 52, y + 44, 15, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#2d1b0e";
  ctx.lineWidth = 4;
  ctx.strokeRect(x + 40, y + 28, 24, 32);
  if (state.hasBrassKey) {
    ctx.fillStyle = "#fff3b0";
    ctx.beginPath();
    ctx.arc(x - 54, y - 52, 8, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawNaraCourier(ctx, state) {
  const x = state.naraX;
  const y = 430;
  ctx.fillStyle = "#f7c948";
  ctx.beginPath();
  ctx.moveTo(x - 42, y + 78);
  ctx.lineTo(x - 28, y - 12);
  ctx.lineTo(x + 30, y - 12);
  ctx.lineTo(x + 44, y + 78);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#f2c49b";
  ctx.beginPath();
  ctx.arc(x, y - 38, 27, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#2d1b0e";
  ctx.beginPath();
  ctx.arc(x, y - 54, 29, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(x - 30, y - 34, 10, 24, 0.35, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(x - 9, y - 38, 3, 0, Math.PI * 2);
  ctx.arc(x + 9, y - 38, 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#2d1b0e";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(x, y - 28, 8, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();
  ctx.fillStyle = "#8a5a2b";
  ctx.fillRect(x + 28, y + 18, 48, 42);
  ctx.fillStyle = "#fff7e6";
  ctx.fillRect(x + 38, y + 6, 34, 24);
  ctx.strokeStyle = "#c98a4b";
  ctx.lineWidth = 3;
  ctx.strokeRect(x + 38, y + 6, 34, 24);
  ctx.fillStyle = "#20324a";
  ctx.fillRect(x - 30, y + 78, 18, 34);
  ctx.fillRect(x + 14, y + 78, 18, 34);
}

function drawDawnMoths(ctx, state) {
  const moths = state.ending
    ? [[980, 180], [1040, 140], [1100, 200], [920, 230]]
    : [[850, 360], [990, 350], [925, 300]];
  for (const [x, y] of moths) drawMoth(ctx, x, y, state.mothsFed || state.ending ? 1.15 : 0.8);
  if (state.ending) {
    ctx.fillStyle = "#fff7e6";
    ctx.fillRect(1018, 158, 58, 38);
    ctx.strokeStyle = "#c98a4b";
    ctx.lineWidth = 3;
    ctx.strokeRect(1018, 158, 58, 38);
    ctx.beginPath();
    ctx.moveTo(1018, 158);
    ctx.lineTo(1047, 180);
    ctx.lineTo(1076, 158);
    ctx.stroke();
  }
}

function drawMoth(ctx, x, y, scale) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = "rgba(255, 247, 230, 0.92)";
  ctx.beginPath();
  ctx.ellipse(-18, 0, 22, 10, -0.5, 0, Math.PI * 2);
  ctx.ellipse(18, 0, 22, 10, 0.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#6b4423";
  ctx.beginPath();
  ctx.ellipse(0, 0, 7, 16, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}
