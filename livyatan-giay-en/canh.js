// The paper-cut scenes of the Livyatan short. The engine is giay/may.js; the layers are listed in anh.js.
// Hook format: the whale and a tooth longer than a school ruler at frame 0, the whale alone, the chase after a baleen whale, then
// the book its name comes from. The ruler and the tooth are drawn by code.
const PLATES = ["pl-bien"];
const CUTS = ["pg-livyatan", "pg-ca-voi-tam", "pc-sach"];
// which way the generated pieces face, found by looking at them: 1 means the piece faces left as generated
const LEFT = { livyatan: 1, "ca-voi-tam": 0 };
const INK = "#2a1608";

const back = (t, total) => { out.save(); out.translate(540, 960); out.scale(1.16, 1.16); out.translate(-540, -960); plate("pl-bien", t, total, 0.5); out.restore(); };
// dir -1 faces the piece left, 1 right
const swim = (name, x, y, w, t, dir = -1) => P(name, x, y + 20 * Math.sin(t * 1.6), w, { flip: (LEFT[name.slice(3)] === 1 ? -1 : 1) !== dir, rot: 0.03 * Math.sin(t * 1.6 + 1), shadow: 0 });
function bubbles(t) {
  for (let n = 0; n < 8; n++) { const k = (t * 0.3 + n * 0.13) % 1; out.save(); out.globalAlpha = 0.7 * (1 - k); out.strokeStyle = "#dff3f5"; out.lineWidth = 4; out.beginPath(); out.arc(100 + n * 125, 1850 - 1600 * k, 8 + 10 * rnd(n, 3), 0, 7); out.stroke(); out.restore(); }
}
// a 30 cm school ruler, `px` pixels per centimetre, left end at (x, y)
function ruler(x, y, px) {
  out.save(); out.fillStyle = "#f2d16b"; out.fillRect(x, y, 30 * px, 70); out.lineWidth = 6; out.strokeStyle = INK; out.strokeRect(x, y, 30 * px, 70);
  out.lineWidth = 3;
  for (let c = 1; c < 30; c++) { const h = c % 10 === 0 ? 38 : c % 5 === 0 ? 28 : 16; out.beginPath(); out.moveTo(x + c * px, y); out.lineTo(x + c * px, y + h); out.stroke(); }
  out.fillStyle = INK; out.font = '800 26px "Avenir Next", Arial, sans-serif'; out.fillText("30 CM", x + 30 * px - 100, y + 60);
  out.restore();
}
// a cone-shaped tooth lying flat, root at (x, y), `len` pixels long, drawn up to `k` (0..1) of its length
function tooth(x, y, len, k) {
  if (k <= 0) return;
  const l = len * k, h = len * 0.2;
  out.save(); out.lineWidth = 7; out.strokeStyle = INK; out.lineJoin = "round";
  out.beginPath(); out.moveTo(x, y - h / 2); out.quadraticCurveTo(x + l * 0.6, y - h * 0.62, x + l, y - h * 0.05); out.quadraticCurveTo(x + l * 0.6, y + h * 0.42, x, y + h / 2); out.closePath();
  out.fillStyle = "#f4ead2"; out.fill(); out.stroke();
  out.beginPath(); out.rect(x, y - h / 2, l * 0.42, h); out.clip();
  out.beginPath(); out.moveTo(x, y - h / 2); out.quadraticCurveTo(x + l * 0.6, y - h * 0.62, x + l, y - h * 0.05); out.quadraticCurveTo(x + l * 0.6, y + h * 0.42, x, y + h / 2); out.closePath();
  out.fillStyle = "#c9a878"; out.fill(); out.stroke();
  out.restore();
}

const PX = 24; // pixels per centimetre for the ruler and the 36 cm tooth
const SCENES = [
  { shots: ["hook"], draw(ts) {
    back(ts, 5);
    bubbles(ts);
    swim("pg-livyatan", 540 + 12 * ts, 1180, 1040, ts, 1);
    ruler(90, 1520, PX);
    tooth(90, 1730, 36 * PX, sm(0.4, 2.0, ts));
    tag("LONGER THAN A RULER", 60, 300, -0.03, 1, 70);
    tag("BIGGEST BITING TEETH", 70, 480, 0.02, pop(2.0, ts), 68);
  } },
  { shots: ["1"], draw(ts) {
    back(ts, 6);
    bubbles(ts);
    swim("pg-livyatan", 520 + 14 * ts, 1260, 1060, ts, 1);
    tag("A SPERM WHALE", 150, 300, -0.03, pop(0.3, ts), 86);
    tag("3 M HEAD", 330, 480, 0.02, pop(1.6, ts), 80);
    tag("TEETH IN BOTH JAWS", 110, 1660, -0.02, pop(2.8, ts), 74);
  } },
  { shots: ["2"], draw(ts) {
    back(ts, 6);
    bubbles(ts);
    swim("pg-ca-voi-tam", 700 + 50 * ts, 900, 700, ts * 1.5, 1);
    swim("pg-livyatan", 220 + 60 * ts, 1240, 1000, ts * 1.2, 1);
    tag("IT HUNTED WHALES", 110, 300, -0.03, pop(0.3, ts), 80);
    tag("9 MILLION YEARS AGO", 80, 1660, 0.02, pop(2.4, ts), 74);
  } },
  { shots: ["kết"], draw(ts) {
    back(ts, 6);
    rays(540, 0, ts);
    swim("pg-livyatan", 300 + 45 * ts, 1000, 900, ts * 0.7, 1);
    P("pc-sach", 250, 1890 + 4 * Math.sin(ts * 1.2), 380, { rot: -0.04 });
    out.save(); out.globalAlpha = 0.35 * sm(2, 6, ts); out.fillStyle = "#050a18"; out.fillRect(0, 0, 1080, 1920); out.restore();
    tag("MOBY-DICK", 500, 1600, -0.03, pop(0.6, ts), 76);
    tag("HERMAN MELVILLE", 470, 1760, 0.02, pop(1.2, ts), 50);
  } },
];

start({ plates: PLATES, cuts: CUTS, scenes: SCENES, card: ["Into Deep Time", "LIVYATAN", "THE WHALE THAT ATE WHALES"] });
