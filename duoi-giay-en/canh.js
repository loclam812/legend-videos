// The paper-cut scenes of the embryonic-tail short. The engine is giay/may.js; the layers are listed in anh.js.
// Mystery format: an embryo with a tail and the claim at frame 0, the tail at four to six weeks, the tail shrinking to the
// tailbone, the 2024 gene. The embryo, the tailbone and the DNA are drawn by code; labels stay outside the camera.
const PLATES = ["pl-rung-thua"];
const CUTS = ["pg-nguoi", "pg-khi"];
// which way the generated pieces face, found by looking at them: 1 means the piece faces left as generated
const LEFT = { nguoi: 1, khi: 1 };
// the tailbone on pg-nguoi as fractions of its width from the centre and of its height above its bottom, found on a grid
const TAILBONE = { x: 0.25, y: 0.47 };
const INK = "#2a1608", FLESH = "#f2c3b0", FLESH_DARK = "#dc9f8c", GOLD = "#f2c14e", BONE = "#efe6d0";

const back = (t, total) => { out.save(); out.translate(540, 960); out.scale(1.16, 1.16); out.translate(-540, -960); plate("pl-rung-thua", t, total, 0.5); out.restore(); };
function paper(color) { out.save(); out.fillStyle = color; out.fillRect(0, 0, 1080, 1920); out.restore(); }
function cam(t, fn, { from = 1, rate = 0.035, cx = 540, cy = 1000, dx = 0 } = {}) {
  const k = from + rate * t;
  out.save(); out.translate(cx + dx * t, cy); out.scale(k, k); out.translate(-cx, -cy); fn(); out.restore();
}
const piece = (name, x, y, w, t, { bob = 6, alpha = 1 } = {}) => P(name, x, y + bob * Math.sin(t * 1.6), w, { flip: LEFT[name.slice(3)] !== 1, alpha, shadow: 0 });
const on = (name, x, y, w, t, at, bob = 6) => [x + at.x * w, y + bob * Math.sin(t * 1.6) - at.y * tall(name, w)];
function glow(x, y, t, r = 40) {
  out.save(); out.strokeStyle = GOLD; out.lineWidth = 8;
  for (let n = 0; n < 2; n++) { const k = (t * 0.8 + n / 2) % 1; out.globalAlpha = 0.9 * (1 - k); out.beginPath(); out.arc(x, y, r + 60 * k, 0, 7); out.stroke(); }
  out.restore();
}
// a curled human embryo of about five weeks at (cx, cy), s = 1 about 600 px tall; `tail` from 1 (full tail) to 0 (gone)
function embryo(cx, cy, s, t, tail = 1) {
  out.save(); out.translate(cx, cy); out.scale(s, s); out.rotate(0.04 * Math.sin(t * 1.2));
  const along = (a, r) => [r * Math.cos(a), r * Math.sin(a)];
  const body = () => { out.beginPath(); for (let a = -2.3; a <= 1.2; a += 0.05) { const [x, y] = along(a, 170); a === -2.3 ? out.moveTo(x, y) : out.lineTo(x, y); } };
  out.lineCap = "round"; out.lineJoin = "round";
  out.strokeStyle = INK; out.lineWidth = 230; body(); out.stroke();
  out.strokeStyle = FLESH; out.lineWidth = 214; body(); out.stroke();
  // the tail: a tapering curl that carries on past the bottom of the body
  for (let i = 0; i < 18 * tail; i++) {
    const a = 1.2 + i * 0.09, r = 170 - i * 5, w = 100 - i * 5, [x, y] = along(a, r);
    out.beginPath(); out.arc(x, y, w / 2 + 8, 0, 7); out.fillStyle = INK; out.fill();
  }
  for (let i = 0; i < 18 * tail; i++) {
    const a = 1.2 + i * 0.09, r = 170 - i * 5, w = 100 - i * 5, [x, y] = along(a, r);
    out.beginPath(); out.arc(x, y, w / 2, 0, 7); out.fillStyle = i % 2 ? FLESH : FLESH_DARK; out.fill();
  }
  const [hx, hy] = along(-2.3, 170);
  out.beginPath(); out.arc(hx + 10, hy - 40, 175, 0, 7); out.fillStyle = INK; out.fill();
  out.beginPath(); out.arc(hx + 10, hy - 40, 167, 0, 7); out.fillStyle = FLESH; out.fill();
  out.beginPath(); out.arc(hx - 50, hy - 20, 22, 0, 7); out.fillStyle = INK; out.fill();
  for (const [a, len] of [[-0.6, 90], [0.6, 80]]) { const [x, y] = along(a, 250); out.save(); out.translate(x, y); out.rotate(a); out.beginPath(); out.ellipse(len / 2, 0, len / 2, 26, 0, 0, 7); out.fillStyle = FLESH_DARK; out.fill(); out.lineWidth = 7; out.strokeStyle = INK; out.stroke(); out.restore(); }
  out.restore();
  const [tx, ty] = along(1.2 + 0.09 * 9, 170 - 45);
  return [cx + tx * s, cy + ty * s];
}
// the tailbone: four small fused vertebrae curving down from (x, y)
function coccyx(x, y, s) {
  out.save(); out.translate(x, y); out.scale(s, s);
  for (let i = 0; i < 4; i++) { out.beginPath(); out.ellipse(10 * i, 48 * i, 40 - 7 * i, 22 - 3 * i, 0.3, 0, 7); out.fillStyle = BONE; out.fill(); out.lineWidth = 6; out.strokeStyle = INK; out.stroke(); }
  out.restore();
}
// a round paper inset at (cx, cy) joined to the point (px, py)
function inset(cx, cy, r, px, py, k, fn) {
  if (k <= 0) return;
  out.save(); out.globalAlpha = Math.min(1, k); out.strokeStyle = INK; out.lineWidth = 6;
  const d = Math.hypot(px - cx, py - cy);
  out.beginPath(); out.moveTo(px, py); out.lineTo(cx + (px - cx) * r / d, cy + (py - cy) * r / d); out.stroke();
  out.beginPath(); out.arc(cx, cy, r, 0, 7); out.fillStyle = "#fbf3e2"; out.fill(); out.lineWidth = 10; out.stroke();
  out.save(); out.clip(); fn(); out.restore(); out.restore();
}
// a strip of DNA across the frame at height y; one rung lights up and drops in at k
function dna(y, t, k) {
  out.save(); out.lineCap = "round";
  for (let x = 60; x <= 1020; x += 40) {
    const p = x * 0.012 + t * 1.5, a = y + 70 * Math.sin(p), b = y - 70 * Math.sin(p), hot = Math.abs(x - 540) < 30;
    out.strokeStyle = hot ? GOLD : "#cfc2a6"; out.lineWidth = hot ? 14 : 8; out.globalAlpha = hot ? Math.min(1, k) : 1;
    out.beginPath(); out.moveTo(x, a - (hot ? 140 * (1 - k) : 0)); out.lineTo(x, b - (hot ? 140 * (1 - k) : 0)); out.stroke();
  }
  out.globalAlpha = 1;
  for (const sgn of [1, -1]) { out.strokeStyle = INK; out.lineWidth = 16; out.beginPath(); for (let x = 40; x <= 1040; x += 10) { const yy = y + sgn * 70 * Math.sin(x * 0.012 + t * 1.5); x === 40 ? out.moveTo(x, yy) : out.lineTo(x, yy); } out.stroke(); out.strokeStyle = sgn > 0 ? "#4fa3d9" : "#c8402f"; out.lineWidth = 9; out.stroke(); }
  out.restore();
}

const NGUOI = { x: 400, y: 1330, w: 205 };
const SCENES = [
  { shots: ["hook"], draw(ts) {
    paper("#f1e1cf");
    let tip;
    cam(ts, () => { tip = embryo(560, 1000, 1.05, ts); }, { from: 1.02, rate: 0.05, cy: 1000 });
    glow(tip[0], tip[1], ts, 50);
    tag("YOU HAD A TAIL", 140, 330, -0.03, 1, 92);
  } },
  { shots: ["1"], draw(ts) {
    paper("#f1e1cf");
    let tip;
    cam(ts, () => { tip = embryo(580, 1000, 1.15, ts); }, { rate: 0.04, cx: 640, cy: 1100 });
    glow(tip[0], tip[1], ts, 50);
    tag("4 TO 6 WEEKS", 200, 330, -0.03, pop(0.3, ts), 88);
    tag("A SMALL TAIL", 230, 490, 0.02, pop(1.7, ts), 84);
  } },
  { shots: ["2"], draw(ts) {
    const swap = sm(2.4, 3.0, ts);
    if (swap < 1) {
      paper("#f1e1cf");
      out.save(); out.globalAlpha = 1 - swap; cam(ts, () => embryo(580, 1000, 1.15, ts, 1 - sm(0.3, 2.2, ts)), { rate: 0.03 }); out.restore();
    }
    if (swap > 0) {
      out.save(); out.globalAlpha = swap;
      cam(ts, () => { back(ts, 6); piece("pg-nguoi", NGUOI.x, NGUOI.y, NGUOI.w, ts); }, { rate: 0.03, cy: 1000 });
      out.restore();
      const [bx, by] = on("pg-nguoi", NGUOI.x, NGUOI.y, NGUOI.w, ts, TAILBONE);
      glow(bx, by, ts, 30);
      inset(bx + 300, by - 40, 150, bx, by, swap, () => coccyx(bx + 285, by - 165, 1.4));
    }
    tag("CELLS DIE OFF", 200, 330, -0.03, pop(0.6, ts), 86);
    tag("LEFT: YOUR TAILBONE", 90, 490, 0.02, pop(2.6, ts), 74);
  } },
  { shots: ["kết"], draw(ts) {
    cam(ts, () => {
      back(ts, 6);
      piece("pg-khi", 540, 1300, 430, ts);
    }, { rate: 0.03 });
    dna(905, ts, sm(0.5, 1.3, ts));
    tag("2024: A JUMPING GENE", 90, 1620, -0.02, pop(0.5, ts), 70);
    tag("APES LOST THEIR TAILS", 80, 1770, 0.02, pop(2.4, ts), 66);
  } },
];

start({ plates: PLATES, cuts: CUTS, scenes: SCENES, card: ["Into Deep Time", '<span style="font-size:50px">YOUR TAIL</span>', "STILL IN YOUR SPINE"] });
