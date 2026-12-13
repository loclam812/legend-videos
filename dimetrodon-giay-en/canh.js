// The paper-cut scenes of the Dimetrodon short. The engine is giay/may.js; the layers are listed in anh.js.
// Hook format: the sail-back with a crossed-out T. rex at frame 0, then a family tree where it shares a branch with you, a
// timeline of the gap before the dinosaurs, the sail up close, then the land growing dark. The cross, the tree and the timeline
// are drawn by code.
const PLATES = ["pl-permi"];
const CUTS = ["pg-dime", "pg-trex", "pg-nguoi"];
// which way the generated pieces face, found by looking at them: 1 means the piece faces left as generated
const LEFT = { dime: 1, trex: 1, nguoi: 1 };
const INK = "#2a1608", RED = "#c8402f", GOLD = "#f2c14e";

const back = (t, total) => { out.save(); out.translate(540, 960); out.scale(1.16, 1.16); out.translate(-540, -960); plate("pl-permi", t, total, 0.5); out.restore(); };
// dir -1 faces the piece left, 1 right
const walk = (name, x, y, w, t, dir = -1) => P(name, x, y + 4 * Math.abs(Math.sin(t * 2.4)), w, { flip: (LEFT[name.slice(3)] === 1 ? -1 : 1) !== dir, shadow: 0 });
const dark = (k) => { out.save(); out.globalAlpha = k; out.fillStyle = "#0b0a1a"; out.fillRect(0, 0, 1080, 1920); out.restore(); };
function cross(x, y, r, k) {
  if (k <= 0) return;
  out.save(); out.strokeStyle = RED; out.lineWidth = 22; out.lineCap = "round";
  const a = sm(0, 0.5, k), b = sm(0.5, 1, k);
  out.beginPath(); out.moveTo(x - r, y - r); out.lineTo(x - r + 2 * r * a, y - r + 2 * r * a); out.stroke();
  if (b > 0) { out.beginPath(); out.moveTo(x + r, y - r); out.lineTo(x + r - 2 * r * b, y - r + 2 * r * b); out.stroke(); }
  out.restore();
}
// the family tree: a trunk splits into the dinosaur branch (right) and the synapsid branch (left), which splits again into
// Dimetrodon and you; each tip is drawn with its puppet once its branch has grown
function tree(k, ts) {
  const seg = (x0, y0, x1, y1, a, b) => { const q = sm(a, b, k); if (q <= 0) return; out.beginPath(); out.moveTo(x0, y0); out.lineTo(x0 + (x1 - x0) * q, y0 + (y1 - y0) * q); out.stroke(); };
  out.save(); out.strokeStyle = INK; out.lineWidth = 16; out.lineCap = "round";
  seg(540, 1280, 540, 1120, 0, 0.25);
  seg(540, 1120, 860, 820, 0.25, 0.6);
  seg(540, 1120, 380, 960, 0.25, 0.5);
  seg(380, 960, 200, 820, 0.5, 0.8);
  seg(380, 960, 560, 820, 0.5, 0.8);
  out.restore();
  if (k > 0.6) P("pg-trex", 860, 800, 300, { flip: LEFT.trex !== 1, alpha: sm(0.6, 0.75, k) });
  if (k > 0.8) { P("pg-nguoi", 200, 800, 110, { alpha: sm(0.8, 0.95, k) }); P("pg-dime", 560, 800, 300, { alpha: sm(0.8, 0.95, k) }); }
}
// a timeline from 300 to 220 million years ago along y, with Dimetrodon's span and the first dinosaurs marked
function timeline(y, k) {
  if (k <= 0) return;
  const X = (ma) => 90 + ((300 - ma) / 80) * 900;
  out.save(); out.globalAlpha = k; out.fillStyle = "#fbf3df"; out.fillRect(50, y - 55, 980, 145); out.strokeStyle = INK; out.lineWidth = 8;
  out.beginPath(); out.moveTo(X(300), y); out.lineTo(X(220), y); out.stroke();
  out.fillStyle = GOLD; out.fillRect(X(295), y - 22, X(272) - X(295), 44); out.strokeRect(X(295), y - 22, X(272) - X(295), 44);
  out.fillStyle = RED; out.beginPath(); out.arc(X(233), y, 24, 0, 7); out.fill(); out.stroke();
  out.font = '800 38px "Avenir Next", Arial, sans-serif'; out.fillStyle = INK;
  out.fillText("DIMETRODON", X(300), y + 70); out.fillText("DINOSAURS", X(233) - 110, y + 70);
  out.restore();
}
const SCENES = [
  { shots: ["hook"], draw(ts) {
    back(ts, 6);
    const tr = sm(2.2, 2.8, ts);
    out.save(); out.globalAlpha = 1 - tr;
    walk("pg-dime", 470 + 8 * ts, 1260, 860, ts, 1);
    walk("pg-trex", 880, 900, 300, ts, -1);
    cross(880, 760, 120, sm(0.4, 1.0, ts));
    out.restore();
    if (tr > 0) { out.save(); out.globalAlpha = 0.55 * tr; out.fillStyle = "#fbf3df"; out.fillRect(0, 0, 1080, 1920); out.restore(); tree(sm(2.4, 4.4, ts), ts); }
    tag("NOT A DINOSAUR", 130, 260, -0.03, 1 - tr, 84);
    tag("CLOSER TO YOU", 170, 1610, 0.02, pop(4.2, ts), 80);
  } },
  { shots: ["1"], draw(ts) {
    back(ts, 6);
    walk("pg-dime", 380 + 40 * ts, 1180, 760, ts, 1);
    tag("280 MILLION YEARS AGO", 50, 280, -0.03, pop(0.3, ts), 68);
    timeline(1580, sm(2.0, 2.8, ts));
    tag("30+ MILLION YEARS BEFORE", 40, 1750, 0.02, pop(3.4, ts), 56);
  } },
  { shots: ["2"], draw(ts) {
    back(ts, 6);
    const z = 1 + 0.1 * sm(0, 6, ts);
    out.save(); out.translate(540, 1200); out.scale(z, z); out.translate(-540, -1200);
    walk("pg-dime", 560, 1280, 1100, ts * 0.6, 1);
    out.restore();
    tag("A SAIL OF SPINES", 150, 260, -0.03, pop(0.3, ts), 78);
    tag("WHAT FOR? STILL ARGUED", 40, 1620, 0.02, pop(2.6, ts), 64);
  } },
  { shots: ["kết"], draw(ts) {
    back(ts, 6);
    walk("pg-dime", 700 - 40 * ts, 1250, 820, ts * 0.8, -1);
    dark(0.4 * sm(1.5, 6, ts));
    tag("TWO MEASURES", 200, 1610, -0.03, pop(0.4, ts), 80);
    tag("OF TEETH", 320, 1770, 0.02, pop(1.0, ts), 80);
  } },
];

start({ plates: PLATES, cuts: CUTS, scenes: SCENES, card: ["Into Deep Time", "DIMETRODON", "NOT A DINOSAUR"] });
