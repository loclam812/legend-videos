// The scenes of "Chuyện quán net chú Ba", "Cái roi". The engine is giay/may.js; the layers are listed in anh.js and the helpers
// are those of quan-net-04-giay. The rod once it is put down, the shooting game on the screen and the seven crosses are drawn
// by code. No label is drawn.
const PLATES = ["pl-quan-net", "pl-quay"];
const CUTS = ["pg-chu-ba", "pg-chu-ba-mat", "pg-hoc-tro", "pg-bo-dung", "pg-bo-mat-gian", "pg-bo-may", "pg-bo-mat-ngo", "pg-dat-xom", "pg-dat-mat", "pg-dat-may"];
// the pieces that face right as generated, found by looking at them; the others face left
const RIGHT = new Set(["pg-dat-may"]);

const wide = (name, height) => (height * L[name].w) / L[name].h;
// a piece of this height facing `dir` (1 right, -1 left)
const face = (name, x, y, height, dir, opts = {}) => P(name, x, y, wide(name, height), { ...opts, flip: RIGHT.has(name) === (dir > 0) ? 0 : 1 });
const lineDur = (label, n) => window.CUT.find((c) => c.label === label).lines[n].dur;
const dim = (a) => { out.save(); out.fillStyle = `rgba(14,16,22,${a})`; out.fillRect(-OW, -OH, OW * 3, OH * 3); out.restore(); };
// whatever fn draws, out of focus: the backdrop behind a close-up
const soft = (px, fn) => { out.save(); out.filter = `blur(${px}px)`; fn(); out.restore(); };
// one step up and down, from `at`
const jump = (at, t, h = 70, d = 0.34) => (t < at || t > at + d ? 0 : -Math.sin((Math.PI * (t - at)) / d) * h);
const shadow = (x, y, w, a = 0.4) => { out.save(); out.fillStyle = `rgba(6,8,12,${a})`; out.beginPath(); out.ellipse(x, y, w, w * 0.12, 0, 0, 7); out.fill(); out.restore(); };
// drawn enlarged: the plate came back on a sheet of paper with a pale border
const cafe = (ts) => {
  out.save(); out.translate(540, 960); out.scale(1.14, 1.14); out.translate(-540, -960); plate("pl-quan-net", ts, 9); out.restore();
  out.save(); out.fillStyle = "#16181c"; out.fillRect(-OW, 1500, OW * 3, OH); out.restore();
};
// the light of a screen on whoever sits at it; `fight` makes it flash like a shooting game
function glow(x, y, r, ts, fight = 0, alpha = 1) {
  const a = alpha * (0.5 + 0.1 * Math.sin(ts * 23) + 0.07 * Math.sin(ts * 7.3));
  const hot = fight && Math.sin(ts * 31) > 0.72;
  const g = out.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, hot ? `rgba(255,214,150,${a})` : `rgba(150,200,255,${a})`); g.addColorStop(1, "rgba(150,200,255,0)");
  out.save(); out.globalCompositeOperation = "screen"; out.fillStyle = g; out.fillRect(x - r, y - r, r * 2, r * 2); out.restore();
}
const others = (ts) => { glow(250, 1010, 150, ts + 3, 0, 0.6); glow(820, 1090, 170, ts + 7, 1, 0.5); };
const room = (ts) => { cafe(ts); others(ts); };

// a face filling the frame over the room out of focus, its chest running off the bottom of the frame
function closeUp(name, ts, back, { dir = 1, shake = 0, zoom = 1, w = 1060, x = 540, y = 1960, dark = 0.28 } = {}) {
  view(540, 960, zoom, () => {
    soft(14, back); dim(dark);
    out.save(); out.translate(x + shake * Math.sin(ts * 33), y); out.scale(1, 1 + 0.006 * Math.sin(ts * 2.4));
    P(name, 0, 0, w, { rot: shake * 0.002 * Math.sin(ts * 27), flip: RIGHT.has(name) === (dir > 0) ? 0 : 1 });
    out.restore();
  });
}

// the bamboo rod lying down, centred on (x, y)
function rod(x, y, len, rot) {
  out.save(); out.translate(x, y); out.rotate(rot); out.lineCap = "round";
  out.shadowColor = "rgba(6,8,12,.55)"; out.shadowBlur = 14; out.shadowOffsetY = 10;
  for (const [c, w] of [["#2a2418", len * 0.034], ["#d8b75a", len * 0.021]]) { out.strokeStyle = c; out.lineWidth = w; out.beginPath(); out.moveTo(-len / 2, 0); out.lineTo(len / 2, 0); out.stroke(); out.shadowColor = "transparent"; }
  out.strokeStyle = "#7d6424"; out.lineWidth = len * 0.007; for (let k = -2; k <= 2; k++) { out.beginPath(); out.moveTo(k * len * 0.19, -len * 0.012); out.lineTo(k * len * 0.19, len * 0.012); out.stroke(); }
  out.restore();
}

// the match as the man at the mouse sees it: a corridor, a gun sight that wanders, a figure that does not miss.
// `deaths` crosses stand at the top; `hit` 0..1 is the red of the last one
function match(ts, { deaths = 0, hit = 0, foe = 1 } = {}) {
  const sx = 70 * Math.sin(ts * 2.3) + 40 * Math.sin(ts * 5.1), sy = 50 * Math.cos(ts * 1.9);
  out.save();
  out.fillStyle = "#cfc8b4"; out.fillRect(-OW, -OH, OW * 3, OH * 3);
  out.fillStyle = "#8f8a7b"; out.fillRect(0, 1500, OW, 420);
  out.fillStyle = "#23262c"; out.beginPath(); out.roundRect(70, 420, 940, 1010, 46); out.fill();
  out.beginPath(); out.roundRect(105, 455, 870, 940, 34); out.clip();
  const [cx, cy] = [540 - sx, 900 - sy];
  out.fillStyle = "#6f7f8c"; out.fillRect(0, 400, OW, 1100);
  const wall = (color, pts) => { out.fillStyle = color; out.beginPath(); pts.forEach(([x, y]) => out.lineTo(x, y)); out.closePath(); out.fill(); };
  wall("#4f5d69", [[-300, 200], [cx - 150, cy - 150], [cx - 150, cy + 130], [-300, 1700]]);
  wall("#566572", [[1380, 200], [cx + 150, cy - 150], [cx + 150, cy + 130], [1380, 1700]]);
  wall("#3d4852", [[-300, 1700], [cx - 150, cy + 130], [cx + 150, cy + 130], [1380, 1700]]);
  wall("#8b9aa6", [[-300, 200], [cx - 150, cy - 150], [cx + 150, cy - 150], [1380, 200]]);
  wall("#2b333b", [[cx - 150, cy - 150], [cx + 150, cy - 150], [cx + 150, cy + 130], [cx - 150, cy + 130]]);
  if (foe) {
    const fx = cx + 45 * Math.sin(ts * 3.7), fy = cy + 130;
    out.fillStyle = "#d9584a"; out.beginPath(); out.arc(fx, fy - 172, 27, 0, 7); out.fill(); out.beginPath(); out.roundRect(fx - 36, fy - 144, 72, 100, 16); out.fill(); out.fillRect(fx - 30, fy - 50, 23, 50); out.fillRect(fx + 7, fy - 50, 23, 50);
    if (Math.sin(ts * 29) > 0.2) { out.fillStyle = "#ffe9a8"; out.beginPath(); out.arc(fx - 46, fy - 108, 20, 0, 7); out.fill(); }
  }
  out.strokeStyle = "#9dff9a"; out.lineWidth = 7; for (const [x, y] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { out.beginPath(); out.moveTo(540 + x * 26, 900 + y * 26); out.lineTo(540 + x * 74, 900 + y * 74); out.stroke(); }
  out.fillStyle = "#1c2127"; out.beginPath(); out.moveTo(610, 1420); out.lineTo(690, 1140); out.lineTo(760, 1120); out.lineTo(900, 1420); out.fill();
  if (hit > 0) { out.fillStyle = `rgba(200,24,24,${0.62 * hit})`; out.fillRect(0, 400, OW, 1100); }
  out.lineCap = "round"; out.lineWidth = 15;
  for (let n = 0; n < deaths; n++) { const x = 186 + n * 118, y = 545, r = 32; out.strokeStyle = "#1a1012"; out.lineWidth = 24; for (let q = 0; q < 2; q++) { out.beginPath(); out.moveTo(x - r, y - r); out.lineTo(x + r, y + r); out.moveTo(x + r, y - r); out.lineTo(x - r, y + r); out.stroke(); out.strokeStyle = "#ff5a4a"; out.lineWidth = 14; } }
  out.restore();
}

// the father at the boy's PC, the boy under the desk
const DESK = { x: 560, y: 1700, h: 900 };
// the desk came with a solid side, so its hollow is drawn over it: its box on the desk placed by DESK
const HOLLOW = [236, 1288, 298, 380];
const HIDE = { x: 385, y: 1664, h: 330 };
function atDesk(ts, { boy = 1, stick = 0, fight = 1, shake = 0 } = {}) {
  room(ts);
  shadow(DESK.x, DESK.y - 14, 420);
  face("pg-bo-may", DESK.x + shake * Math.sin(ts * 31), DESK.y, DESK.h, -1);
  out.save(); out.fillStyle = "#1b1613"; out.strokeStyle = "#14100e"; out.lineWidth = 7; out.beginPath(); out.roundRect(...HOLLOW, 8); out.fill(); out.stroke(); out.restore();
  if (boy) face("pg-dat-xom", HIDE.x + 1.5 * Math.sin(ts * 21), HIDE.y, HIDE.h, 1);
  glow(DESK.x - 60, DESK.y - 620, 330, ts, fight);
  if (stick) rod(860, 1770, 470, -0.06);
}

const counter = (ts) => { out.save(); out.translate(540, 1050); out.scale(1.0, 1.0); const l = L["pl-quay"], h = 2050, w = (h * l.width) / l.height; out.drawImage(l, -w / 2, -1080, w, h); out.restore(); };

const SCENES = [
  // frame 0: his face, shouting
  { shots: ["mo"], draw(ts) { closeUp("pg-bo-mat-gian", ts, () => room(ts), { dir: -1, shake: 8, zoom: 1.0 + 0.04 * ts, x: 620 }); } },
  // the man in the room with his rod; the boy goes under the desk
  { shots: ["roi"], draw(ts, i, u, line, v) {
    if (line === 0) return view(540, 1120, 1.06 + 0.03 * ts, () => { room(ts); const x = 860 - 190 * sm(0, 1.7, ts); shadow(x, 1690, 190); face("pg-bo-dung", x, 1700 + hop(Math.min(ts, 1.7), 9, 12), 980, -1); });
    const k = Math.min(1, pop(0.35, v, 0.35));
    view(480, 1330, 1.4 + 0.03 * v, () => { room(ts); dim(0.15); shadow(500, 1690, 230); face("pg-dat-xom", 500 + 2 * Math.sin(ts * 23), 1700 - 520 * (1 - k), 560, 1); });
  } },
  { shots: ["cho"], draw(ts) { view(540, 1240, 1.12 + 0.025 * ts, () => { room(ts); shadow(700, 1690, 190); face("pg-bo-dung", 700, 1700 + 2 * Math.sin(ts * 1.7), 980, -1); shadow(230, 1690, 150); face("pg-dat-xom", 230 + 2 * Math.sin(ts * 23), 1700, 390, 1); }); } },
  // he sits; the match is running
  { shots: ["may"], draw(ts) {
    const cut = lineDur("may", 0) * 0.52;
    if (ts < cut) return view(540, 1240, 1.05 + 0.03 * ts, () => atDesk(ts, {}));
    view(540, 960, 1.0 + 0.04 * (ts - cut), () => match(ts));
  } },
  // the boys behind shout at whoever they think is there
  { shots: ["ban"], draw(ts) { view(540, 1180, 1.08 + 0.03 * ts, () => { room(ts); dim(0.1); shadow(540, 1640, 460); face("pg-hoc-tro", 540 + 4 * Math.sin(ts * 29), 1650 - Math.abs(14 * Math.sin(ts * 9)), 1000 * L["pg-hoc-tro"].h / L["pg-hoc-tro"].w, -1); }); } },
  // he looks round; the rod goes down, the hand takes the mouse
  { shots: ["chuot"], draw(ts) {
    const cut = lineDur("chuot", 0) * 0.36;
    if (ts < cut) return closeUp("pg-bo-mat-ngo", ts, () => room(ts), { dir: ts < cut * 0.55 ? 1 : -1, zoom: 1.03 });
    const t = ts - cut, down = sm(0.1, 0.55, t);
    view(600, 1330, 1.2 + 0.03 * t, () => { atDesk(ts, {}); rod(860, 1770 - 420 * (1 - down), 470, -0.06 - 0.9 * (1 - down)); });
  } },
  // seven times
  { shots: ["chet"], draw(ts) {
    const d = lineDur("chet", 0), at = [0.12, 0.34, 0.5, 0.6, 0.69, 0.77, 0.85].map((k) => k * d), n = at.filter((a) => ts >= a).length;
    const since = n ? ts - at[n - 1] : 9;
    if (since < 0.22) jolt((0.22 - since) * 70);
    view(540, 960, 1.02, () => match(ts, { deaths: n, hit: Math.max(0, 1 - since / 0.4) }));
  } },
  { shots: ["hong"], draw(ts) { closeUp("pg-bo-mat-gian", ts, () => room(ts), { dir: -1, shake: 5, zoom: 1.02 + 0.03 * ts, x: 600 }); } },
  // down to the dark under the desk
  { shots: ["nho"], draw(ts) { const k = sm(0, 1.6, ts); view(560 - 175 * k, 1240 + 160 * k, 1.05 + 1.05 * k, () => { atDesk(ts, { stick: 1 }); dim(0.12 * k); }); } },
  // he gives himself away; then nobody in the cafe says a word
  { shots: ["nap"], draw(ts) {
    const d = lineDur("nap", 0);
    if (ts < d) return closeUp("pg-dat-mat", ts, () => room(1), { dir: 1, zoom: 1.03 + 0.03 * ts, dark: 0.42, w: 1500, y: 2480 });
    const t = ts - d;
    if (t < 0.8) return view(540, 1180, 1.12, () => { room(1); shadow(780, 1690, 170); face("pg-chu-ba", 780, 1700, 860, -1); });
    closeUp("pg-bo-mat-ngo", ts, () => room(1), { dir: -1, zoom: 1.02 + 0.03 * t });
  } },
  { shots: ["chu"], draw(ts) { closeUp("pg-bo-mat-ngo", ts, () => room(ts), { dir: -1, zoom: 1.1 + 0.03 * ts }); } },
  // side by side
  { shots: ["luat"], draw(ts) { view(540, 1240, 1.04 + 0.015 * ts, () => { room(ts); shadow(700, 1560, 330); face("pg-bo-may", 720, 1570, 760, -1); glow(560, 1100, 280, ts, 1); shadow(380, 1760, 330); face("pg-dat-may", 390, 1770, 720, -1); glow(250, 1310, 260, ts + 2, 1); }); } },
  // the rod on the counter, and the owner who has not been asked for it
  { shots: ["kết"], draw(ts) { view(540, 1020, 1.04 + 0.015 * ts, () => { counter(ts); dim(0.12); shadow(800, 1500, 190); face("pg-chu-ba", 790, 1600 + 2 * Math.sin(ts * 1.6), 820, -1); out.save(); out.fillStyle = "#6b5138"; out.fillRect(-200, 1470, 1500, 700); out.fillStyle = "#8a6a49"; out.fillRect(-200, 1470, 1500, 46); out.restore(); rod(420, 1540, 640, -0.05); }); } },
];

start({ plates: PLATES, cuts: CUTS, scenes: SCENES, card: ["Chuyện quán net chú Ba", "CÁI ROI", ""] });
