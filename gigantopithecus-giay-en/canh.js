// The paper-cut scenes of the Gigantopithecus short. The engine is giay/may.js; the layers are listed in anh.js.
// Hook format: the ape beside a man for scale with a height bar at frame 0, the jaws and teeth it is known from (drawn by code),
// the medicine shop, the orangutan, then the forest growing dark.
const PLATES = ["pl-rung", "pl-tiem-thuoc"];
const CUTS = ["pg-giganto", "pg-nguoi", "pg-duoi-uoi"];
// which way the generated pieces face, found by looking at them: 1 means the piece faces left as generated
const LEFT = { giganto: 1, nguoi: 1, "duoi-uoi": 1 };
const INK = "#2a1608", BONE = "#efe3c4", GOLD = "#f2c14e";

const back = (name, t, total) => { out.save(); out.translate(540, 960); out.scale(1.16, 1.16); out.translate(-540, -960); plate(name, t, total, 0.5); out.restore(); };
function paper(color) { out.save(); out.fillStyle = color; out.fillRect(0, 0, 1080, 1920); out.restore(); }
// a piece whose height on screen is `h` pixels, facing dir (-1 left, 1 right)
const stand = (name, x, y, h, dir, extra = {}) => P(name, x, y, h / tall(name, 1), { flip: (LEFT[name.slice(3)] === 1 ? -1 : 1) !== dir, shadow: 0, ...extra });
function heightBar(x, yBottom, h, k, label) {
  if (k <= 0) return;
  const top = yBottom - h * Math.min(1, k);
  out.save(); out.strokeStyle = GOLD; out.lineWidth = 9; out.lineCap = "round";
  out.beginPath(); out.moveTo(x, yBottom); out.lineTo(x, top); out.moveTo(x - 30, yBottom); out.lineTo(x + 30, yBottom);
  if (k >= 1) { out.moveTo(x - 30, top); out.lineTo(x + 30, top); }
  out.stroke(); out.restore();
  if (k >= 1) tag(label, x - 190, top + 10, 0, 1, 56);
}
// a lower jaw seen from above: a U of bone with a row of big flat molars, centred at (x, y), `s` the scale
function jaw(x, y, s, k) {
  if (k <= 0) return;
  out.save(); out.translate(x, y); out.scale(s * k, s * k);
  out.lineJoin = "round"; out.lineWidth = 8; out.strokeStyle = INK;
  out.beginPath(); out.moveTo(-90, 120); out.quadraticCurveTo(-110, -150, 0, -150); out.quadraticCurveTo(110, -150, 90, 120);
  out.lineTo(50, 120); out.quadraticCurveTo(65, -100, 0, -100); out.quadraticCurveTo(-65, -100, -50, 120); out.closePath();
  out.fillStyle = BONE; out.fill(); out.stroke();
  for (let i = 0; i < 4; i++) for (const side of [-1, 1]) {
    out.beginPath(); out.ellipse(side * 72, 95 - i * 42, 18, 16, 0, 0, 7); out.fillStyle = "#f8f2e2"; out.fill(); out.lineWidth = 5; out.stroke();
  }
  out.restore();
}
// a single big molar seen from the side
function molar(x, y, s) {
  out.save(); out.translate(x, y); out.scale(s, s); out.lineWidth = 7; out.strokeStyle = INK; out.lineJoin = "round";
  out.beginPath(); out.moveTo(-60, -40); out.quadraticCurveTo(-70, -80, -30, -78); out.quadraticCurveTo(0, -95, 30, -78); out.quadraticCurveTo(70, -80, 60, -40);
  out.lineTo(45, 0); out.lineTo(30, 70); out.lineTo(8, 10); out.lineTo(-8, 10); out.lineTo(-30, 70); out.lineTo(-45, 0); out.closePath();
  out.fillStyle = "#f6edd5"; out.fill(); out.stroke(); out.restore();
}
function glow(x, y, t, r = 40) {
  out.save(); out.strokeStyle = GOLD; out.lineWidth = 8;
  for (let n = 0; n < 2; n++) { const k = (t * 0.8 + n / 2) % 1; out.globalAlpha = 0.9 * (1 - k); out.beginPath(); out.arc(x, y, r + 60 * k, 0, 7); out.stroke(); }
  out.restore();
}

const MAN = 560, APE = MAN * 3 / 1.8, GROUND = 1800;
const SCENES = [
  { shots: ["hook"], draw(ts) {
    back("pl-rung", ts, 5);
    stand("pg-nguoi", 260, GROUND, MAN, 1);
    stand("pg-giganto", 680, GROUND + 4 * Math.sin(ts * 1.3), APE, -1);
    heightBar(990, GROUND, APE, sm(0.3, 1.6, ts), "3 M");
    tag("THE BIGGEST APE", 90, 240, -0.03, 1, 80);
    tag("NO SKELETON", 120, 400, 0.02, pop(2.6, ts), 80);
  } },
  { shots: ["1"], draw(ts, i, u, line, v) {
    if (line === 0) {
      paper("#e9dfc8");
      for (let n = 0; n < 4; n++) jaw(200 + 230 * n, 820, 0.9, pop(0.3 + 0.35 * n, v));
      for (let n = 0; n < 40; n++) { const k = sm(1.4 + n * 0.03, 1.6 + n * 0.03, v); if (k > 0) molar(110 + (n % 8) * 122, 1150 + Math.floor(n / 8) * 120 + 6 * Math.sin(n), 0.55 * k); }
      tag("4 JAWS", 380, 380, -0.03, pop(0.3, v), 84);
      tag("~2,000 TEETH", 260, 1780, 0.02, pop(1.6, v), 80);
    } else {
      back("pl-tiem-thuoc", ts, 9);
      molar(540, 1480, 1.6); glow(540, 1470, v, 110);
      tag("HONG KONG, 1935", 150, 300, -0.03, pop(0.2, v), 76);
      tag("A MEDICINE SHOP", 160, 1720, 0.02, pop(0.9, v), 76);
    }
  } },
  { shots: ["2"], draw(ts) {
    back("pl-rung", ts, 6);
    stand("pg-duoi-uoi", 320, GROUND, 520, 1, { rot: 0.01 * Math.sin(ts) });
    stand("pg-giganto", 760, GROUND, APE * 0.95, -1);
    tag("TOOTH PROTEINS", 140, 260, -0.03, pop(0.3, ts), 80);
    tag("ORANGUTANS", 230, 420, 0.02, pop(2.0, ts), 92);
  } },
  { shots: ["kết"], draw(ts) {
    back("pl-rung", ts, 7);
    stand("pg-giganto", 640 + 30 * ts, GROUND + 6 * Math.abs(Math.sin(ts * 2)), APE * 0.9, 1);
    out.save(); out.globalAlpha = 0.55 * sm(1.5, 6, ts); out.fillStyle = "#14100a"; out.fillRect(0, 0, 1080, 1920); out.restore();
    tag("FORESTS CHANGED", 140, 260, -0.03, pop(0.4, ts), 76);
    tag("250,000 YEARS AGO", 100, 1640, 0.02, pop(2.4, ts), 74);
  } },
];

start({ plates: PLATES, cuts: CUTS, scenes: SCENES, card: ["Into Deep Time", '<span style="font-size:42px">GIGANTOPITHECUS</span>', "THE BIGGEST APE EVER"] });
