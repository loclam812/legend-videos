// The paper-cut scenes of the Smilodon short. The engine is giay/may.js; the layers are listed in anh.js.
// Hook format: the cat with its fang against a ruler at frame 0, a family tree splitting it from the tiger, the tar pit with rows
// of skulls, then the grassland growing dark. The ruler, the fang, the tree and the skulls are drawn by code.
const PLATES = ["pl-dong-co", "pl-hac-in"];
const CUTS = ["pg-smilodon", "pg-ho"];
// which way the generated pieces face, found by looking at them: 1 means the piece faces left as generated
const LEFT = { smilodon: 0, ho: 1 };
const INK = "#2a1608", GOLD = "#f2c14e";

const back = (name, t, total) => { out.save(); out.translate(540, 960); out.scale(1.16, 1.16); out.translate(-540, -960); plate(name, t, total, 0.5); out.restore(); };
const walk = (name, x, y, w, t, dir = -1) => P(name, x, y + 5 * Math.abs(Math.sin(t * 2.4)), w, { flip: (LEFT[name.slice(3)] === 1 ? -1 : 1) !== dir, shadow: 0 });
// a ruler of `cm` centimetres, `px` pixels each, left end at (x, y)
function ruler(x, y, px, cm) {
  out.save(); out.fillStyle = "#f2d16b"; out.fillRect(x, y, cm * px, 70); out.lineWidth = 6; out.strokeStyle = INK; out.strokeRect(x, y, cm * px, 70);
  out.lineWidth = 3;
  for (let c = 1; c < cm; c++) { const h = c % 10 === 0 ? 38 : c % 5 === 0 ? 28 : 16; out.beginPath(); out.moveTo(x + c * px, y); out.lineTo(x + c * px, y + h); out.stroke(); }
  out.fillStyle = INK; out.font = '800 26px "Avenir Next", Arial, sans-serif';
  for (const c of [10, 18]) out.fillText(String(c), x + c * px - 14, y + 62);
  out.restore();
}
// a flat curved sabre fang lying above the ruler, root at (x, y), `len` pixels long, drawn up to `k` of its length
function fang(x, y, len, k) {
  if (k <= 0) return;
  const l = len * k, h = len * 0.17;
  out.save(); out.lineWidth = 7; out.strokeStyle = INK; out.lineJoin = "round";
  out.beginPath(); out.moveTo(x, y - h); out.quadraticCurveTo(x + l * 0.55, y - h * 0.9, x + l, y); out.quadraticCurveTo(x + l * 0.55, y - h * 0.2, x, y); out.closePath();
  out.fillStyle = "#f4ead2"; out.fill(); out.stroke();
  out.restore();
}
// a sabre-toothed cat skull seen from the side, snout to the left, its bottom centre at (x, y), `s` the scale
function skull(x, y, s, rot = 0) {
  out.save(); out.translate(x, y); out.rotate(rot); out.scale(s, s); out.lineJoin = "round"; out.lineWidth = 7; out.strokeStyle = INK;
  out.beginPath(); out.moveTo(-95, -70); out.quadraticCurveTo(-90, -110, -40, -118); out.quadraticCurveTo(40, -135, 90, -95);
  out.quadraticCurveTo(112, -70, 96, -48); out.lineTo(-20, -48); out.lineTo(-60, -40); out.lineTo(-95, -52); out.closePath();
  out.fillStyle = "#efe3c4"; out.fill(); out.stroke();
  out.beginPath(); out.moveTo(-58, -46); out.quadraticCurveTo(-62, 10, -40, 60); out.quadraticCurveTo(-36, 10, -30, -46); out.closePath();
  out.fillStyle = "#f8f2e2"; out.fill(); out.stroke();
  out.beginPath(); out.moveTo(-20, -34); out.lineTo(70, -34); out.quadraticCurveTo(80, -14, 60, -10); out.lineTo(-10, -14); out.closePath();
  out.fillStyle = "#e3d4ae"; out.fill(); out.stroke();
  out.beginPath(); out.ellipse(-30, -86, 16, 14, 0, 0, 7); out.fillStyle = "#3a2a1a"; out.fill();
  out.beginPath(); out.moveTo(-10, -62); out.quadraticCurveTo(30, -76, 70, -62); out.lineWidth = 5; out.stroke();
  out.restore();
}
// a two-branch family tree drawn upwards from (x, y), growing with k
function tree(x, y, k) {
  if (k <= 0) return;
  const seg = (x0, y0, x1, y1, a, b) => { const q = sm(a, b, k); if (q <= 0) return; out.beginPath(); out.moveTo(x0, y0); out.lineTo(x0 + (x1 - x0) * q, y0 + (y1 - y0) * q); out.stroke(); };
  out.save(); out.strokeStyle = INK; out.lineWidth = 16; out.lineCap = "round";
  seg(x, y, x, y - 160, 0, 0.35);
  seg(x, y - 160, x - 270, y - 420, 0.35, 1);
  seg(x, y - 160, x + 270, y - 420, 0.35, 1);
  out.restore();
}

const PX = 46; // pixels per centimetre for the fang and its ruler
const SCENES = [
  { shots: ["hook"], draw(ts) {
    back("pl-dong-co", ts, 5);
    walk("pg-smilodon", 580 - 10 * ts, 1380, 840, ts, -1);
    ruler(110, 1640, PX, 19);
    fang(110, 1625, 18 * PX, sm(0.5, 2.0, ts));
    tag("NOT A TIGER", 230, 280, -0.03, 1, 96);
    tag("18 CM FANGS", 260, 460, 0.02, pop(2.4, ts), 80);
  } },
  { shots: ["1"], draw(ts) {
    back("pl-dong-co", ts, 6);
    tree(540, 1820, sm(0.2, 2.2, ts));
    walk("pg-ho", 270, 1380, 500, ts * 0.6, 1);
    walk("pg-smilodon", 810, 1380, 500, ts * 0.6 + 1, -1);
    tag("TIGERS & LIONS", 40, 1500, -0.02, pop(1.6, ts), 50);
    tag("SMILODON", 650, 1500, 0.02, pop(2.0, ts), 54);
    tag("ITS OWN BRANCH", 170, 280, -0.03, pop(0.4, ts), 82);
  } },
  { shots: ["2"], draw(ts) {
    back("pl-hac-in", ts, 7);
    const n = Math.floor(30 * sm(0.8, 4.5, ts));
    for (let i = 0; i < n; i++) skull(130 + (i % 6) * 164, 760 + Math.floor(i / 6) * 150, 0.68, 0.1 * (rnd(i, 1) - 0.5));
    tag("LA BREA TAR PITS", 120, 300, -0.03, pop(0.3, ts), 76);
    tag("2,000+ SKULLS", 230, 1660, 0.02, pop(3.0, ts), 84);
  } },
  { shots: ["kết"], draw(ts) {
    back("pl-dong-co", ts, 7);
    walk("pg-smilodon", 600 + 40 * ts, 1420, 860, ts * 0.7, 1);
    out.save(); out.globalAlpha = 0.55 * sm(1.5, 6, ts); out.fillStyle = "#14100a"; out.fillRect(0, 0, 1080, 1920); out.restore();
    tag("END OF THE ICE AGE", 110, 260, -0.03, pop(0.4, ts), 74);
    tag("10,000 YEARS AGO", 140, 1640, 0.02, pop(2.4, ts), 76);
  } },
];

start({ plates: PLATES, cuts: CUTS, scenes: SCENES, card: ["Into Deep Time", "SMILODON", "NOT A TIGER"] });
