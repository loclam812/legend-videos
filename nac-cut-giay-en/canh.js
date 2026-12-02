// The paper-cut scenes of the hiccups short. The engine is giay/may.js; the layers are listed in anh.js.
// Mystery format: a hiccuping head and the question at frame 0, the breath cut off at the throat, tadpoles moving water past
// their gills, the old reflex. The air, the closing glottis and the water flow are drawn by code; labels stay outside the camera.
const PLATES = ["pl-ao"];
const CUTS = ["pg-dau", "pg-noc"];
// which way the generated pieces face, found by looking at them: 1 means the piece faces left as generated
const LEFT = { dau: 1, noc: 1 };
// points on the pieces as fractions of their width from the centre and of their height above their bottom, found on a grid
const MOUTH = { x: -0.38, y: 0.73 }, THROAT = { x: -0.12, y: 0.66 }, NOC_MOUTH = { x: -0.42, y: 0.55 }, GILL = { x: -0.2, y: 0.5 };
const INK = "#2a1608", AIR = "#8fd3f4", RED = "#c8402f";

const back = (t, total) => { out.save(); out.translate(540, 960); out.scale(1.16, 1.16); out.translate(-540, -960); plate("pl-ao", t, total, 0.5); out.restore(); };
function paper(color) { out.save(); out.fillStyle = color; out.fillRect(0, 0, 1080, 1920); out.restore(); }
function cam(t, fn, { from = 1, rate = 0.035, cx = 540, cy = 1000, dx = 0 } = {}) {
  const k = from + rate * t;
  out.save(); out.translate(cx + dx * t, cy); out.scale(k, k); out.translate(-cx, -cy); fn(); out.restore();
}
// a hiccup's hicJolt: a sharp upward kick at each time in `at`, dying away fast
const hicJolt = (t, at) => at.reduce((s, a) => s + (t > a ? -34 * Math.exp(-(t - a) * 9) : 0), 0);
const piece = (name, x, y, w, t, dy = 0) => P(name, x, y + dy, w, { flip: LEFT[name.slice(3)] !== 1, alpha: 1, shadow: 0 });
const on = (name, x, y, w, at, dy = 0) => [x + at.x * w, y + dy - at.y * tall(name, w)];
// dashes running along a path from (x0, y0) through (qx, qy) to (x1, y1)
function flow(x0, y0, qx, qy, x1, y1, t, color, k = 1) {
  if (k <= 0) return;
  out.save(); out.globalAlpha = k; out.lineCap = "round";
  out.strokeStyle = INK; out.lineWidth = 22; out.setLineDash([40, 30]); out.lineDashOffset = -t * 140;
  out.beginPath(); out.moveTo(x0, y0); out.quadraticCurveTo(qx, qy, x1, y1); out.stroke();
  out.strokeStyle = color; out.lineWidth = 12; out.stroke();
  out.restore();
}
// the glottis at (x, y): two flaps that slam shut as k goes from 0 to 1
function glottis(x, y, k) {
  out.save(); out.translate(x, y); out.lineCap = "round";
  for (const side of [-1, 1]) {
    out.save(); out.rotate(side * (0.9 - 0.9 * k));
    out.strokeStyle = INK; out.lineWidth = 26; out.beginPath(); out.moveTo(side * 70, 0); out.lineTo(0, 0); out.stroke();
    out.strokeStyle = RED; out.lineWidth = 14; out.stroke();
    out.restore();
  }
  out.restore();
}
function bubbles(t) {
  for (let n = 0; n < 8; n++) { const k = (t * 0.3 + n * 0.13) % 1; out.save(); out.globalAlpha = 0.7 * (1 - k); out.strokeStyle = "#e6f5dc"; out.lineWidth = 4; out.beginPath(); out.arc(100 + n * 125, 1850 - 1600 * k, 8 + 10 * rnd(n, 3), 0, 7); out.stroke(); out.restore(); }
}

const HEAD = { x: 640, y: 2300, w: 620 };
const SCENES = [
  { shots: ["hook"], draw(ts) {
    paper("#dcebe4");
    const hics = [0.15, 1.5], dy = hicJolt(ts, hics);
    cam(ts, () => piece("pg-dau", HEAD.x, HEAD.y, HEAD.w, ts, dy), { from: 1.02, rate: 0.04, cx: 480, cy: 950 });
    tag("WHY DO WE HICCUP?", 90, 330, -0.03, 1, 80);
    tag("HIC!", 20, 700, -0.1, pop(0.15, ts) * (ts < 1.2 ? 1 : 0), 76);
    tag("HIC!!", 20, 880, 0.08, pop(1.5, ts), 76);
  } },
  { shots: ["1"], draw(ts) {
    paper("#dcebe4");
    const shut = sm(1.7, 1.85, ts), dy = hicJolt(ts, [1.75]);
    cam(ts, () => {
      piece("pg-dau", HEAD.x, HEAD.y, HEAD.w, ts, dy);
      const [mx, my] = on("pg-dau", HEAD.x, HEAD.y, HEAD.w, MOUTH, dy), [tx, ty] = on("pg-dau", HEAD.x, HEAD.y, HEAD.w, THROAT, dy);
      flow(mx - 300, my - 80, mx - 40, my - 30, tx, ty - 10, ts, AIR, sm(0.2, 0.6, ts) * (1 - shut));
      glottis(tx, ty - 10, shut);
    }, { rate: 0.035, cx: 480, cy: 1000 });
    tag("A SUDDEN BREATH IN", 70, 330, -0.03, pop(0.3, ts), 76);
    tag("VOCAL CORDS: SHUT!", 90, 490, 0.02, pop(1.75, ts), 76);
  } },
  { shots: ["2"], draw(ts) {
    const x = 560, y = 1180, w = 760, dy = 14 * Math.sin(ts * 2);
    cam(ts, () => {
      back(ts, 5);
      bubbles(ts);
      piece("pg-noc", x, y, w, ts, dy);
      const [mx, my] = on("pg-noc", x, y, w, NOC_MOUTH, dy), [gx, gy] = on("pg-noc", x, y, w, GILL, dy);
      flow(mx - 220, my - 40, mx - 40, my - 10, gx, gy + 60, ts, "#e6f5dc", sm(0.6, 1.2, ts));
      flow(gx, gy + 60, gx + 60, gy + 220, gx + 260, gy + 260, ts, "#e6f5dc", sm(1.2, 1.8, ts));
    }, { rate: 0.035, cx: 420, cy: 1100 });
    tag("ONE IDEA:", 300, 330, -0.03, pop(0.3, ts), 86);
    tag("LIKE TADPOLE GILLS?", 80, 490, 0.02, pop(1.3, ts), 76);
  } },
  { shots: ["kết"], draw(ts) {
    cam(ts, () => {
      back(ts, 6);
      bubbles(ts);
      rays(540, 0, ts);
      piece("pg-noc", 500 - 30 * ts, 1180, 520, ts, 12 * Math.sin(ts * 2));
      piece("pg-noc", 860 - 24 * ts, 1000, 360, ts, 10 * Math.sin(ts * 2 + 1));
    }, { rate: 0.03 });
    tag("AN OLD GILL REFLEX?", 100, 1640, -0.02, pop(0.4, ts), 72);
  } },
];

start({ plates: PLATES, cuts: CUTS, scenes: SCENES, card: ["Into Deep Time", '<span style="font-size:50px">HICCUPS</span>', "AN OLD REFLEX"] });
