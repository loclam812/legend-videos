// The paper-cut scenes of the ear-bones short. The engine is giay/may.js; the layers are listed in anh.js.
// Mystery format: the bones in your ear and the question at frame 0, the old jaw hinge, the move into the ear, the joint you chew with.
// The ear bones and the joints are drawn by code; labels stay outside the camera so they do not grow.
const PLATES = ["pl-rung-thua"];
const CUTS = ["pg-dau", "pg-cyno", "pg-thu"];
// which way the generated pieces face, found by looking at them: 1 means the piece faces left as generated
const LEFT = { dau: 1, cyno: 1, thu: 0 };
// points on the pieces as fractions of their width from the centre and of their height above their bottom, found on kiem.jpg
const EAR = { x: 0.09, y: 0.8 }, CHEW = { x: 0.02, y: 0.76 }, HINGE = { x: -0.36, y: 0.51 }, THU_HINGE = { x: 0.22, y: 0.75 }, THU_EAR = { x: 0.1, y: 0.85 };
const GOLD = "#f2c14e", ORANGE = "#e8833a", BONE = "#efe6d0", INK = "#2a1608", BLUE = "#4fa3d9";

const back = (t, total) => { out.save(); out.translate(540, 960); out.scale(1.16, 1.16); out.translate(-540, -960); plate("pl-rung-thua", t, total, 0.5); out.restore(); };
function paper(color) { out.save(); out.fillStyle = color; out.fillRect(0, 0, 1080, 1920); out.restore(); }
function cam(t, fn, { from = 1, rate = 0.035, cx = 540, cy = 1000, dx = 0 } = {}) {
  const k = from + rate * t;
  out.save(); out.translate(cx + dx * t, cy); out.scale(k, k); out.translate(-cx, -cy); fn(); out.restore();
}
// a piece with its bottom centre at (x, y), facing left; `at` gives a point on it (see EAR)
const piece = (name, x, y, w, t, bob = 8) => P(name, x, y + bob * Math.sin(t * 1.6), w, { flip: LEFT[name.slice(3)] !== 1, alpha: 1, shadow: 0 });
// `piece` turns every piece to face left, so a point measured on a right-facing piece is mirrored
const on = (name, x, y, w, t, at, bob = 8) => [x + (LEFT[name.slice(3)] === 1 ? 1 : -1) * at.x * w, y + bob * Math.sin(t * 1.6) - at.y * tall(name, w)];
function stroke(color, width, path) { out.strokeStyle = INK; out.lineWidth = width + 8; out.lineCap = "round"; path(); out.stroke(); out.strokeStyle = color; out.lineWidth = width; path(); out.stroke(); }
// the hammer (malleus), anvil (incus) and stirrup (stapes) at (cx, cy), about 120 px wide at s = 1; the two old jaw bones in colour
function ossicles(cx, cy, s, { stapes = true } = {}) {
  out.save(); out.translate(cx, cy); out.scale(s, s);
  stroke(GOLD, 14, () => { out.beginPath(); out.moveTo(-48, 46); out.lineTo(-12, -6); });
  out.beginPath(); out.arc(-10, -22, 20, 0, 7); out.fillStyle = GOLD; out.fill(); out.lineWidth = 5; out.strokeStyle = INK; out.stroke();
  stroke(ORANGE, 13, () => { out.beginPath(); out.moveTo(24, -18); out.lineTo(36, 30); });
  out.beginPath(); out.arc(22, -22, 18, 0, 7); out.fillStyle = ORANGE; out.fill(); out.lineWidth = 5; out.strokeStyle = INK; out.stroke();
  if (stapes) stroke(BONE, 9, () => { out.beginPath(); out.moveTo(36, 32); out.quadraticCurveTo(58, 8, 76, 40); out.lineTo(64, 58); out.quadraticCurveTo(52, 40, 36, 32); });
  out.restore();
}
// a round paper inset at (cx, cy) joined to the point (px, py)
function inset(cx, cy, r, px, py, k, fn) {
  if (k <= 0) return;
  out.save(); out.globalAlpha = Math.min(1, k);
  out.strokeStyle = INK; out.lineWidth = 6; out.beginPath(); out.moveTo(px, py); out.lineTo(cx + (px - cx) * (r / Math.hypot(px - cx, py - cy)), cy + (py - cy) * (r / Math.hypot(px - cx, py - cy))); out.stroke();
  out.beginPath(); out.arc(px, py, 22, 0, 7); out.stroke();
  out.beginPath(); out.arc(cx, cy, r * Math.min(1, k * 1.2), 0, 7); out.fillStyle = "#fbf3e2"; out.fill(); out.lineWidth = 10; out.stroke();
  out.save(); out.clip(); fn(); out.restore();
  out.restore();
}
function pulse(x, y, t, color, r = 30) {
  out.save(); out.strokeStyle = color; out.lineWidth = 8; out.globalAlpha = 0.9;
  for (let n = 0; n < 2; n++) { const k = (t * 0.8 + n / 2) % 1; out.globalAlpha = 0.9 * (1 - k); out.beginPath(); out.arc(x, y, r + 50 * k, 0, 7); out.stroke(); }
  out.globalAlpha = 1; out.beginPath(); out.arc(x, y, r * 0.5, 0, 7); out.fillStyle = color; out.fill(); out.lineWidth = 5; out.strokeStyle = INK; out.stroke();
  out.restore();
}

const HEAD = { x: 430, y: 2560, w: 620 };
const SCENES = [
  { shots: ["hook"], draw(ts) {
    paper("#e9d9bd");
    cam(ts, () => {
      piece("pg-dau", HEAD.x, HEAD.y, HEAD.w, ts, 4);
    }, { from: 1.02, rate: 0.04, cx: 480, cy: 950 });
    const [ex, ey] = on("pg-dau", HEAD.x, HEAD.y, HEAD.w, ts, EAR, 4);
    inset(810, 1080, 200, ex, ey, 1, () => ossicles(810, 1080, 2.3));
    tag("2 BONES IN YOUR EAR", 70, 300, -0.03, 1, 78);
    tag("ONCE A JAW JOINT?", 120, 470, 0.02, pop(1.2, ts), 76);
  } },
  { shots: ["1"], draw(ts) {
    const x = 560, y = 1250, w = 920;
    cam(ts, () => {
      back(ts, 5);
      piece("pg-cyno", x, y, w, ts);
      const [hx, hy] = on("pg-cyno", x, y, w, ts, HINGE);
      pulse(hx, hy, ts, GOLD, 34);
      ossicles(hx + 4, hy - 6, 0.55 * sm(0.6, 1.4, ts), { stapes: false });
    }, { rate: 0.035, cx: 380, cy: 1000 });
    tag("YOUR DISTANT ANCESTORS", 60, 330, -0.03, pop(0.3, ts), 66);
    tag("THE OLD JAW HINGE", 160, 490, 0.02, pop(1.8, ts), 76);
  } },
  { shots: ["2"], draw(ts) {
    const x = 520, y = 1260, w = 820;
    cam(ts, () => {
      back(ts, 6);
      piece("pg-thu", x, y, w, ts);
      const [hx, hy] = on("pg-thu", x, y, w, ts, THU_HINGE), [ex, ey] = on("pg-thu", x, y, w, ts, THU_EAR);
      const k = sm(2.4, 4.2, ts);
      if (ts > 0.6) pulse(hx, hy + 20, ts, BLUE, 30 * sm(0.6, 1.2, ts));
      ossicles(hx + (ex - hx) * k, hy + (ey - hy) * k, 0.6 - 0.25 * k, { stapes: k > 0.9 });
    }, { rate: 0.04, cx: 700, cy: 1000 });
    tag("FOSSILS: A NEW JOINT", 70, 330, -0.03, pop(0.4, ts), 72);
    tag("OLD BONES: INTO THE EAR", 50, 490, 0.02, pop(2.6, ts), 66);
  } },
  { shots: ["kết"], draw(ts) {
    paper("#e9d9bd");
    rays(540, 0, ts);
    cam(ts, () => piece("pg-dau", HEAD.x + 60, HEAD.y, HEAD.w, ts, 4), { rate: 0.03, cx: 540, cy: 950 });
    const [cx, cy] = on("pg-dau", HEAD.x + 60, HEAD.y, HEAD.w, ts, CHEW, 4);
    pulse(cx - 20, cy + 40, ts, BLUE, 34);
    tag("YOU CHEW WITH IT", 150, 1640, -0.02, pop(0.4, ts), 74);
  } },
];

start({ plates: PLATES, cuts: CUTS, scenes: SCENES, card: ["Into Deep Time", '<span style="font-size:50px">YOUR EAR</span>', "AN OLD JAW"] });
