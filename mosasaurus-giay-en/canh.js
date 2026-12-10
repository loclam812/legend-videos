// The paper-cut scenes of the Mosasaurus short. The engine is giay/may.js; the layers are listed in anh.js.
// Hook format: the animal over a school bus with the claim on screen at frame 0, then the monitor lizard beside it, the chase
// after a turtle with a newborn following, then the light fading from the surface.
const PLATES = ["pl-bien"];
const CUTS = ["pc-xe-buyt", "pg-mosa", "pg-rua", "pg-ky-da"];
// which way the generated pieces face, found by looking at them: 1 means the piece faces left as generated
const LEFT = { mosa: 0, rua: 1, "ky-da": 1 };

const back = (t, total) => { out.save(); out.translate(540, 960); out.scale(1.16, 1.16); out.translate(-540, -960); plate("pl-bien", t, total, 0.5); out.restore(); };
// dir -1 faces the piece left, 1 right
const swim = (name, x, y, w, t, dir = -1) => P(name, x, y + 20 * Math.sin(t * 1.8), w, { flip: (LEFT[name.slice(3)] === 1 ? -1 : 1) !== dir, rot: 0.04 * Math.sin(t * 1.8 + 1), shadow: 0 });
function bubbles(t) {
  for (let n = 0; n < 8; n++) { const k = (t * 0.3 + n * 0.13) % 1; out.save(); out.globalAlpha = 0.7 * (1 - k); out.strokeStyle = "#dff3f5"; out.lineWidth = 4; out.beginPath(); out.arc(100 + n * 125, 1850 - 1600 * k, 8 + 10 * rnd(n, 3), 0, 7); out.stroke(); out.restore(); }
}
function measure(x0, x1, y, k) {
  if (k <= 0) return;
  out.save(); out.strokeStyle = "#f6c453"; out.lineWidth = 9; out.lineCap = "round"; out.globalAlpha = Math.min(1, k);
  const x = x0 + (x1 - x0) * Math.min(1, k);
  out.beginPath(); out.moveTo(x0, y); out.lineTo(x, y); out.moveTo(x0, y - 30); out.lineTo(x0, y + 30); if (k >= 1) { out.moveTo(x1, y - 30); out.lineTo(x1, y + 30); } out.stroke();
  out.restore();
}

const SCENES = [
  { shots: ["hook"], draw(ts) {
    back(ts, 5);
    bubbles(ts);
    P("pc-xe-buyt", 540, 1720, 860, { rot: 0.01 * Math.sin(ts), shadow: 0 });
    swim("pg-mosa", 520 + 15 * ts, 1150, 1000, ts, 1);
    measure(110, 970, 1790, sm(0.8, 2.2, ts));
    tag("AS LONG AS A BUS", 110, 300, -0.03, 1, 86);
    tag("NOT A DINOSAUR", 210, 500, 0.02, pop(1.8, ts), 80);
  } },
  { shots: ["1"], draw(ts) {
    back(ts, 6);
    bubbles(ts);
    swim("pg-mosa", 480 + 10 * ts, 900, 940, ts, 1);
    P("pg-ky-da", 560, 1560 + 4 * Math.sin(ts * 2), 700, { flip: true, shadow: 0 });
    tag("A GIANT SEA LIZARD", 90, 280, -0.03, pop(0.3, ts), 80);
    tag("LIZARDS & SNAKES", 170, 1660, 0.02, pop(2.4, ts), 80);
  } },
  { shots: ["2"], draw(ts) {
    back(ts, 6);
    bubbles(ts);
    swim("pg-rua", 720 + 40 * ts, 820, 320, ts * 1.6, 1);
    swim("pg-mosa", 260 + 45 * ts, 1060, 900, ts * 1.3, 1);
    const baby = sm(2.6, 3.4, ts);
    if (baby > 0) swim("pg-mosa", 200 + 45 * ts, 1260, 340 * baby, ts * 1.5 + 1, 1);
    tag("FISH & SEA TURTLES", 110, 300, -0.03, pop(0.3, ts), 76);
    tag("LIKELY BORN AT SEA", 130, 1660, 0.02, pop(3.2, ts), 76);
  } },
  { shots: ["kết"], draw(ts) {
    back(ts, 6);
    rays(540, 0, ts);
    swim("pg-mosa", 400 + 50 * ts, 1260, 900, ts * 0.7, 1);
    out.save(); out.globalAlpha = 0.5 * sm(1.5, 5, ts); out.fillStyle = "#050a18"; out.fillRect(0, 0, 1080, 1920); out.restore();
    tag("66 MILLION YEARS AGO", 70, 1640, -0.02, pop(0.4, ts), 74);
  } },
];

start({ plates: PLATES, cuts: CUTS, scenes: SCENES, card: ["Into Deep Time", "MOSASAURUS", "NOT A DINOSAUR"] });
