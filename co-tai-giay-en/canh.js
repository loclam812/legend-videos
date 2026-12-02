// The paper-cut scenes of the ear-muscles short. The engine is giay/may.js; the layers are listed in anh.js.
// Mystery format: the muscles around your ear and the claim at frame 0, a dog turning toward a sound, the muscles left idle,
// the 2024 listening study. The muscles and sound waves are drawn by code; labels stay outside the camera.
const PLATES = ["pl-dong"];
const CUTS = ["pg-dau", "pg-cho"];
// which way the generated pieces face, found by looking at them: 1 means the piece faces left as generated
const LEFT = { dau: 1, cho: 1 };
// points on the pieces as fractions of their width from the centre and of their height above their bottom, found on a grid
const EAR = { x: 0.1, y: 0.81 }, DOG_EAR = { x: -0.23, y: 0.88 };
const INK = "#2a1608", MUSCLE = "#c8402f", IDLE = "#b9a99a", WAVE = "#4fa3d9";

const back = (t, total) => { out.save(); out.translate(540, 960); out.scale(1.16, 1.16); out.translate(-540, -960); plate("pl-dong", t, total, 0.5); out.restore(); };
function paper(color) { out.save(); out.fillStyle = color; out.fillRect(0, 0, 1080, 1920); out.restore(); }
function cam(t, fn, { from = 1, rate = 0.035, cx = 540, cy = 1000, dx = 0 } = {}) {
  const k = from + rate * t;
  out.save(); out.translate(cx + dx * t, cy); out.scale(k, k); out.translate(-cx, -cy); fn(); out.restore();
}
const piece = (name, x, y, w, t, bob = 4) => P(name, x, y + bob * Math.sin(t * 1.6), w, { flip: LEFT[name.slice(3)] !== 1, alpha: 1, shadow: 0 });
const on = (name, x, y, w, t, at, bob = 4) => [x + at.x * w, y + bob * Math.sin(t * 1.6) - at.y * tall(name, w)];
// the three muscles around an ear at (x, y): above, in front and behind; `beat` from 0 (still) to 1 (working hard)
function muscles(x, y, t, color, beat) {
  out.save(); out.lineCap = "round";
  const w = 30 + 12 * beat * (0.5 + 0.5 * Math.sin(t * 9));
  for (const [x0, y0, x1, y1] of [[-60, -150, 90, -170], [-150, -10, -80, 20], [90, 40, 200, 20]]) {
    out.strokeStyle = INK; out.lineWidth = w + 10; out.beginPath(); out.moveTo(x + x0, y + y0); out.lineTo(x + x1, y + y1); out.stroke();
    out.strokeStyle = color; out.lineWidth = w; out.stroke();
  }
  out.restore();
}
// sound arriving from the right at (x, y)
function waves(x, y, t, k = 1) {
  if (k <= 0) return;
  out.save(); out.strokeStyle = WAVE; out.lineWidth = 10; out.lineCap = "round";
  for (let n = 0; n < 3; n++) { const p = (t * 0.7 + n / 3) % 1; out.globalAlpha = k * (1 - p); out.beginPath(); out.arc(x + 420 - 300 * p, y, 60 + 80 * (1 - p), Math.PI * 0.75, Math.PI * 1.25); out.stroke(); }
  out.restore();
}

const HEAD = { x: 470, y: 2560, w: 620 };
const head = (ts, color, beat, sound = 0) => {
  piece("pg-dau", HEAD.x, HEAD.y, HEAD.w, ts);
  const [ex, ey] = on("pg-dau", HEAD.x, HEAD.y, HEAD.w, ts, EAR);
  muscles(ex, ey, ts, color, beat);
  waves(ex + 120, ey, ts, sound);
};
const SCENES = [
  { shots: ["hook"], draw(ts) {
    paper("#e7e0d0");
    cam(ts, () => head(ts, MUSCLE, 0.4), { from: 1.02, rate: 0.05, cx: 520, cy: 950 });
    tag("EAR-MOVING MUSCLES", 70, 300, -0.03, 1, 78);
    tag("MOST CAN'T USE THEM", 80, 460, 0.02, pop(1.6, ts), 74);
  } },
  { shots: ["1"], draw(ts) {
    const x = 520, y = 1290, w = 760;
    cam(ts, () => {
      back(ts, 5);
      piece("pg-cho", x, y, w, ts);
      const [ex, ey] = on("pg-cho", x, y, w, ts, DOG_EAR);
      waves(ex + 120, ey, ts, sm(0.2, 0.8, ts));
    }, { rate: 0.035, cy: 1000 });
    tag("CATS AND DOGS", 210, 330, -0.03, pop(0.3, ts), 84);
    tag("TURN TOWARD A SOUND", 70, 490, 0.02, pop(1.6, ts), 66);
  } },
  { shots: ["2"], draw(ts) {
    paper("#e7e0d0");
    cam(ts, () => head(ts, ts < 1.2 ? MUSCLE : IDLE, 0), { rate: 0.04, cx: 560, cy: 950 });
    tag("THE SKILL: LOST", 170, 300, -0.03, pop(0.6, ts), 82);
    tag("THE MUSCLES: STILL HERE", 40, 460, 0.02, pop(2, ts), 60);
  } },
  { shots: ["kết"], draw(ts) {
    paper("#e7e0d0");
    rays(540, 0, ts);
    cam(ts, () => head(ts, MUSCLE, sm(1, 2, ts), 1), { rate: 0.03, cx: 540, cy: 950 });
    tag("2024 STUDY", 260, 1620, -0.02, pop(0.4, ts), 76);
    tag("STRAINING TO HEAR", 120, 1770, 0.02, pop(2, ts), 72);
  } },
];

start({ plates: PLATES, cuts: CUTS, scenes: SCENES, card: ["Into Deep Time", '<span style="font-size:50px">YOUR EAR MUSCLES</span>', "A NEURAL FOSSIL"] });
