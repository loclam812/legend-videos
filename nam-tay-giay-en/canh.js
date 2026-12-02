// The paper-cut scenes of the grasp-reflex short. The engine is giay/may.js; the layers are listed in anh.js.
// Mystery format: a newborn's grip and the question at frame 0, the ultrasound at 16 weeks, a baby monkey clinging to its leaping
// mother, the reflex fading. The ultrasound look is drawn by code; labels stay outside the camera so they do not grow.
const PLATES = ["pl-rung-thua"];
const CUTS = ["pc-nam", "pg-be-ngu", "pg-khi-me"];
// which way the generated pieces face, found by looking at them: 1 means the piece faces left as generated
const LEFT = { nam: 1, "be-ngu": 1, "khi-me": 1 };

const back = (t, total) => { out.save(); out.translate(540, 960); out.scale(1.16, 1.16); out.translate(-540, -960); plate("pl-rung-thua", t, total, 0.5); out.restore(); };
function paper(color) { out.save(); out.fillStyle = color; out.fillRect(0, 0, 1080, 1920); out.restore(); }
function cam(t, fn, { from = 1, rate = 0.035, cx = 540, cy = 1000, dx = 0 } = {}) {
  const k = from + rate * t;
  out.save(); out.translate(cx + dx * t, cy); out.scale(k, k); out.translate(-cx, -cy); fn(); out.restore();
}
const piece = (name, x, y, w, t, { bob = 6, alpha = 1 } = {}) => P(name, x, y + bob * Math.sin(t * 1.6), w, { flip: LEFT[name.slice(3)] !== 1, alpha, shadow: 0 });
// an ultrasound screen: a dark fan of grainy grey with the picture drawn inside it in grey
function ultrasound(t, fn) {
  out.save(); paper("#101418");
  out.beginPath(); out.moveTo(540, 520); out.arc(540, 520, 980, Math.PI * 0.27, Math.PI * 0.73); out.closePath();
  out.fillStyle = "#2b3036"; out.fill(); out.save(); out.clip();
  for (let n = 0; n < 900; n++) { out.globalAlpha = 0.25 * rnd(n, 1); out.fillStyle = "#c9d1d6"; out.fillRect(rnd(n, 2) * 1080, 520 + rnd(n + Math.floor(t * 12), 3) * 1000, 3, 3); }
  out.globalAlpha = 1; out.filter = "grayscale(1) contrast(1.3) brightness(1.25)"; fn(); out.filter = "none";
  out.restore(); out.restore();
}

const SCENES = [
  { shots: ["hook"], draw(ts) {
    paper("#f4e6d4");
    const squeeze = 1 + 0.025 * Math.max(0, Math.sin(ts * 3));
    cam(ts, () => { out.save(); out.translate(540, 1000); out.scale(squeeze, squeeze); out.translate(-540, -1000); piece("pc-nam", 540, 1280, 900, ts, { bob: 0 }); out.restore(); }, { from: 1.03, rate: 0.05 });
    tag("WHY DO BABIES GRIP?", 70, 330, -0.03, 1, 72);
  } },
  { shots: ["1"], draw(ts) {
    ultrasound(ts, () => cam(ts, () => piece("pg-be-ngu", 540, 1250, 720, ts, { bob: 4 }), { rate: 0.03 }));
    tag("ULTRASOUND", 280, 330, -0.03, pop(0.3, ts), 84);
    tag("16 WEEKS: A GRIP", 150, 490, 0.02, pop(1.6, ts), 80);
  } },
  { shots: ["2"], draw(ts) {
    const hopY = -120 * Math.max(0, Math.sin(Math.min(1, (ts % 1.6) / 0.9) * Math.PI));
    cam(ts, () => { back(ts, 5); piece("pg-khi-me", 620 - 40 * ts, 1290 + hopY, 640, ts, { bob: 0 }); }, { rate: 0.03, cy: 1050 });
    tag("BABY MONKEYS", 230, 330, -0.03, pop(0.3, ts), 84);
    tag("HOLD ON AS SHE LEAPS", 70, 490, 0.02, pop(1.5, ts), 74);
  } },
  { shots: ["kết"], draw(ts) {
    paper("#f4e6d4");
    rays(540, 0, ts);
    cam(ts, () => piece("pg-be-ngu", 540, 1300, 640, ts, { bob: 3 }), { rate: 0.03, cy: 1300 });
    tag("FADES BY ABOUT 6 MONTHS", 50, 1640, -0.02, pop(0.6, ts), 64);
  } },
];

start({ plates: PLATES, cuts: CUTS, scenes: SCENES, card: ["Into Deep Time", '<span style="font-size:50px">A BABY\'S GRIP</span>', "AN OLD REFLEX"] });
