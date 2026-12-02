// The paper-cut scenes of the fish-fin short. The engine is giay/may.js; the layers are listed in anh.js.
// Mystery format: arm bones inside a fin and the claim at frame 0, Tiktaalik, the one-two-many plan side by side, the fish
// propping itself up. The bones are drawn by code; labels stay outside the camera.
const PLATES = ["pl-ao"];
const CUTS = ["pg-tik"];
// which way the generated pieces face, found by looking at them: 1 means the piece faces left as generated
const LEFT = { tik: 1 };
const INK = "#2a1608", ONE = "#f2c14e", TWO_A = "#e8833a", TWO_B = "#4fa3d9", MANY = "#efe6d0", FIN = "#7fae8a";

const back = (t, total) => { out.save(); out.translate(540, 960); out.scale(1.16, 1.16); out.translate(-540, -960); plate("pl-ao", t, total, 0.5); out.restore(); };
function paper(color) { out.save(); out.fillStyle = color; out.fillRect(0, 0, 1080, 1920); out.restore(); }
function cam(t, fn, { from = 1, rate = 0.035, cx = 540, cy = 1000, dx = 0 } = {}) {
  const k = from + rate * t;
  out.save(); out.translate(cx + dx * t, cy); out.scale(k, k); out.translate(-cx, -cy); fn(); out.restore();
}
const piece = (name, x, y, w, t, bob = 8) => P(name, x, y + bob * Math.sin(t * 1.4), w, { flip: LEFT[name.slice(3)] !== 1, alpha: 1, shadow: 0 });
function bone(x0, y0, x1, y1, w, color, k = 1) {
  if (k <= 0) return;
  out.save(); out.globalAlpha = Math.min(1, k); out.lineCap = "round";
  out.strokeStyle = INK; out.lineWidth = w + 10; out.beginPath(); out.moveTo(x0, y0); out.lineTo(x1, y1); out.stroke();
  out.strokeStyle = color; out.lineWidth = w; out.stroke();
  for (const [x, y] of [[x0, y0], [x1, y1]]) { out.beginPath(); out.arc(x, y, w * 0.62, 0, 7); out.fillStyle = INK; out.fill(); out.beginPath(); out.arc(x, y, w * 0.62 - 5, 0, 7); out.fillStyle = color; out.fill(); }
  out.restore();
}
// a limb skeleton from the shoulder at (x, y) pointing right, turned by `rot`: one bone, two bones, many; `fin` gives the
// fish version (short and wide, with fin rays), otherwise a human arm with fingers. k1, k2, k3 bring each part in.
function limb(x, y, s, rot, fin, k1, k2, k3, t = 0) {
  out.save(); out.translate(x, y); out.rotate(rot); out.scale(s, s);
  const L1 = fin ? 150 : 300, L2 = fin ? 120 : 240;
  if (fin && k3 > 0) { out.save(); out.globalAlpha = 0.55 * Math.min(1, k3); out.fillStyle = FIN; out.beginPath(); out.moveTo(L1, -70); out.quadraticCurveTo(L1 + L2 + 330, -150, L1 + L2 + 380, 0); out.quadraticCurveTo(L1 + L2 + 330, 150, L1, 70); out.fill(); out.restore(); }
  bone(0, 0, L1, 0, fin ? 54 : 42, ONE, k1);
  bone(L1 + 10, -24, L1 + L2, -30, fin ? 34 : 26, TWO_A, k2);
  bone(L1 + 10, 24, L1 + L2, 30, fin ? 34 : 26, TWO_B, k2);
  if (k3 > 0) {
    const x0 = L1 + L2 + 40;
    if (fin) {
      for (let i = 0; i < 7; i++) { const a = -0.5 + i * 0.16; bone(x0 + 40 * i * 0.3, 30 * (i - 3) * 0.4, x0 + 40 * i * 0.3 + 70 * Math.cos(a), 30 * (i - 3) * 0.4 + 70 * Math.sin(a), 18, MANY, k3); }
      out.save(); out.globalAlpha = Math.min(1, k3); out.strokeStyle = INK; out.lineWidth = 4;
      for (let i = 0; i < 12; i++) { const a = -0.55 + i * 0.1; out.beginPath(); out.moveTo(x0 + 110, 0); out.lineTo(x0 + 110 + 220 * Math.cos(a), 220 * Math.sin(a)); out.stroke(); }
      out.restore();
    } else {
      for (let i = 0; i < 8; i++) { const cx = x0 + 34 * (i % 2), cy = -60 + 34 * Math.floor(i / 2); out.save(); out.globalAlpha = Math.min(1, k3); out.beginPath(); out.arc(cx, cy, 17, 0, 7); out.fillStyle = INK; out.fill(); out.beginPath(); out.arc(cx, cy, 12, 0, 7); out.fillStyle = MANY; out.fill(); out.restore(); }
      for (let f = 0; f < 5; f++) { const yy = -80 + f * 40, a = (f - 2) * 0.16; let px = x0 + 80, py = yy; for (let j = 0; j < 3; j++) { const nx = px + (60 - 12 * j) * Math.cos(a), ny = py + (60 - 12 * j) * Math.sin(a); bone(px, py, nx, ny, 14, MANY, k3); px = nx + 6 * Math.cos(a); py = ny + 6 * Math.sin(a); } }
    }
  }
  out.restore();
}

const SCENES = [
  { shots: ["hook"], draw(ts) {
    paper("#e3ece2");
    cam(ts, () => {
      limb(50, 1000, 1.55, -0.05 + 0.03 * Math.sin(ts * 1.4), true, 1, 1, 1, ts);
    }, { from: 1.02, rate: 0.05, cx: 540, cy: 1000 });
    tag("YOUR ELBOW AND WRIST", 50, 330, -0.03, 1, 66);
    tag("FROM A FISH FIN?", 160, 490, 0.02, pop(1.3, ts), 84);
  } },
  { shots: ["1"], draw(ts) {
    cam(ts, () => { back(ts, 5); piece("pg-tik", 560, 1280, 980, ts); }, { rate: 0.035, dx: -6, cy: 1100 });
    tag("TIKTAALIK", 300, 330, -0.03, pop(0.2, ts), 96);
    tag("A NECK AND A WRIST", 110, 500, 0.02, pop(2.4, ts), 76);
  } },
  { shots: ["2"], draw(ts) {
    paper("#e3ece2");
    const k1 = sm(0.1, 0.5, ts), k2 = sm(0.9, 1.3, ts), k3 = sm(1.7, 2.2, ts);
    cam(ts, () => {
      limb(70, 760, 1.4, 0, true, k1, k2, k3);
      limb(70, 1150, 1.1, 0, false, k1, k2, k3);
    }, { rate: 0.03, cy: 950 });
    tag("1 BONE", 40, 330, -0.04, pop(0.1, ts), 64);
    tag("2 BONES", 370, 400, 0.03, pop(0.9, ts), 64);
    tag("MANY", 780, 330, -0.02, pop(1.7, ts), 64);
    tag("FIN", 860, 610, 0.02, pop(2.4, ts), 66);
    tag("ARM", 860, 1210, -0.02, pop(2.6, ts), 66);
  } },
  { shots: ["kết"], draw(ts) {
    cam(ts, () => { back(ts, 6); rays(540, 0, ts); piece("pg-tik", 540, 1260 - 20 * sm(0.5, 2.5, ts), 900, ts, 4); }, { rate: 0.03, cy: 1100 });
    tag("375 MILLION YEARS AGO", 70, 1640, -0.02, pop(0.6, ts), 70);
  } },
];

start({ plates: PLATES, cuts: CUTS, scenes: SCENES, card: ["Into Deep Time", '<span style="font-size:50px">YOUR ARM</span>', "BEGAN AS A FIN"] });
