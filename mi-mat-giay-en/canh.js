// The paper-cut scenes of the third-eyelid short. The engine is giay/may.js; the layers are listed in anh.js.
// Mystery format: a close-up of a human eye with the pink fold lit at frame 0, the eagle's third eyelid sweeping across its eye,
// the fold again, then Darwin. The human eye and the eagle's sweeping membrane are drawn by code.
const PLATES = ["pl-thu-vien"];
const CUTS = ["pc-dai-bang", "pg-darwin"];
// which way the generated pieces face, found by looking at them: 1 means the piece faces left as generated
const LEFT = { "dai-bang": 1, darwin: 1 };
// the eagle's eye on pc-dai-bang, as fractions of its width from the centre and of its height above the bottom; r is its radius
// as a fraction of the width. Found on a grid.
const EAGLE_EYE = { fx: -0.012, fy: 0.784, r: 0.09 };
const INK = "#2a1608", FLESH = "#f0c4ab", SKIN_DARK = "#d9a184", WHITE = "#f7f1e4", PINK = "#e98a8f", IRIS = "#5b7f4a", GOLD = "#f2c14e";

const back = (t, total) => { out.save(); out.translate(540, 960); out.scale(1.16, 1.16); out.translate(-540, -960); plate("pl-thu-vien", t, total, 0.5); out.restore(); };
function paper(color) { out.save(); out.fillStyle = color; out.fillRect(0, 0, 1080, 1920); out.restore(); }
function cam(t, fn, { from = 1, rate = 0.035, cx = 540, cy = 1000 } = {}) {
  const k = from + rate * t;
  out.save(); out.translate(cx, cy); out.scale(k, k); out.translate(-cx, -cy); fn(); out.restore();
}
function glow(x, y, t, r = 40) {
  out.save(); out.strokeStyle = GOLD; out.lineWidth = 8;
  for (let n = 0; n < 2; n++) { const k = (t * 0.8 + n / 2) % 1; out.globalAlpha = 0.9 * (1 - k); out.beginPath(); out.arc(x, y, r + 60 * k, 0, 7); out.stroke(); }
  out.restore();
}
// a right eye seen from the front at (cx, cy), half-width R; the inner corner (towards the nose) is on the viewer's left, with the
// round caruncle and, just beside it, the crescent of the plica semilunaris. Returns where the fold is.
const R = 360;
function humanEye(cx, cy, t) {
  const look = 30 * Math.sin(t * 0.9);
  const lid = () => { out.beginPath(); out.moveTo(-R, 10); out.quadraticCurveTo(-0.1 * R, -0.95 * R, R, -20); out.quadraticCurveTo(0.1 * R, 0.75 * R, -R, 10); out.closePath(); };
  out.save(); out.translate(cx, cy);
  out.fillStyle = FLESH; out.fillRect(-cx, -cy, 1080, 1920);
  out.strokeStyle = SKIN_DARK; out.lineWidth = 14; out.lineCap = "round";
  out.beginPath(); out.moveTo(-0.95 * R, -0.62 * R); out.quadraticCurveTo(0, -1.32 * R, R, -0.55 * R); out.stroke();
  out.strokeStyle = "#6b4a2e"; out.lineWidth = 46;
  out.beginPath(); out.moveTo(-1.0 * R, -1.05 * R); out.quadraticCurveTo(0, -1.55 * R, 1.1 * R, -1.0 * R); out.stroke();
  out.save(); lid(); out.clip();
  out.fillStyle = WHITE; out.fill();
  out.beginPath(); out.arc(look, -20, 0.42 * R, 0, 7); out.fillStyle = IRIS; out.fill(); out.lineWidth = 10; out.strokeStyle = INK; out.stroke();
  out.beginPath(); out.arc(look, -20, 0.18 * R, 0, 7); out.fillStyle = "#14100c"; out.fill();
  out.beginPath(); out.arc(look + 40, -70, 0.06 * R, 0, 7); out.fillStyle = "#fff"; out.fill();
  out.beginPath(); out.ellipse(-0.93 * R, 8, 0.1 * R, 0.13 * R, 0, 0, 7); out.fillStyle = PINK; out.fill();
  out.strokeStyle = "#c95560"; out.lineWidth = 26;
  out.beginPath(); out.moveTo(-0.8 * R, -0.22 * R); out.quadraticCurveTo(-0.72 * R, 0, -0.8 * R, 0.22 * R); out.stroke();
  out.restore();
  lid(); out.lineWidth = 14; out.strokeStyle = INK; out.stroke();
  out.lineWidth = 8;
  for (let i = 1; i < 12; i++) {
    const u = i / 12, x = -R + 2 * R * u, y = -0.9 * R * 2 * u * (1 - u) * 1.05 + 10 - 30 * u;
    out.beginPath(); out.moveTo(x, y); out.lineTo(x + 18 * (u - 0.4), y - 46); out.stroke();
  }
  out.restore();
  return [cx - 0.78 * R, cy];
}
// the eagle with its third eyelid: a pale see-through sheet that sweeps from the front corner of the eye (beak side) to the back
// and returns, once every `period` seconds
function eagle(x, y, w, t, period = 2.2) {
  P("pc-dai-bang", x, y + 6 * Math.sin(t * 1.3), w, { shadow: 0 });
  const ex = x + EAGLE_EYE.fx * w, ey = y + 6 * Math.sin(t * 1.3) - EAGLE_EYE.fy * tall("pc-dai-bang", w), r = EAGLE_EYE.r * w;
  const u = (t % period) / period, p = u < 0.5 ? sm(0.1, 0.5, u) : 1 - sm(0.5, 0.9, u);
  if (p <= 0) return [ex, ey, r];
  out.save(); out.beginPath(); out.arc(ex, ey, r * 1.05, 0, 7); out.clip();
  const edge = ex - r * 1.05 + 2.1 * r * p;
  out.globalAlpha = 0.72; out.fillStyle = "#dfe8ee"; out.fillRect(ex - r * 1.1, ey - r * 1.1, edge - (ex - r * 1.1), r * 2.2);
  out.globalAlpha = 1; out.strokeStyle = "#9fb3bf"; out.lineWidth = 6;
  out.beginPath(); out.moveTo(edge, ey - r * 1.1); out.quadraticCurveTo(edge + 0.25 * r, ey, edge, ey + r * 1.1); out.stroke();
  out.restore();
  return [ex, ey, r];
}

const EYE = [660, 980];
const SCENES = [
  { shots: ["hook"], draw(ts) {
    cam(ts, () => { const [fx, fy] = humanEye(EYE[0], EYE[1], ts); glow(fx, fy, ts, 60); }, { from: 1.0, rate: 0.03, cx: EYE[0] - 0.78 * R, cy: EYE[1] });
    tag("A LEFTOVER EYELID", 110, 260, -0.03, 1, 80);
    tag("THIS PINK FOLD", 230, 1560, 0.02, pop(1.2, ts), 84);
  } },
  { shots: ["1"], draw(ts) {
    paper("#e9e2cf");
    cam(ts, () => eagle(560, 1500, 900, ts), { from: 1.0, rate: 0.03, cx: 540, cy: 900 });
    tag("BIRDS, MANY REPTILES,", 90, 230, -0.03, pop(0.3, ts), 72);
    tag("SOME MAMMALS", 200, 360, 0.02, pop(1.0, ts), 80);
    tag("SWEEPS SIDEWAYS", 170, 1660, -0.02, pop(2.6, ts), 84);
  } },
  { shots: ["2"], draw(ts) {
    const zoom = 1.6 + 0.08 * ts, fx = EYE[0] - 0.78 * R;
    out.save(); out.translate(540, 980); out.scale(zoom, zoom); out.translate(-fx, -EYE[1]);
    const [gx, gy] = humanEye(EYE[0], EYE[1], ts); glow(gx, gy, ts, 50);
    out.restore();
    tag("SHRANK TO A FOLD", 140, 260, -0.03, pop(0.3, ts), 78);
    tag("IT NO LONGER SWEEPS", 110, 1600, 0.02, pop(2.2, ts), 76);
  } },
  { shots: ["kết"], draw(ts) {
    cam(ts, () => {
      back(ts, 7);
      P("pg-darwin", 620, 1920 + 4 * Math.sin(ts * 1.2), 400, { shadow: 0 });
    }, { rate: 0.025, cy: 1100 });
    tag("DARWIN, 1871", 120, 260, -0.03, pop(0.3, ts), 92);
    tag("A HUMAN LEFTOVER", 150, 1640, 0.02, pop(1.6, ts), 80);
  } },
];

start({ plates: PLATES, cuts: CUTS, scenes: SCENES, card: ["Into Deep Time", '<span style="font-size:50px">THE THIRD EYELID</span>', "STILL IN YOUR EYE"] });
