// The paper-cut scenes of the Gannet Rock teaser Short. Tall frame: 1080x1920; captions sit at about 1320 to 1430 px. The helpers
// (watch, screw plate, log card, beam) are copied from hai-dang-giay-en/canh.js and laid out again for the tall frame. The claim is
// on screen at frame 0: the keeper's cap, the smashed watch and "BOLTED FROM THE INSIDE".
const PLATES = ["pl-dao", "pl-dinh-thap", "pl-khung-cua", "pl-nha-thuyen", "pl-vach-da", "pl-kho-luoi"];
const CUTS = ["pc-dong-ho", "pc-so", "pc-mu", "pc-cuon-day", "pg-vance", "pg-tom", "pg-eliza", "pg-rees", "pg-fenn"];
// which way the generated pieces face, found by looking at them in hai-dang-giay-en: 1 means the piece faces left (or the viewer)
const LEFT = { vance: 1, tom: 1, eliza: 1, rees: 1, fenn: 1 };
const RED = "#c8402f", NIGHT = "#0b1020";
// the lamp of pl-dao on the tall frame after `back` enlarges it, worked out from its place in the wide cut
const LAMP = [542, 201];

const back = (name, t, total, z = 1.12) => { out.save(); out.translate(540, 960); out.scale(z, z); out.translate(-540, -960); plate(name, t, total, 0.5); out.restore(); };
function paper(color) { out.save(); out.fillStyle = color; out.fillRect(0, 0, OW, OH); out.restore(); }
function cam(t, fn, { from = 1, rate = 0.02, cx = 540, cy = 960 } = {}) {
  const k = from + rate * t;
  out.save(); out.translate(cx, cy); out.scale(k, k); out.translate(-cx, -cy); fn(); out.restore();
}
function dark(a) { if (a <= 0) return; out.save(); out.globalAlpha = Math.min(1, a); out.fillStyle = NIGHT; out.fillRect(0, 0, OW, OH); out.restore(); }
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
function rain(t, a = 1, wind = 0.35) {
  if (a <= 0) return;
  const H = OH + 200, Wd = OW + 600;
  out.save(); out.strokeStyle = "#c9d6ea"; out.lineCap = "round";
  for (let i = 0; i < 220; i++) {
    const s = 0.6 + rnd(i, 3), len = 30 + 40 * s;
    const y = (rnd(i, 2) * H + t * 1400 * s) % H - 110, x = (rnd(i, 1) * Wd + y * wind) % Wd - 300;
    out.globalAlpha = a * (0.25 + 0.4 * rnd(i, 4)); out.lineWidth = 1.5 + 1.5 * s;
    out.beginPath(); out.moveTo(x, y); out.lineTo(x - len * wind, y + len); out.stroke();
  }
  out.restore();
}
function lightning(t, every = 5.3, offset = 1.2) {
  const k = ((t + offset) % every) / every, f = k < 0.012 ? 1 : k < 0.03 ? 0.4 : k < 0.04 ? 0.8 : 0;
  if (!f) return;
  out.save(); out.globalCompositeOperation = "lighter"; out.globalAlpha = 0.35 * f; out.fillStyle = "#dfe8ff"; out.fillRect(0, 0, OW, OH); out.restore();
}
function beam(t, [x, y] = LAMP) {
  out.save(); out.globalCompositeOperation = "lighter";
  const ang = t * 1.6, len = 1100, spread = 0.11, side = Math.cos(ang);
  out.globalAlpha = 0.25 + 0.35 * Math.abs(side);
  const g = out.createLinearGradient(x, y, x + len * side, y); g.addColorStop(0, "rgba(255,236,170,0.8)"); g.addColorStop(1, "rgba(255,236,170,0)");
  out.fillStyle = g; out.beginPath(); out.moveTo(x, y);
  out.lineTo(x + len * side, y - len * spread); out.lineTo(x + len * side, y + len * spread); out.closePath(); out.fill();
  out.restore();
  glow(x, y, 90, t, { color: "255,236,170", a: 0.7, speed: 0.3 });
}
function spot(x, y, a) {
  if (a <= 0) return;
  out.save(); out.globalCompositeOperation = "lighter"; out.globalAlpha = a;
  const g = out.createLinearGradient(x, 0, x, y); g.addColorStop(0, "rgba(255,230,170,0.05)"); g.addColorStop(1, "rgba(255,230,170,0.28)");
  out.fillStyle = g; out.beginPath(); out.moveTo(x - 40, 0); out.lineTo(x + 40, 0); out.lineTo(x + 130, y); out.lineTo(x - 130, y); out.closePath(); out.fill();
  out.restore();
}
// the bare patch on the door frame where the bolt plate was, with its four screw holes: clean round holes, no splinters
function screwPlate(x, y, s = 1) {
  out.save(); out.translate(x, y); out.scale(s, s);
  out.fillStyle = "rgba(222,206,172,0.92)"; out.strokeStyle = "rgba(60,45,30,0.5)"; out.lineWidth = 3;
  out.fillRect(-70, -130, 140, 260); out.strokeRect(-70, -130, 140, 260);
  for (const [hx, hy] of [[-38, -95], [38, -95], [-38, 95], [38, 95]]) {
    out.fillStyle = "#3a2a1a"; out.beginPath(); out.arc(hx, hy, 11, 0, 7); out.fill();
    out.strokeStyle = "#c8b38a"; out.lineWidth = 3; out.beginPath(); out.arc(hx, hy, 11, 0, 7); out.stroke();
  }
  out.restore();
}
// Dr Fenn's soaked log, with the one line still clear written on a card over the generated notebook
function logLine(x, y, k, t) {
  if (k <= 0) return;
  out.save(); out.translate(x, y); out.rotate(-0.04 + 0.01 * Math.sin(t)); out.globalAlpha = Math.min(1, k * 2);
  out.fillStyle = "#e9e1cc"; out.shadowColor = "rgba(0,0,0,0.5)"; out.shadowBlur = 18; out.fillRect(-460, -110, 920, 220); out.shadowBlur = 0;
  out.strokeStyle = "rgba(90,110,150,0.35)"; out.lineWidth = 2;
  for (let n = -1; n <= 2; n++) { out.beginPath(); out.moveTo(-440, n * 52 - 20); out.lineTo(440, n * 52 - 20); out.stroke(); }
  out.fillStyle = "#1f2a44"; out.font = `600 58px "Bradley Hand", "Noteworthy", "Chalkboard SE", cursive`; out.textBaseline = "alphabetic";
  out.save(); out.beginPath(); out.rect(-460, -110, 920 * Math.min(1, k * 1.3) + 1, 220); out.clip();
  out.fillText("8:40  light stopped turning.", -420, -12); out.fillText("Tower dark.", -420, 72);
  out.restore();
  out.restore();
}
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
// the four suspects in one row, feet just above the captions; `lit` lists which of them stand in the light
const four = [["pg-eliza", 150, 1300, 230, "NIECE", 50], ["pg-rees", 410, 1300, 260, "BOATMAN", 290], ["pg-fenn", 670, 1300, 230, "BIRDWATCHER", 510], ["pg-tom", 930, 1300, 230, "ASSISTANT", 800]];
function suspects(ts, { lit = [0, 1, 2, 3], enter = 0, labels = 0 } = {}) {
  four.forEach(([name, x, y, w, label, lx], j) => {
    const on = lit.includes(j);
    spot(x, y - 30, on ? 1 : 0.12);
    piece(name, x, y, w, ts - 0.3 * j, { enter: enter ? (j % 2 ? 700 : -700) : 0, alpha: on ? 1 : 0.3 });
    if (labels) tag(label, lx, 560 + (j % 2) * 80, 0.02 * (j - 1.5), pop(0.3 + 0.3 * j, ts), 38);
  });
}
function lampRoom(t) { back("pl-dinh-thap", t, 10); rain(t, 0.25, 0.2); lightning(t, 6.1, 3); }
function boathouse(t) { back("pl-nha-thuyen", t, 10); rain(t, 0.15, 0.2); }
function cliff(t) { back("pl-vach-da", t, 10); dark(0.15); rain(t, 1, 0.5); lightning(t, 4.7, 0.4); }
function netShed(t) { back("pl-kho-luoi", t, 10); rain(t, 0.15, 0.2); }

const SCENES = [
  { shots: ["hook"], draw(ts) {
    cam(ts, () => { lampRoom(ts); P("pc-mu", 300, 1290, 540, { shadow: 1 }); watch(770, 1300, 600, ts); }, { from: 1.0, rate: 0.03, cy: 1100 });
    dark(0.1);
    tag("BOLTED FROM", 90, 230, -0.03, 1, 84);
    tag("THE INSIDE", 200, 360, 0.02, 1, 84);
    tag("WHO KILLED HIM?", 160, 1560, -0.02, pop(1.4, ts), 72);
  } },
  { shots: ["1"], draw(ts) {
    if (ts < 2.8) {
      cam(ts, () => { lampRoom(ts); watch(540, 1250, 860, ts); }, { from: 1.0, rate: 0.04, cy: 900 });
      tag("STOPPED AT 9:14", 110, 260, -0.03, pop(0.6, ts), 78);
      return;
    }
    const v = ts - 2.8;
    cam(ts, () => { boathouse(ts); suspects(v, { enter: 1 }); }, { rate: 0.012 });
    tag("9:14: ALL FOUR", 130, 200, -0.02, pop(0.3, v), 72);
    tag("TOGETHER", 300, 1560, 0.02, pop(0.8, v), 64);
  } },
  { shots: ["2"], draw(ts) {
    const close = sm(3.2, 4.4, ts);
    cam(ts, () => {
      back("pl-khung-cua", ts, 10); glow(400, 500, 300, ts, { a: 0.3, speed: 0.8 });
      screwPlate(540, 760, 1.5);
      piece("pg-tom", 800, 1800, 330, ts, { right: 1, enter: 600, alpha: 1 - close });
    }, { from: 1 + 0.9 * close, rate: 0.01, cy: 760 });
    tag("ONLY TOM SAW", 100, 230, -0.03, pop(0.4, ts), 74);
    tag("IT BOLTED", 240, 350, 0.02, pop(0.9, ts), 74);
    tag("CLEAN SCREW HOLES", 90, 1560, -0.02, pop(4.2, ts), 66);
  } },
  { shots: ["3"], draw(ts) {
    cam(ts, () => { cliff(ts); dark(0.3); P("pc-so", 540, 1400, 980, { shadow: 1, rot: 0.03 }); logLine(540, 820, sm(1.6, 3.6, ts), ts); }, { from: 1.02, rate: 0.012 });
    tag("THE BIRDWATCHER,", 90, 230, -0.03, pop(0.3, ts), 66);
    tag("ALONE ON THE CLIFF", 130, 350, 0.02, pop(0.9, ts), 62);
  } },
  { shots: ["4"], draw(ts) {
    paper("#1d2333"); rain(ts, 0.25, 0.3);
    const later = ts > 3;
    suspects(ts, { lit: later ? [2, 3] : [0, 1] });
    dark(0.1);
    tag(later ? "8:40: ALONE" : "8:40: TOGETHER", 140, 200, -0.02, pop(later ? 3 : 0.3, ts), 72);
    if (later) tag("TOM: SHED UNTIL 8:50", 120, 1560, 0.02, pop(3.8, ts), 58);
  } },
  { shots: ["5"], draw(ts) {
    paper("#1d2333"); rain(ts, 0.25, 0.3);
    const n = Math.min(4, Math.floor(ts / 0.9) + 1);
    suspects(ts, { lit: [0, 1, 2, 3].slice(0, n), labels: 1 });
    tag("WHO KILLED", 150, 150, -0.02, pop(0.2, ts), 76);
    tag("THE KEEPER?", 290, 260, 0.02, pop(0.5, ts), 76);
  } },
  { shots: ["kết"], draw(ts) {
    cam(ts, () => { back("pl-dao", ts, 6, 1.15); beam(ts); dark(0.15); rain(ts); lightning(ts); }, { rate: 0.015, cy: 600 });
    piece("pg-vance", 860, 1920, 290, ts, { enter: 600 });
  } },
];

start({ plates: PLATES, cuts: CUTS, scenes: SCENES, card: ["Who did it?", '<span style="font-size:50px">THE LAST LIGHT AT GANNET ROCK</span>', '<span style="font-size:46px">FULL CASE ON THE CHANNEL</span>'] });
