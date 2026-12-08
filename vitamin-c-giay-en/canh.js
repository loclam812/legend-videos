// The paper-cut scenes of the vitamin C short. The engine is giay/may.js; the layers are listed in anh.js.
// Mystery format: the orange and the claim at frame 0, the broken gene, monkeys, apes and a person sharing it, then the
// guinea pig and the bat. The DNA is drawn by code.
const PLATES = ["pl-rung-thua"];
const CUTS = ["pc-cam", "pg-nguoi", "pg-khi", "pg-tinh-tinh", "pg-chuot-lang", "pg-doi"];
// which way the generated pieces face, found by looking at them: 1 means the piece faces left as generated
const LEFT = { nguoi: 1, khi: 1, "tinh-tinh": 1, "chuot-lang": 1 };
const INK = "#2a1608", GOLD = "#f2c14e";

const back = (t, total) => { out.save(); out.translate(540, 960); out.scale(1.16, 1.16); out.translate(-540, -960); plate("pl-rung-thua", t, total, 0.5); out.restore(); };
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
// a stretch of DNA from x0 to x1 at height y; grey draws it dead
function helix(y, t, { x0 = 40, x1 = 1040, amp = 70, grey = 0, hot = 0 } = {}) {
  out.save(); out.lineCap = "round";
  for (let x = x0 + 20; x <= x1 - 10; x += 40) {
    const p = x * 0.012 + t * 1.5;
    out.strokeStyle = grey ? "#bdb6a8" : hot ? GOLD : "#cfc2a6"; out.lineWidth = hot && !grey ? 12 : 8;
    out.beginPath(); out.moveTo(x, y + amp * Math.sin(p)); out.lineTo(x, y - amp * Math.sin(p)); out.stroke();
  }
  for (const sgn of [1, -1]) {
    out.beginPath();
    for (let x = x0; x <= x1; x += 10) { const yy = y + sgn * amp * Math.sin(x * 0.012 + t * 1.5); x === x0 ? out.moveTo(x, yy) : out.lineTo(x, yy); }
    out.strokeStyle = INK; out.lineWidth = 16; out.stroke();
    out.strokeStyle = grey ? "#9a9488" : sgn > 0 ? "#4fa3d9" : "#c8402f"; out.lineWidth = 9; out.stroke();
  }
  out.restore();
}
// DNA whose gold middle stretch (the gene) cracks into two dead grey pieces that drop out of line as k goes from 0 to 1
function brokenGene(y, t, k, { a = 400, b = 680, amp = 70 } = {}) {
  helix(y, t, { x0: 40, x1: a, amp });
  helix(y, t, { x0: b, x1: 1040, amp });
  const m = (a + b) / 2, dead = k > 0.35 ? 1 : 0;
  for (const [x0, x1, s] of [[a + 8, m - 6, -1], [m + 6, b - 8, 1]]) {
    out.save(); out.translate((x0 + x1) / 2, y); out.rotate(s * 0.22 * k); out.translate(-(x0 + x1) / 2, -y + 70 * k);
    helix(y, t, { x0, x1, amp, grey: dead, hot: 1 });
    out.restore();
  }
  if (k > 0 && k < 1) { out.save(); out.globalAlpha = 1 - k; out.strokeStyle = GOLD; out.lineWidth = 10; out.beginPath(); out.arc(m, y, 60 + 120 * k, 0, 7); out.stroke(); out.restore(); }
}

const SCENES = [
  { shots: ["hook"], draw(ts) {
    paper("#f6e7cf");
    cam(ts, () => { piece("pc-cam", 540, 1150, 620, ts, { dir: 1, bob: 5 }); }, { from: 1.02, rate: 0.05, cy: 950 });
    tag("MOST ANIMALS MAKE IT", 90, 300, -0.03, 1, 64);
    tag("YOU CAN'T", 290, 450, 0.02, pop(2.0, ts), 92);
  } },
  { shots: ["1"], draw(ts) {
    paper("#f1e1cf");
    cam(ts, () => { brokenGene(900, ts, sm(1.6, 2.8, ts)); }, { rate: 0.03, cy: 900 });
    tag("THE VITAMIN C GENE", 90, 360, -0.03, pop(0.3, ts), 76);
    tag("STILL THERE, BROKEN", 80, 1560, 0.02, pop(2.0, ts), 74);
  } },
  { shots: ["2"], draw(ts) {
    cam(ts, () => {
      back(ts, 7);
      piece("pg-khi", 230, 1250, 360, ts, { dir: 1 });
      piece("pg-tinh-tinh", 590, 1260, 280, ts, { dir: -1, bob: 4 });
      piece("pg-nguoi", 890, 1280, 160, ts, { dir: -1, bob: 3 });
    }, { rate: 0.03 });
    brokenGene(420, ts, 1, { amp: 55 });
    tag("SAME BROKEN COPY", 150, 1600, -0.03, pop(0.6, ts), 72);
    tag("60+ MILLION YEARS AGO", 90, 1750, 0.02, pop(3.4, ts), 66);
  } },
  { shots: ["kết"], draw(ts) {
    cam(ts, () => {
      back(ts, 6);
      piece("pg-doi", 780, 1130, 380, ts, { dir: 1, bob: 18 });
      piece("pg-chuot-lang", 320, 1260, 400, ts, { dir: 1, bob: 3 });
      piece("pc-cam", 560, 1280, 200, ts, { dir: 1, bob: 2 });
    }, { rate: 0.03 });
    tag("GUINEA PIGS", 50, 1590, -0.03, pop(0.3, ts), 60);
    tag("SOME BATS", 620, 1590, 0.02, pop(1.3, ts), 60);
    tag("NEED IT FROM FOOD TOO", 110, 1750, -0.02, pop(2.6, ts), 58);
  } },
];

start({ plates: PLATES, cuts: CUTS, scenes: SCENES, card: ["Into Deep Time", '<span style="font-size:50px">VITAMIN C</span>', "A BROKEN GENE"] });
