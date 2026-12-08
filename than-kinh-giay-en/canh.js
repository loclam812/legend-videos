// The paper-cut scenes of the nerve short. The engine is giay/may.js; the layers are listed in anh.js.
// Mystery format: a person with the nerve's detour drawn in at frame 0, a close look at the loop under the aorta, a schematic
// embryo whose heart sinks and drags the nerve, then the giraffe. The nerve, the aorta and the embryo are drawn by code.
const PLATES = ["pl-thao-nguyen"];
const CUTS = ["pg-nguoi", "pg-huou"];
// which way the generated pieces face, found by looking at them: 1 means the piece faces left as generated
const LEFT = { nguoi: 1 };
// points on the pieces as fractions of their width from the centre and of their height above the bottom, found on a grid
const MAN = { brain: [0.01, 0.93], larynx: [-0.10, 0.84], arch: [-0.04, 0.745] };
const GIRAFFE = [[0.20, 0.90], [0.14, 0.80], [0.13, 0.60], [0.11, 0.42], [0.13, 0.37], [0.17, 0.40], [0.20, 0.60], [0.21, 0.80], [0.20, 0.835]];
const RED = "#c8402f", NERVE = "#f2c14e", FLESH = "#f2c3b0";
const INK = "#2a1608", GOLD = "#f2c14e";

const back = (t, total) => { out.save(); out.translate(540, 960); out.scale(1.16, 1.16); out.translate(-540, -960); plate("pl-thao-nguyen", t, total, 0.5); out.restore(); };
function paper(color) { out.save(); out.fillStyle = color; out.fillRect(0, 0, 1080, 1920); out.restore(); }
function cam(t, fn, { from = 1, rate = 0.035, cx = 540, cy = 1000 } = {}) {
  const k = from + rate * t;
  out.save(); out.translate(cx, cy); out.scale(k, k); out.translate(-cx, -cy); fn(); out.restore();
}
// dir -1 faces the piece left, 1 right
const piece = (name, x, y, w, t, { dir = -1, bob = 6, alpha = 1 } = {}) =>
  P(name, x, y + bob * Math.sin(t * 1.6), w, { flip: (LEFT[name.slice(3)] === 1 ? -1 : 1) !== dir, alpha, shadow: 0 });
function glow(x, y, t, r = 40) {
  out.save(); out.strokeStyle = GOLD; out.lineWidth = 8;
  for (let n = 0; n < 2; n++) { const k = (t * 0.8 + n / 2) % 1; out.globalAlpha = 0.9 * (1 - k); out.beginPath(); out.arc(x, y, r + 60 * k, 0, 7); out.stroke(); }
  out.restore();
}
const at = (name, x, y, w, [fx, fy]) => [x + fx * w, y - fy * tall(name, w)];
// the nerve's path on the person drawn w wide with its bottom centre at (x, y); r is the size of the aorta's arch
function manPath(x, y, w) {
  const [bx, by] = at("pg-nguoi", x, y, w, MAN.brain), [lx, ly] = at("pg-nguoi", x, y, w, MAN.larynx), [ax, ay] = at("pg-nguoi", x, y, w, MAN.arch);
  const r = 0.022 * tall("pg-nguoi", w);
  return { r, ax, ay, pts: [[bx, by], [bx, ly], [ax + 0.4 * r, ay - 1.2 * r], [ax + 0.4 * r, ay + 0.6 * r], [ax - 0.4 * r, ay + 0.6 * r], [ax - 0.4 * r, ay - 1.2 * r], [lx, ly]] };
}
// an upside-down U of red artery with its top at (ax, ay - r)
function aorta(ax, ay, r, lw) {
  out.save(); out.lineCap = "round";
  const u = () => { out.beginPath(); out.moveTo(ax - r, ay + 2.4 * r); out.lineTo(ax - r, ay); out.arc(ax, ay, r, Math.PI, 0); out.lineTo(ax + r, ay + 2.4 * r); };
  out.strokeStyle = INK; out.lineWidth = lw + 8; u(); out.stroke();
  out.strokeStyle = RED; out.lineWidth = lw; u(); out.stroke();
  out.restore();
}
// a polyline drawn up to fraction p of its length, with a bright tip
function nerve(pts, p, lw, t) {
  const seg = pts.slice(1).map((q, i) => Math.hypot(q[0] - pts[i][0], q[1] - pts[i][1])), total = seg.reduce((a, b) => a + b, 0);
  let left = total * Math.min(1, p), tip = pts[0];
  out.save(); out.lineCap = "round"; out.lineJoin = "round";
  const line = () => {
    out.beginPath(); out.moveTo(pts[0][0], pts[0][1]); let rest = left;
    for (let i = 0; i < seg.length && rest > 0; i++) {
      const f = Math.min(1, rest / seg[i]), q = [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f];
      out.lineTo(q[0], q[1]); tip = q; rest -= seg[i];
    }
  };
  out.strokeStyle = INK; out.lineWidth = lw + 8; line(); out.stroke();
  out.strokeStyle = NERVE; out.lineWidth = lw; line(); out.stroke();
  if (p > 0 && p < 1) { out.beginPath(); out.arc(tip[0], tip[1], lw * 1.3 + 3 * Math.sin(t * 8), 0, 7); out.fillStyle = "#fff6c8"; out.fill(); out.lineWidth = 5; out.strokeStyle = INK; out.stroke(); }
  out.restore();
}
function manWithNerve(x, y, w, p, t) {
  piece("pg-nguoi", x, y, w, t, { dir: -1, bob: 0 });
  const { r, ax, ay, pts } = manPath(x, y, w);
  aorta(ax, ay, r, r * 0.55);
  nerve(pts, p, Math.max(8, r * 0.36), t);
  // the climbing half of the loop runs behind the artery
  out.save(); out.beginPath(); out.rect(ax - 2 * r, ay - 2 * r, 2 * r, 2.2 * r); out.clip(); aorta(ax, ay, r, r * 0.55); out.restore();
}
// a schematic early embryo: the head stays, the heart sinks by k from just under the head into the chest
function embryo(k, t) {
  const hy = 620, heart = 840 + 310 * k, lx = 610, ly = 790;
  out.save(); out.lineCap = "round"; out.lineJoin = "round";
  out.strokeStyle = INK; out.lineWidth = 318; out.beginPath(); out.moveTo(540, hy); out.lineTo(540, heart + 120); out.stroke();
  out.strokeStyle = FLESH; out.lineWidth = 300; out.stroke();
  out.beginPath(); out.arc(540, hy, 200, 0, 7); out.fillStyle = INK; out.fill();
  out.beginPath(); out.arc(540, hy, 191, 0, 7); out.fillStyle = FLESH; out.fill();
  out.beginPath(); out.arc(470, hy - 10, 24, 0, 7); out.fillStyle = INK; out.fill();
  out.restore();
  const r = 34;
  out.save(); out.translate(540, heart + 70); out.scale(1 + 0.05 * Math.sin(t * 6), 1 + 0.05 * Math.sin(t * 6));
  out.beginPath(); out.moveTo(0, 60); out.bezierCurveTo(-110, -10, -60, -90, 0, -40); out.bezierCurveTo(60, -90, 110, -10, 0, 60);
  out.fillStyle = RED; out.fill(); out.lineWidth = 8; out.strokeStyle = INK; out.stroke(); out.restore();
  aorta(540, heart, r, 18);
  nerve([[520, hy + 40], [520, heart - 1.2 * r], [520 + 0.4 * r, heart + 0.6 * r], [540 - 0.4 * r, heart + 0.6 * r], [560, heart - 1.2 * r], [lx, ly]], 1, 10, t);
  out.save(); out.beginPath(); out.rect(540 - 2 * r, heart - 2 * r, 2 * r, 2.2 * r); out.clip(); aorta(540, heart, r, 18); out.restore();
  out.beginPath(); out.arc(lx, ly, 16, 0, 7); out.fillStyle = "#7fb8d6"; out.fill(); out.lineWidth = 6; out.strokeStyle = INK; out.stroke();
}

const HOOK = { x: 540, y: 1900, w: 440 };
const SCENES = [
  { shots: ["hook"], draw(ts) {
    paper("#f1e6d6");
    cam(ts, () => manWithNerve(HOOK.x, HOOK.y, HOOK.w, sm(0.2, 2.6, ts), ts), { from: 1.02, rate: 0.04, cy: 760 });
    tag("A DETOUR", 300, 220, -0.03, 1, 96);
    tag("THROUGH YOUR CHEST", 90, 1600, 0.02, pop(1.6, ts), 74);
  } },
  { shots: ["1"], draw(ts) {
    paper("#f1e6d6");
    const { ax, ay } = manPath(HOOK.x, HOOK.y, HOOK.w);
    cam(ts, () => manWithNerve(HOOK.x, HOOK.y, HOOK.w, sm(0.1, 4.8, ts), ts), { from: 2.0, rate: 0.03, cx: ax, cy: ay - 40 });
    tag("PAST THE VOICE BOX", 80, 230, -0.03, pop(0.4, ts), 74);
    tag("UNDER A BIG ARTERY", 80, 1580, 0.02, pop(2.0, ts), 70);
    tag("THEN BACK UP", 250, 1750, -0.02, pop(3.6, ts), 70);
  } },
  { shots: ["2"], draw(ts) {
    paper("#f6e4d8");
    embryo(sm(3.2, 5.2, ts), ts);
    tag("NO NECK YET", 230, 230, -0.03, pop(0.4, ts), 84);
    tag("THE HEART MOVES DOWN", 70, 1580, 0.02, pop(3.2, ts), 66);
    tag("THE NERVE IS DRAGGED", 80, 1750, -0.02, pop(4.4, ts), 66);
  } },
  { shots: ["kết"], draw(ts) {
    const G = { x: 640, y: 1830, w: 420 };
    cam(ts, () => {
      back(ts, 7);
      piece("pg-huou", G.x, G.y, G.w, ts, { dir: 1, bob: 0 });
      nerve(GIRAFFE.map((f) => at("pg-huou", G.x, G.y, G.w, f)), sm(0.8, 3.6, ts), 16, ts);
    }, { rate: 0.025, cy: 1000 });
    tag("EVERY FOUR-LIMBED ANIMAL", 50, 1590, -0.02, pop(0.3, ts), 60);
    tag("GIRAFFE: NEARLY 5 M", 110, 1740, 0.02, pop(2.6, ts), 66);
  } },
];

start({ plates: PLATES, cuts: CUTS, scenes: SCENES, card: ["Into Deep Time", '<span style="font-size:50px">THE DETOUR</span>', "A NERVE IN YOUR NECK"] });
