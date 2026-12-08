// The paper-cut scenes of "The Last Light at Gannet Rock". Wide frame: 1920x1080. The engine is giay/may.js; the layers are
// listed in anh.js. Built like quan-tuyet-giay-en/canh.js: every scene moves (entrances, talking puppets, rain, lightning,
// lantern light, the lighthouse beam). The four clean screw holes and the line in Dr Fenn's log are drawn by code because the
// solution rests on them. Captions sit at about 900 to 1040 px.
const PLATES = ["pl-dao", "pl-dinh-thap", "pl-cau-thang", "pl-khung-cua", "pl-nha-thuyen", "pl-nha", "pl-vach-da", "pl-kho-luoi"];
const CUTS = ["pc-dong-ho", "pc-chot", "pc-so", "pc-vit", "pc-cuon-day", "pc-mu", "pg-vance", "pg-tom", "pg-eliza", "pg-rees", "pg-fenn"];
// which way the generated pieces face, found by looking at them: 1 means the piece faces left (or the viewer) as generated
const LEFT = { vance: 1, tom: 1, eliza: 1, rees: 1, fenn: 1 };
const RED = "#c8402f", NIGHT = "#0b1020";
// where the lamp sits in pl-dao on the 1920x1080 frame (after `back` enlarges it), found by looking at the plate
const LAMP = [962, 87];

// some plates came back as a sheet of paper with a pale border, so they are enlarged more to hide it
const ZOOM = { "pl-dao": 1.22 };
const back = (name, t, total) => { const z = ZOOM[name] || 1.16; out.save(); out.translate(960, 540); out.scale(z, z); out.translate(-960, -540); plate(name, t, total, 0.5); out.restore(); };
function paper(color) { out.save(); out.fillStyle = color; out.fillRect(0, 0, OW, OH); out.restore(); }
function cam(t, fn, { from = 1, rate = 0.02, cx = 960, cy = 540, dx = 0 } = {}) {
  const k = from + rate * t;
  out.save(); out.translate(cx + dx * t, cy); out.scale(k, k); out.translate(-cx, -cy); fn(); out.restore();
}
function dark(a) { if (a <= 0) return; out.save(); out.globalAlpha = Math.min(1, a); out.fillStyle = NIGHT; out.fillRect(0, 0, OW, OH); out.restore(); }
const speaker = (line) => (window.CUT[window.SHOT_N].lines[line] || {}).who;
function nameTag(line, v, x = 60, y = 90) { const who = speaker(line); if (who) tag(who.toUpperCase(), x, y, -0.02, pop(0, v), 40); }
function piece(name, x, y, w, t, { right = 0, bob = 4, alpha = 1, enter = 0, talk = 0 } = {}) {
  const slide = enter * (1 - sm(0, 0.9, t)), rock = talk ? 0.022 * Math.sin(t * 9) : 0.006 * Math.sin(t * 1.3);
  const hopY = talk ? -6 * Math.abs(Math.sin(t * 9)) : 0;
  P(name, x + slide, y + bob * Math.sin(t * 1.5) + hopY, w, { flip: (LEFT[name.slice(3)] === 1) === !!right, alpha, rot: rock, shadow: 1 });
}
function glow(x, y, r, t, { color = "255,200,110", a = 0.45, speed = 1 } = {}) {
  const f = 1 + 0.1 * Math.sin(t * 13 * speed) + 0.06 * Math.sin(t * 29 * speed + 1);
  const g = out.createRadialGradient(x, y, 0, x, y, r * f);
  g.addColorStop(0, `rgba(${color},${a})`); g.addColorStop(1, `rgba(${color},0)`);
  out.save(); out.globalCompositeOperation = "lighter"; out.fillStyle = g; out.fillRect(x - r * 1.2, y - r * 1.2, r * 2.4, r * 2.4); out.restore();
}
// slanted rain streaks; `a` 0 stops it, indoors it is drawn faint as rain on the glass
function rain(t, a = 1, wind = 0.35) {
  if (a <= 0) return;
  out.save(); out.strokeStyle = "#c9d6ea"; out.lineCap = "round";
  for (let i = 0; i < 220; i++) {
    const s = 0.6 + rnd(i, 3), len = 30 + 40 * s;
    const y = (rnd(i, 2) * 1300 + t * 1400 * s) % 1300 - 110, x = (rnd(i, 1) * 2400 + y * wind) % 2400 - 240;
    out.globalAlpha = a * (0.25 + 0.4 * rnd(i, 4)); out.lineWidth = 1.5 + 1.5 * s;
    out.beginPath(); out.moveTo(x, y); out.lineTo(x - len * wind, y + len); out.stroke();
  }
  out.restore();
}
// a lightning flash at fixed moments of a scene, so it is a function of time only
function lightning(t, every = 5.3, offset = 1.2) {
  const k = ((t + offset) % every) / every, f = k < 0.012 ? 1 : k < 0.03 ? 0.4 : k < 0.04 ? 0.8 : 0;
  if (!f) return;
  out.save(); out.globalCompositeOperation = "lighter"; out.globalAlpha = 0.35 * f; out.fillStyle = "#dfe8ff"; out.fillRect(0, 0, OW, OH); out.restore();
}
// the lighthouse beam sweeping from the lamp; `a` fades it, so it can be seen going dark
// the generated lamp is lit, so a dark patch covers it while the beam is off
function beam(t, a = 1, [x, y] = LAMP) {
  if (a < 1) { out.save(); out.globalAlpha = 1 - a; const g = out.createRadialGradient(x, y, 0, x, y, 60); g.addColorStop(0, "rgba(20,24,36,0.95)"); g.addColorStop(1, "rgba(20,24,36,0)"); out.fillStyle = g; out.fillRect(x - 60, y - 60, 120, 120); out.restore(); }
  if (a <= 0) return;
  out.save(); out.globalCompositeOperation = "lighter";
  const ang = t * 1.6, len = 1500, spread = 0.11, side = Math.cos(ang);
  out.globalAlpha = a * (0.25 + 0.35 * Math.abs(side));
  const g = out.createLinearGradient(x, y, x + len * side, y); g.addColorStop(0, "rgba(255,236,170,0.8)"); g.addColorStop(1, "rgba(255,236,170,0)");
  out.fillStyle = g; out.beginPath(); out.moveTo(x, y);
  out.lineTo(x + len * side, y - len * spread); out.lineTo(x + len * side, y + len * spread); out.closePath(); out.fill();
  out.restore();
  glow(x, y, 110, t, { color: "255,236,170", a: 0.7 * a, speed: 0.3 });
}
function stamp(text, x, y, k, color = RED, size = 70) {
  if (k <= 0) return;
  out.save(); out.translate(x, y); out.rotate(-0.12); out.scale(k, k); out.globalAlpha = 0.9;
  out.font = `900 ${size}px "Avenir Next", "Helvetica Neue", Arial, sans-serif`;
  const w = out.measureText(text).width + 50;
  out.strokeStyle = color; out.lineWidth = 9; out.strokeRect(-w / 2, -size * 0.8, w, size * 1.6);
  out.fillStyle = color; out.textAlign = "center"; out.textBaseline = "middle"; out.fillText(text, 0, 4);
  out.restore();
}
function cross(x, y, r, k) {
  if (k <= 0) return;
  out.save(); out.strokeStyle = RED; out.lineWidth = 22; out.lineCap = "round"; out.globalAlpha = 0.85;
  const a = Math.min(1, k * 2), b = Math.max(0, Math.min(1, k * 2 - 1));
  out.beginPath(); out.moveTo(x - r, y - r); out.lineTo(x - r + 2 * r * a, y - r + 2 * r * a); out.stroke();
  if (b) { out.beginPath(); out.moveTo(x + r, y - r); out.lineTo(x + r - 2 * r * b, y - r + 2 * r * b); out.stroke(); }
  out.restore();
}
function spot(x, y, a) {
  if (a <= 0) return;
  out.save(); out.globalCompositeOperation = "lighter"; out.globalAlpha = a;
  const g = out.createLinearGradient(x, 0, x, y); g.addColorStop(0, "rgba(255,230,170,0.05)"); g.addColorStop(1, "rgba(255,230,170,0.28)");
  out.fillStyle = g; out.beginPath(); out.moveTo(x - 60, 0); out.lineTo(x + 60, 0); out.lineTo(x + 230, y); out.lineTo(x - 230, y); out.closePath(); out.fill();
  out.restore();
}
// the bare patch on the door frame where the bolt plate was, with its four screw holes: clean round holes, no splinters
function screwPlate(x, y, s = 1, { holes = 1, plate = 0 } = {}) {
  out.save(); out.translate(x, y); out.scale(s, s);
  out.fillStyle = "rgba(222,206,172,0.92)"; out.strokeStyle = "rgba(60,45,30,0.5)"; out.lineWidth = 3;
  out.fillRect(-70, -130, 140, 260); out.strokeRect(-70, -130, 140, 260);
  if (plate) { out.fillStyle = "#2b2d33"; out.fillRect(-62, -122, 124, 244); }
  for (const [hx, hy] of [[-38, -95], [38, -95], [-38, 95], [38, 95]]) {
    out.globalAlpha = holes;
    out.fillStyle = plate ? "#b88a3a" : "#3a2a1a"; out.beginPath(); out.arc(hx, hy, 11, 0, 7); out.fill();
    out.strokeStyle = plate ? "#6b4c1c" : "#c8b38a"; out.lineWidth = 3; out.beginPath(); out.arc(hx, hy, 11, 0, 7); out.stroke();
    if (plate) { out.beginPath(); out.moveTo(hx - 8, hy); out.lineTo(hx + 8, hy); out.stroke(); }
    out.globalAlpha = 1;
  }
  out.restore();
}
// Dr Fenn's soaked log, with the one line still clear written on a card over the generated notebook
function logLine(x, y, k, t) {
  if (k <= 0) return;
  out.save(); out.translate(x, y); out.rotate(-0.04 + 0.01 * Math.sin(t)); out.globalAlpha = Math.min(1, k * 2);
  out.fillStyle = "#e9e1cc"; out.shadowColor = "rgba(0,0,0,0.5)"; out.shadowBlur = 18; out.fillRect(-420, -110, 840, 220); out.shadowBlur = 0;
  out.strokeStyle = "rgba(90,110,150,0.35)"; out.lineWidth = 2;
  for (let n = -1; n <= 2; n++) { out.beginPath(); out.moveTo(-400, n * 52 - 20); out.lineTo(400, n * 52 - 20); out.stroke(); }
  out.fillStyle = "#1f2a44"; out.font = `600 54px "Bradley Hand", "Noteworthy", "Chalkboard SE", cursive`; out.textBaseline = "alphabetic";
  const text = ["8:40  light stopped turning.", "Tower dark."];
  const shown = Math.min(1, k * 1.3);
  out.save(); out.beginPath(); out.rect(-420, -110, 840 * shown + 1, 220); out.clip();
  out.fillText(text[0], -380, -12); out.fillText(text[1], -380, 72);
  out.restore();
  out.restore();
}
const four = [["pg-eliza", 330, 1000, 210, "THE NIECE"], ["pg-rees", 770, 1000, 250, "THE BOATMAN"], ["pg-fenn", 1170, 1000, 220, "THE BIRDWATCHER"], ["pg-tom", 1590, 1000, 230, "THE ASSISTANT"]];
// the four suspects in a row; `lit` lists which of them stand in the light (all by default)
function suspects(ts, { lit = [0, 1, 2, 3], enter = 0, labels = 0 } = {}) {
  four.forEach(([name, x, y, w, label], j) => {
    const on = lit.includes(j);
    spot(x, y - 40, on ? 1 : 0.12);
    piece(name, x, y, w, ts - 0.35 * j, { enter: enter ? (j < 2 ? -900 : 900) : 0, alpha: on ? 1 : 0.35 });
    if (labels) tag(label, x - 150, 820, 0.02 * (j - 1.5), pop(0.3 + 0.3 * j, ts), 40);
  });
}
function island(t, { lamp = 0 } = {}) {
  back("pl-dao", t, 10);
  beam(t, lamp);
  dark(0.15);
  rain(t);
  lightning(t);
}
function lampRoom(t) { back("pl-dinh-thap", t, 10); rain(t, 0.25, 0.2); lightning(t, 6.1, 3); }
function boathouse(t) { back("pl-nha-thuyen", t, 10); glow(917, 227, 300, t, { a: 0.4, speed: 0.7 }); rain(t, 0.15, 0.2); }
function cottage(t) { back("pl-nha", t, 10); glow(809, 583, 260, t, { a: 0.4 }); glow(1513, 801, 240, t, { color: "255,150,60", a: 0.3, speed: 0.8 }); }
function cliff(t) { back("pl-vach-da", t, 10); dark(0.15); rain(t, 1, 0.5); lightning(t, 4.7, 0.4); }
function netShed(t) { back("pl-kho-luoi", t, 10); glow(542, 106, 200, t, { a: 0.35, speed: 0.8 }); glow(1412, 432, 220, t, { a: 0.4, speed: 0.9 }); rain(t, 0.15, 0.2); }
// moves the drawing origin to pixel (ix, iy) of a layer drawn by P at (x, y), w wide, so code can draw on it in image pixels
function onLayer(name, x, y, w, rot, ix, iy) {
  const l = L[name], s = w / l.w;
  out.translate(x, y); out.rotate(rot); out.translate((ix - l.x0 - l.w / 2) * s, (iy - l.y0 - l.h) * s); out.scale(s, s);
}
// the generated watch shows the wrong time, so a smashed dial reading 9:14 is drawn over its face (centre 525,408, radius 100)
function watch(x, y, w, t) {
  const rot = 0.03 * Math.sin(t * 0.8);
  P("pc-dong-ho", x, y, w, { rot, shadow: 1 });
  out.save(); onLayer("pc-dong-ho", x, y, w, rot, 525, 408);
  out.fillStyle = "#efe5cc"; out.beginPath(); out.arc(0, 0, 97, 0, 7); out.fill();
  out.strokeStyle = "#3b3226"; out.lineCap = "round";
  for (let n = 0; n < 12; n++) { const a = n * Math.PI / 6, r0 = n % 3 ? 84 : 76; out.lineWidth = n % 3 ? 3 : 6; out.beginPath(); out.moveTo(r0 * Math.sin(a), -r0 * Math.cos(a)); out.lineTo(92 * Math.sin(a), -92 * Math.cos(a)); out.stroke(); }
  out.strokeStyle = "rgba(60,50,40,0.75)"; out.lineWidth = 2;
  for (const [a, b] of [[0.3, 1.9], [2.2, 3.6], [4.0, 5.5], [5.7, 0.9]]) { out.beginPath(); out.moveTo(12 * Math.cos(a), 12 * Math.sin(a)); out.lineTo(55 * Math.cos(a + 0.2), 55 * Math.sin(a + 0.2)); out.lineTo(96 * Math.cos(b), 96 * Math.sin(b)); out.stroke(); }
  const hand = (a, len, lw) => { out.lineWidth = lw; out.beginPath(); out.moveTo(-12 * Math.sin(a), 12 * Math.cos(a)); out.lineTo(len * Math.sin(a), -len * Math.cos(a)); out.stroke(); };
  out.strokeStyle = "#16130f"; hand((9 + 14 / 60) / 12 * 2 * Math.PI, 50, 8); hand(14 / 60 * 2 * Math.PI, 80, 5);
  out.fillStyle = "#16130f"; out.beginPath(); out.arc(0, 0, 7, 0, 7); out.fill();
  out.restore();
}
// the generated screwdriver came with two screws, which were erased from pc-vit.png; the four screws the solution names are drawn here
function screws(x, y, w) {
  out.save(); onLayer("pc-vit", x, y, w, 0, 0, 0);
  [[560, 470, 0.4], [620, 478, -0.3], [680, 466, 0.9], [740, 476, 0.1]].forEach(([sx, sy, r]) => {
    out.save(); out.translate(sx, sy); out.rotate(r);
    out.shadowColor = "rgba(0,0,0,0.45)"; out.shadowBlur = 8; out.shadowOffsetY = 4;
    out.fillStyle = "#b88a3a"; out.fillRect(-6, 0, 12, 46); out.shadowBlur = 0;
    out.strokeStyle = "#6b4c1c"; out.lineWidth = 2; for (let k = 8; k < 46; k += 7) { out.beginPath(); out.moveTo(-6, k); out.lineTo(6, k + 3); out.stroke(); }
    out.fillStyle = "#d9a94c"; out.beginPath(); out.arc(0, 0, 16, 0, 7); out.fill(); out.lineWidth = 3; out.stroke();
    out.beginPath(); out.moveTo(-10, 0); out.lineTo(10, 0); out.stroke();
    out.restore();
  });
  out.restore();
}

const SCENES = [
  { shots: ["h1"], draw(ts, i, u, line, v) {
    if (line === 0) {
      cam(ts, () => island(ts), { from: 1.05, rate: 0.02, cy: 420 });
      tag("GANNET ROCK", 80, 110, -0.03, pop(0.4, v), 64);
      return;
    }
    cam(ts, () => { lampRoom(ts); P("pc-mu", 740, 870, 340, { shadow: 1 }); watch(1150, 880, 280, ts); }, { from: 1.05, rate: 0.02, cy: 760 });
    dark(0.1);
    tag("THE KEEPER, SILAS HART", 80, 110, -0.02, pop(0.3, v), 50);
    tag("BOLTED FROM THE INSIDE", 960, 230, 0.03, pop(2.6, v), 54);
  } },
  { shots: ["h2"], draw(ts, i, u, line, v) {
    if (line === 0) {
      cam(ts, () => { lampRoom(ts); watch(960, 880, 760, ts); }, { from: 1.0, rate: 0.03, cy: 600 });
      tag("STOPPED AT 9:14", 80, 110, -0.03, pop(1.6, v), 64);
      return;
    }
    cam(ts, () => { boathouse(ts); suspects(v, { enter: 1 }); }, { rate: 0.015 });
    tag("9:14: ALL FOUR TOGETHER", 80, 110, -0.02, pop(1.2, v), 56);
  } },
  { shots: ["h3"], draw(ts, i, u, line, v) {
    if (line === 0) {
      cam(ts, () => { island(ts); piece("pg-vance", 1380, 1100, 300, v, { enter: 700, talk: 1 }); }, { rate: 0.01 });
      tag("INSPECTOR ADA VANCE", 80, 110, -0.02, pop(0.3, v), 54);
      return;
    }
    paper("#1d2333");
    rain(ts, 0.25, 0.3);
    suspects(v, { lit: line === 1 ? [] : [0, 1, 2, 3], enter: line === 1 });
    dark(0.15);
    if (line === 1) tag("EVERY CLUE IS ON SCREEN", 560, 120, -0.02, pop(0.3, v), 56);
    if (line === 2) tag("NAME THE KILLER", 640, 120, -0.02, pop(0.3, v), 64);
  } },
  { shots: ["w1"], draw(ts, i, u, line, v) {
    cam(ts, () => {
      back("pl-cau-thang", ts, 10); glow(585, 188, 200, ts, { a: 0.4, speed: 0.8 }); glow(1199, 279, 180, ts, { a: 0.35, speed: 0.9 });
      piece("pg-tom", line === 2 ? 1500 : 1200, 1100, 290, ts, { enter: 800, talk: line === 1 });
      if (line === 2) { piece("pg-eliza", 300, 1100, 230, v, { enter: -700, alpha: 0.85 }); piece("pg-rees", 620, 1100, 270, v - 0.3, { enter: -700, alpha: 0.85 }); piece("pg-fenn", 900, 1100, 240, v - 0.6, { enter: -700, alpha: 0.85 }); }
    }, { from: 1.02, rate: 0.015, cy: 380 });
    if (line === 0) tag("TOM PRYCE, THE ASSISTANT KEEPER", 80, 110, -0.02, pop(0.3, v), 48);
    if (line === 1) { nameTag(line, v, 80, 110); tag("ALONE AT THE DOOR", 1100, 230, 0.03, pop(4, v), 50); }
    if (line === 2) tag("A MINUTE LATER: DOOR OPEN", 80, 110, -0.02, pop(0.4, v), 50);
  } },
  { shots: ["w2"], draw(ts, i, u, line, v) {
    const close = line === 1 ? sm(0, 1.4, v) : 0;
    cam(ts, () => {
      back("pl-khung-cua", ts, 10); glow(500, 300, 260, ts, { a: 0.3, speed: 0.8 });
      screwPlate(960, 470, 1.2);
      P("pc-chot", 1400, 880, 260, { shadow: 1, rot: -0.05 });
    }, { from: 1 + 1.1 * close, rate: 0.01, cy: 540 - 120 * close });
    if (line === 0) tag("THE BOLT AND ITS PLATE", 80, 110, -0.02, pop(0.6, v), 52);
    if (line === 1) { tag("WOOD NOT TORN", 80, 110, -0.02, pop(1.2, v), 56); tag("CLEAN SCREW HOLES", 1200, 230, 0.03, pop(2.6, v), 52); }
  } },
  { shots: ["k1"], draw(ts, i, u, line, v) {
    cam(ts, () => { cottage(ts); piece("pg-eliza", 1400, 1100, 260, ts, { enter: 700, talk: line === 1 }); }, { rate: 0.015, dx: -3 });
    tag("ELIZA HART, THE NIECE", 80, 100, -0.02, pop(0.2, ts), 46);
    if (line === 0) tag("INHERITS HIS SAVINGS", 980, 230, 0.03, pop(2.4, v), 50);
    if (line === 1) { nameTag(line, v, 80, 220); tag("8 TO 9: WITH REES", 1000, 230, 0.03, pop(2, v), 50); }
  } },
  { shots: ["k2"], draw(ts, i, u, line, v) {
    cam(ts, () => { boathouse(ts); piece("pg-rees", 640, 1100, 320, ts, { right: 1, enter: -700, talk: line === 1 }); }, { rate: 0.015, dx: 3 });
    tag("REES, THE BOATMAN", 80, 100, -0.02, pop(0.2, ts), 46);
    if (line === 0) tag("OWED THE KEEPER £40", 1050, 230, 0.03, pop(1.6, v), 50);
    if (line === 1) { nameTag(line, v, 1300, 100); tag("WITH MISS HART ALL EVENING", 900, 230, 0.03, pop(3, v), 46); }
  } },
  { shots: ["k3"], draw(ts, i, u, line, v) {
    if (line < 2) {
      cam(ts, () => { cliff(ts); piece("pg-fenn", 1380, 1100, 270, ts, { enter: 700, talk: line === 1 }); }, { rate: 0.015 });
      tag("DR FENN, A BIRDWATCHER", 80, 100, -0.02, pop(0.2, ts), 46);
      if (line === 0) tag("QUARRELLED OVER THE LIGHT", 820, 230, 0.03, pop(2.6, v), 48);
      if (line === 1) { nameTag(line, v, 80, 220); tag("ALONE IN HIS HIDE", 1060, 230, 0.03, pop(1.6, v), 50); }
      return;
    }
    cam(ts, () => { cliff(ts); dark(0.35); P("pc-so", 960, 1020, 760, { shadow: 1, rot: 0.03 }); logLine(960, 470, sm(1, 3.2, v), ts); }, { from: 1.02, rate: 0.01 });
    tag("THE LOG", 80, 100, -0.02, pop(0.2, v), 50);
  } },
  { shots: ["k4"], draw(ts, i, u, line, v) {
    if (line === 0) {
      cam(ts, () => { netShed(ts); P("pc-cuon-day", 1450, 1010, 420, { shadow: 1 }); piece("pg-tom", 620, 1100, 290, ts, { right: 1, enter: -700, talk: 1 }); }, { rate: 0.015 });
      nameTag(line, v, 80, 100);
      tag("NET SHED UNTIL 8:50", 1000, 230, 0.03, pop(2.4, v), 50);
      return;
    }
    cam(ts, () => { boathouse(ts); suspects(v, { lit: [3] }); }, { rate: 0.015 });
    tag("TOM ARRIVES: 8:50", 80, 110, -0.02, pop(0.6, v), 54);
  } },
  { shots: ["p1", "p2"], draw(ts, i, u, line, v) {
    paper("#1d2333");
    rain(ts, 0.25, 0.3);
    const n = i === 0 && line === 1 ? Math.min(4, Math.floor(v / 0.9) + 1) : 4;
    suspects(ts, { lit: [0, 1, 2, 3].slice(0, n), labels: 1 });
    if (i === 0) tag("WHO KILLED THE KEEPER?", 560, 100, -0.02, pop(0.2, ts), 60);
    if (i === 1) { tag("PAUSE NOW", 760, 120, -0.02, 1, 64); const left = Math.max(1, 4 - Math.floor(u)); tag(String(left), 920, 330, 0.03, pop(Math.floor(u), u, 0.3), 110); }
  } },
  { shots: ["r1"], draw(ts, i, u, line, v) {
    if (line === 0) {
      // 8:40: the beam turning, then the tower going dark
      cam(ts, () => island(ts, { lamp: 1 - sm(2.2, 2.8, v) }), { from: 1.08, rate: 0.01, cy: 420 });
      tag("8:40: TOWER DARK", 80, 110, -0.02, pop(2.6, v), 60);
      return;
    }
    cam(ts, () => { lampRoom(ts); watch(960, 900, 560, ts); }, { from: 1.05, rate: 0.02, cy: 640 });
    tag("DEATH: 8:40", 80, 110, -0.02, pop(0.6, v), 60);
    tag("9:14 WAS SET", 1150, 230, 0.03, pop(3.2, v), 56);
    cross(960, 640, 200, sm(3.6, 4.6, v));
  } },
  { shots: ["r2"], draw(ts, i, u, line, v) {
    if (line === 0) {
      paper("#1d2333"); rain(ts, 0.2, 0.3);
      suspects(v, { lit: v < 3 ? [0, 1] : [2, 3] });
      tag(v < 3 ? "8:40: TOGETHER" : "8:40: ALONE", v < 3 ? 260 : 1100, 120, -0.02, pop(v < 3 ? 0.3 : 3, v), 56);
      return;
    }
    if (line === 1) {
      cam(ts, () => { cliff(ts); piece("pg-fenn", 960, 1100, 280, v); }, { rate: 0.015 });
      tag("HE WROTE THE TRUE TIME", 80, 110, -0.02, pop(2.4, v), 54);
      cross(960, 700, 220, sm(5.2, 6.2, v));
      return;
    }
    cam(ts, () => { netShed(ts); P("pc-cuon-day", 1450, 1010, 420, { shadow: 1 }); piece("pg-tom", 760, 1100, 300, v, { right: 1 }); }, { from: 1.05, rate: 0.03, cx: 760, cy: 700 });
    ring(760, 720, 260, sm(0.6, 1.4, v));
    tag("ALONE UNTIL 8:50", 80, 110, -0.02, pop(0.5, v), 56);
  } },
  { shots: ["r3"], draw(ts, i, u, line, v) {
    if (line === 0) {
      cam(ts, () => { back("pl-khung-cua", ts, 10); screwPlate(960, 470, 1.4); }, { from: 1.1, rate: 0.02, cy: 470 });
      tag("ONLY TOM SAW IT BOLTED", 80, 110, -0.02, pop(0.6, v), 52);
      tag("NO TORN WOOD", 1200, 260, 0.03, pop(4, v), 54);
      return;
    }
    // earlier that day: the plate comes off screw by screw, so the door only looks bolted
    const off = sm(0.4, 3.2, v);
    cam(ts, () => {
      back("pl-khung-cua", ts, 10); dark(0.2);
      screwPlate(960, 470, 1.4, { plate: 1, holes: 1 - off });
      out.save(); out.globalAlpha = sm(3.2, 3.8, v); screwPlate(960, 470, 1.4); out.restore();
    }, { from: 1.1, rate: 0.01, cy: 470 });
    tag("UNSCREWED BEFOREHAND", 80, 110, -0.02, pop(0.4, v), 54);
    if (v > 3.6) stamp("NEVER BOLTED", 1400, 700, pop(3.8, v), RED, 60);
  } },
  { shots: ["r4"], draw(ts, i, u, line, v) {
    if (line === 0) {
      cam(ts, () => { netShed(ts); piece("pg-vance", 1450, 1100, 300, ts, { talk: 1 }); piece("pg-tom", 600, 1100, 300, ts, { right: 1 }); }, { from: 1.02, rate: 0.03, cx: 600, cy: 700 });
      spot(600, 960, 1);
      tag("TOM PRYCE", 80, 110, -0.02, pop(0.3, v), 64);
      return;
    }
    const lift = sm(0.8, 2.4, v);
    cam(ts, () => {
      netShed(ts); dark(0.15);
      P("pc-vit", 960, 840, 560, { shadow: 1 }); screws(960, 840, 560);
      if (lift > 0) glow(960, 720, 320, ts, { a: 0.35 * lift });
      P("pc-cuon-day", 960 + 560 * lift, 880 - 120 * lift, 600, { shadow: 1, rot: 0.2 * lift });
    }, { from: 1.05, rate: 0.02, cy: 700 });
    tag("UNDER THE ROPE", 80, 110, -0.02, pop(0.5, v), 54);
    tag("FOUR BRASS SCREWS", 1100, 240, 0.03, pop(2.8, v), 50);
  } },
  { shots: ["kết"], draw(ts) {
    island(ts, { lamp: 1 });
    stamp("CASE CLOSED", 560, 700, pop(0.2, ts), RED, 64);
  } },
];

start({ plates: PLATES, cuts: CUTS, scenes: SCENES, card: ["Did you solve it?", "THE LAST LIGHT AT GANNET ROCK", ""] });
