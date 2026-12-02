// The paper-cut scenes of "The Snowbound Inn". Wide frame: 1920x1080. The engine is giay/may.js; the layers are listed in
// anh.js. Built like mat-dien-giay-en/canh.js after its viewer feedback: every scene moves (entrances, talking puppets, lamp
// and stove light, falling and blowing snow). The footprints are drawn by code, soft and half filled for the false trail and
// crisp for Mr Hartley's, because the solution rests on telling them apart. Captions sit at about 900 to 1040 px.
const PLATES = ["pl-quan", "pl-tuyet", "pl-cua-truoc", "pl-bep", "pl-phong", "pl-van-phong"];
const CUTS = ["pc-hop-tien", "pc-ung-uot", "pc-ung-kho", "pc-thung-than", "pg-moss", "pg-hartley", "pg-tom", "pg-agnes"];
// which way the generated pieces face, found by looking at them: 1 means the piece faces left (or the viewer) as generated
const LEFT = { moss: 1, hartley: 1, agnes: 1, tom: 0 };
const RED = "#c8402f", NIGHT = "#0b1020";

const back = (name, t, total) => { out.save(); out.translate(960, 540); out.scale(1.16, 1.16); out.translate(-960, -540); plate(name, t, total, 0.5); out.restore(); };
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
// falling snow; `wind` blows it sideways, `a` fades it out when the snow stops
function snowing(t, a = 1, wind = 60) {
  if (a <= 0) return;
  out.save(); out.fillStyle = "#f2f5fb";
  for (let i = 0; i < 160; i++) {
    const s = 0.5 + rnd(i, 3), x = (rnd(i, 1) * 2300 + t * wind * s + 40 * Math.sin(t + i)) % 2300 - 190, y = (rnd(i, 2) * 1250 + t * 110 * s) % 1250 - 90;
    out.globalAlpha = a * (0.35 + 0.5 * rnd(i, 4)); out.beginPath(); out.arc(x, y, 2 + 4 * s, 0, 7); out.fill();
  }
  out.restore();
}
// one boot print at (x, y), `s` its scale, pointing along `ang`. Soft prints are blurred, rounded and half filled with fresh
// snow; crisp ones keep a sharp edge, a separate heel and tread lines.
function bootPrint(x, y, s, ang, soft, a = 1) {
  out.save(); out.translate(x, y); out.rotate(ang); out.scale(s, s * 0.55); out.globalAlpha = a;
  if (soft) {
    out.shadowColor = "rgba(120,135,165,0.8)"; out.shadowBlur = 16;
    out.fillStyle = "rgba(95,110,145,0.7)"; out.beginPath(); out.ellipse(0, 0, 46, 22, 0, 0, 7); out.fill();
    out.shadowBlur = 6; out.shadowColor = "rgba(236,241,250,0.9)"; out.fillStyle = "rgba(236,241,250,0.8)"; out.beginPath(); out.ellipse(6, 2, 26, 11, 0, 0, 7); out.fill();
  } else {
    out.fillStyle = "#5d6a84"; out.strokeStyle = "#2c3446"; out.lineWidth = 3;
    out.beginPath(); out.ellipse(12, 0, 30, 20, 0, 0, 7); out.fill(); out.stroke();
    out.beginPath(); out.ellipse(-32, 0, 14, 16, 0, 0, 7); out.fill(); out.stroke();
    out.strokeStyle = "#a9b4c8"; out.lineWidth = 3;
    for (let k = -2; k <= 2; k++) { out.beginPath(); out.moveTo(-4 + 9 * k, -14); out.lineTo(-4 + 9 * k, 14); out.stroke(); }
  }
  out.restore();
}
// a line of prints from (x0, y0) to (x1, y1), getting smaller towards the far end; only the first `shown` (0..1) appear
function trail(x0, y0, x1, y1, n, soft, { shown = 1, a = 1 } = {}) {
  const ang = Math.atan2(y1 - y0, x1 - x0), px = -Math.sin(ang), py = Math.cos(ang);
  for (let i = 0; i < n * shown; i++) {
    const k = i / (n - 1), side = i % 2 ? 1 : -1, s = 1.25 - 0.55 * k;
    bootPrint(x0 + (x1 - x0) * k + px * 16 * side * s, y0 + (y1 - y0) * k + py * 16 * side * s, s, ang, soft, a);
  }
}
const SOFT_TRAIL = [280, 1000, 1330, 790, 14], CRISP_TRAIL = [1060, 852, 1600, 900, 7];
function cigaretteEnd(x, y, r) {
  out.save(); out.translate(x, y); out.rotate(r);
  out.fillStyle = "#f4efe2"; out.fillRect(-16, -5, 26, 10); out.fillStyle = "#c98a3a"; out.fillRect(10, -5, 8, 10);
  out.fillStyle = "#3a3a3a"; out.fillRect(-20, -5, 5, 10);
  out.restore();
}
// melted snow spreading round the boots by the stove, with a drip falling now and then
function puddle(x, y, w, t) {
  out.save(); out.globalAlpha = 0.75;
  const g = out.createRadialGradient(x, y, 10, x, y, w * 0.6);
  g.addColorStop(0, "rgba(160,190,220,0.75)"); g.addColorStop(1, "rgba(120,150,190,0)");
  out.fillStyle = g; out.beginPath(); out.ellipse(x, y, w * 0.62 * (1 + 0.02 * Math.sin(t * 2)), w * 0.16, 0, 0, 7); out.fill();
  out.strokeStyle = "rgba(230,240,255,0.6)"; out.lineWidth = 3;
  for (let n = 0; n < 2; n++) { const k = (t * 0.6 + n / 2) % 1; out.globalAlpha = 0.6 * (1 - k); out.beginPath(); out.ellipse(x - 60 + 120 * n, y, 20 + 70 * k, 6 + 18 * k, 0, 0, 7); out.stroke(); }
  out.restore();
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
  out.fillStyle = g; out.beginPath(); out.moveTo(x - 60, 0); out.lineTo(x + 60, 0); out.lineTo(x + 260, y); out.lineTo(x - 260, y); out.closePath(); out.fill();
  out.restore();
}
const lineup = [["pg-hartley", 420, 1000, 250, "THE SALESMAN"], ["pg-tom", 960, 960, 520, "THE SON"], ["pg-agnes", 1500, 1000, 240, "THE MAID"]];
function suspects(ts, n, { enter = 0 } = {}) {
  lineup.forEach(([name, x, y, w], j) => {
    const on = n >= 3 || Math.floor(n) === j ? 1 : 0.35;
    spot(x, y - 40, on === 1 ? 1 : 0.15);
    piece(name, x, y, w, ts - 0.35 * j, { enter: enter ? (j - 1) * 900 || -900 : 0, alpha: 0.4 + 0.6 * on, bob: name === "pg-tom" ? 2 : 4 });
  });
}
// the generated snow under the window is a thin strip, too low for the trail to show above the captions, so a wider
// field of snow is laid over the foot of the wall
function snowField() {
  out.save();
  const g = out.createLinearGradient(0, 740, 0, OH); g.addColorStop(0, "#eef2f8"); g.addColorStop(1, "#d6dde9");
  out.fillStyle = g; out.shadowColor = "rgba(20,25,40,0.5)"; out.shadowBlur = 18; out.shadowOffsetY = -4;
  out.beginPath(); out.moveTo(0, OH); out.lineTo(0, 790);
  for (let x = 0; x <= OW; x += 60) out.lineTo(x, 760 + 18 * Math.sin(x / 210) + 10 * Math.sin(x / 77));
  out.lineTo(OW, OH); out.closePath(); out.fill();
  out.restore();
}
// the back wall and the snow under the office window, with the soft trail from the woods
function backWall(t, { prints = 1, falling = 0 } = {}) {
  back("pl-tuyet", t, 10);
  snowField();
  glow(1520, 230, 160, t, { a: 0.25, speed: 0.6 });
  if (prints) trail(...SOFT_TRAIL, true, { shown: prints });
  snowing(t, falling, 30);
}
function frontDoor(t) {
  back("pl-cua-truoc", t, 10);
  glow(1215, 420, 300, t, { a: 0.4, speed: 0.8 });
  trail(...CRISP_TRAIL, false);
  cigaretteEnd(1120, 862, 0.4); cigaretteEnd(1190, 876, -0.7);
}
function kitchen(t) {
  back("pl-bep", t, 10);
  glow(470, 560, 380, t, { color: "255,150,60", a: 0.35, speed: 0.8 });
}
const wetBoots = (t) => { puddle(780, 975, 340, t); P("pc-ung-uot", 780, 980, 300, { shadow: 0 }); };

const SCENES = [
  { shots: ["h1"], draw(ts, i, u, line, v) {
    const stop = line === 1 ? sm(0.3, 1.8, v) : 0;
    cam(ts, () => { back("pl-quan", ts, 8); for (const [x, y] of [[700, 380], [740, 610], [1080, 610]]) glow(x, y, 120, ts, { a: 0.35, speed: 0.5 }); }, { from: 1.04, rate: 0.02, cy: 480 });
    snowing(ts, 1 - stop);
    dark(0.15);
    if (line === 1) tag("MIDNIGHT: THE SNOW STOPS", 80, 110, -0.03, pop(0.3, v), 56);
  } },
  { shots: ["h2"], draw(ts, i, u, line, v) {
    cam(ts, () => {
      back("pl-van-phong", ts, 10);
      glow(860, 380, 240, ts, { a: 0.3, speed: 0.4 });
      if (line === 0) { P("pc-hop-tien", 820, 700, 220, { shadow: 1 }); piece("pg-moss", 420, 1100, 300, v, { enter: -600 }); }
      if (line === 1) { ring(820, 640, 130, sm(0.8, 1.6, v)); snowing(v, 0.7, 260); }
    }, { rate: 0.015, dx: -4 });
    tag(line === 0 ? "1:00 AM: MONEY LOCKED AWAY" : "7:00 AM", 80, 110, -0.03, pop(0, v), 56);
    if (line === 1) tag("THE CASH BOX: GONE", 1100, 110, 0.02, pop(1.4, v), 56);
  } },
  { shots: ["h3"], draw(ts, i, u, line) {
    paper("#1d2333");
    snowing(ts, 0.3, 40);
    suspects(ts, ts < 1 ? 3 : (ts - 1) % 3, { enter: 1 });
    dark(0.15);
    tag("YOU ARE THE INSPECTOR", 560, 80, -0.02, pop(0.2, ts), 54);
    if (line >= 1) tag("EVERY CLUE IS ON SCREEN", 1180, 300, 0.03, 1, 40);
  } },
  { shots: ["w1"], draw(ts, i, u, line, v) {
    // pan in from the woods along the trail, then close on the soft prints
    const close = line === 1 ? sm(0, 1.4, v) : line === 2 ? 1 - sm(0, 1, v) : 0;
    cam(ts, () => backWall(ts, { prints: line === 0 ? sm(0.3, 3, v) : 1 }), { from: 1 + 0.9 * close, rate: 0.01, cx: 960 - 160 * close, cy: 540 + 360 * close });
    if (line === 2) piece("pg-moss", 1500, 1100, 400, v, { enter: 600, talk: 1 });
    if (line === 0) tag("ONE LINE OF FOOTPRINTS", 80, 110, -0.02, pop(1, v), 50);
    if (line === 1) tag("SOFT, HALF FILLED WITH SNOW", 760, 140, 0.02, pop(1.2, v), 52);
    if (line === 2) nameTag(line, v, 80, 110);
  } },
  { shots: ["k1"], draw(ts, i, u, line, v) {
    const close = line === 2 ? sm(0, 1.4, v) : 0;
    cam(ts, () => {
      frontDoor(ts);
      piece("pg-hartley", 1520, 1100, 260, ts, { enter: 700, talk: !!speaker(line), alpha: 1 - 0.8 * close });
    }, { from: 1 + 0.8 * close, rate: 0.01, cx: 960 + 360 * close, cy: 540 + 460 * close });
    tag("MR HARTLEY, A SALESMAN", 80, 100, -0.02, pop(0.2, ts), 46);
    if (line === 0) tag("WET BOOTS", 1100, 220, 0.03, pop(2, v), 48);
    if (line === 1) { nameTag(line, v, 80, 220); tag("1:30 AM", 1180, 220, 0.03, pop(1, v), 52); }
    if (line === 2) tag("CRISP AND SHARP", 760, 160, 0.02, pop(1, v), 54);
  } },
  { shots: ["k2"], draw(ts, i, u, line, v) {
    const close = line === 2 ? sm(0, 1.3, v) : 0;
    cam(ts, () => {
      back("pl-phong", ts, 10);
      glow(820, 640, 200, ts, { a: 0.45 });
      piece("pg-tom", 620, 1040, 720, ts, { right: 1, bob: 2, talk: !!speaker(line) });
      P("pc-ung-kho", 1150, 1000, 260, { shadow: 1 });
    }, { from: 1 + 0.7 * close, rate: 0.01, cx: 960 + 190 * close, cy: 540 + 380 * close });
    tag("TOM, THE SON", 80, 100, -0.02, pop(0.2, ts), 46);
    if (line === 1) nameTag(line, v, 1300, 100);
    if (line === 2) tag("DRY AND DUSTY", 1080, 160, 0.02, pop(1, v), 54);
  } },
  { shots: ["k3"], draw(ts, i, u, line, v) {
    const close = line === 2 ? sm(0, 1.4, v) : 0;
    cam(ts, () => {
      kitchen(ts);
      wetBoots(ts);
      piece("pg-agnes", 1380, 1100, 250, ts, { enter: 700, talk: !!speaker(line) });
    }, { from: 1 + 0.8 * close, rate: 0.01, cx: 960 - 180 * close, cy: 540 + 420 * close });
    tag("AGNES, THE MAID", 80, 100, -0.02, pop(0.2, ts), 46);
    if (line === 0) tag("THE OTHER OFFICE KEY", 1060, 220, 0.03, pop(1.6, v), 46);
    if (line === 1) nameTag(line, v, 80, 220);
    if (line === 2) tag("A PUDDLE OF MELTED SNOW", 840, 160, 0.02, pop(1, v), 52);
  } },
  { shots: ["p1", "p2"], draw(ts, i, u, line, v) {
    paper("#1d2333");
    snowing(ts, 0.35, 40);
    const n = i === 0 && line === 1 ? Math.min(3, Math.floor(v / 0.9)) : 3;
    suspects(ts, n);
    lineup.forEach(([, x, , , label], j) => tag(label, x - 150, 820, 0.02 * (j - 1), pop(0.3 + 0.3 * j, ts), 44));
    if (i === 0) tag("WHO STOLE THE MONEY?", 560, 100, -0.02, pop(0.2, ts), 60);
    if (i === 1) { tag("PAUSE NOW", 760, 120, -0.02, 1, 64); const left = Math.max(1, 4 - Math.floor(u)); tag(String(left), 920, 330, 0.03, pop(Math.floor(u), u, 0.3), 110); }
  } },
  { shots: ["r1", "r2"], draw(ts, i, u, line, v) {
    // r1 goes back to before midnight: snow still falling on the fresh trail
    const falling = i === 0 && line === 1 ? 1 : 0;
    cam(ts, () => backWall(ts, { falling }), { from: 1.4, rate: 0.02, cx: 800, cy: 900 });
    if (falling) dark(0.2);
    if (i === 0 && line === 1) tag("MADE BEFORE MIDNIGHT", 80, 110, -0.02, pop(0.4, v), 54);
    if (i === 1 && line === 0) tag("MONEY LOCKED AWAY AT 1:00", 80, 110, -0.02, pop(0.3, v), 50);
    if (i === 1 && line === 1) { tag("A FALSE TRAIL", 760, 140, 0.03, pop(0.3, v), 64); cross(800, 900, 220, sm(1, 2, v)); }
  } },
  { shots: ["r3"], draw(ts, i, u, line, v) {
    if (line === 0) {
      cam(ts, () => { frontDoor(ts); piece("pg-hartley", 1520, 1100, 260, ts); }, { rate: 0.02, dx: -5 });
      tag("1:30 AM: CRISP PRINTS", 80, 100, -0.02, pop(0.6, v), 50);
      cross(1520, 650, 200, sm(4, 5, v));
      return;
    }
    cam(ts, () => { back("pl-phong", ts, 8); glow(820, 640, 200, ts, { a: 0.45 }); piece("pg-tom", 620, 1040, 720, ts, { right: 1, bob: 2 }); P("pc-ung-kho", 1150, 1000, 260, { shadow: 1 }); }, { rate: 0.02, dx: 5 });
    tag("DRY BOOTS", 1080, 140, 0.02, pop(0.4, v), 52);
    cross(620, 650, 220, sm(1.5, 2.5, v));
  } },
  { shots: ["r4"], draw(ts, i, u, line, v) {
    if (line === 0) {
      cam(ts, () => { kitchen(ts); wetBoots(ts); piece("pg-agnes", 1380, 1100, 250, ts); }, { from: 1.1, rate: 0.03, cx: 1000, cy: 800 });
      ring(780, 900, 200, sm(1.5, 2.3, v));
      tag("\"NEVER WENT OUTSIDE\"", 80, 100, -0.02, pop(0.3, v), 50);
      tag("WET BOOTS", 1200, 240, 0.03, pop(2, v), 52);
      return;
    }
    // before midnight: she walks out to the trees and back in her own steps while the snow falls
    const go = sm(0, 3, v), home = sm(3.2, 6, v), k = go - home;
    cam(ts, () => {
      backWall(ts, { prints: 0, falling: 1 });
      trail(...SOFT_TRAIL, true, { shown: Math.max(go, 1 - home * 0) });
      const x = SOFT_TRAIL[2] + (SOFT_TRAIL[0] - SOFT_TRAIL[2]) * k, y = SOFT_TRAIL[3] + (SOFT_TRAIL[1] - SOFT_TRAIL[3]) * k;
      piece("pg-agnes", x, y + 40, 190 + 70 * k, v, { bob: 3, alpha: 0.85 });
    }, { from: 1.15, rate: 0.01, cx: 800, cy: 760 });
    dark(0.25);
    tag("BEFORE MIDNIGHT", 80, 100, -0.02, pop(0.3, v), 52);
    if (v > 3.2) tag("BACK IN HER OWN STEPS", 1000, 160, 0.03, pop(3.4, v), 48);
  } },
  { shots: ["r5", "kết"], draw(ts, i, u) {
    kitchen(ts);
    dark(0.2);
    const up = sm(0.8, 2.4, ts);
    P("pc-thung-than", 960, 1000, 520, { shadow: 1 });
    if (up > 0) { glow(960, 700 - 220 * up, 320, ts, { a: 0.4 * up }); P("pc-hop-tien", 960, 760 - 260 * up, 300, { rot: 0.04 * Math.sin(ts * 2), alpha: Math.min(1, up * 2) }); }
    if (i === 0) tag("UNDER THE COAL", 80, 100, -0.02, pop(0.5, ts), 52);
    stamp("CASE CLOSED", 560, 700, pop(i === 1 ? 0.2 : 99, u), RED, 64);
  } },
];

start({ plates: PLATES, cuts: CUTS, scenes: SCENES, card: ["Did you solve it?", "THE SNOWBOUND INN", ""] });
