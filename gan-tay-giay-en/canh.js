// The paper-cut scenes of the palmaris longus short. The engine is giay/may.js; the layers are listed in anh.js.
// Mystery format: a forearm doing the thumb-to-little-finger test with the claim at frame 0, two arms side by side (one without
// the tendon), the surgeon, then the gibbon. The forearm, the hand and the tendon are drawn by code: the model does not draw a
// pinched hand on request.
const PLATES = ["pl-rung"];
const CUTS = ["pg-bac-si", "pg-vuon"];
const INK = "#2a1608", FLESH = "#f2c3b0", SHADE = "#d99c86", CORD = "#fff1e2", GOLD = "#f2c14e", SLEEVE = "#3f7d4a";

const back = (t, total) => { out.save(); out.translate(540, 960); out.scale(1.16, 1.16); out.translate(-540, -960); plate("pl-rung", t, total, 0.5); out.restore(); };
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
// a stroke drawn twice: a dark outline under a coloured core
function inked(path, color, lw) {
  out.save(); out.lineCap = "round"; out.lineJoin = "round";
  out.strokeStyle = INK; out.lineWidth = lw + 16; path(); out.stroke();
  out.strokeStyle = color; out.lineWidth = lw; path(); out.stroke();
  out.restore();
}
// a right forearm seen from the palm side, wrist at (0, 0) and elbow far below, drawn at scale s around (x, y). `pinch` (0..1)
// curls the thumb and the little finger together; `flex` (0..1) bends the wrist towards the viewer (the palm foreshortens) and
// raises the tendon, if this arm has one.
function arm(x, y, s, { pinch = 1, flex = 1, tendon = true } = {}) {
  out.save(); out.translate(x, y); out.scale(s, s);
  out.beginPath(); out.moveTo(-150, 0); out.lineTo(-190, 900); out.lineTo(190, 900); out.lineTo(150, 0); out.closePath();
  out.fillStyle = FLESH; out.fill(); out.lineWidth = 10; out.strokeStyle = INK; out.stroke();
  out.beginPath(); out.rect(-200, 640, 400, 300); out.fillStyle = SLEEVE; out.fill(); out.stroke();
  // the crease of the wrist
  out.strokeStyle = SHADE; out.lineWidth = 6; out.beginPath(); out.moveTo(-120, 18); out.quadraticCurveTo(0, 34, 120, 18); out.stroke();
  out.save(); out.scale(1, 1 - 0.22 * flex);
  const finger = (x0, y0, x1, y1, cx, cy, lw) => inked(() => { out.beginPath(); out.moveTo(x0, y0); out.quadraticCurveTo(cx, cy, x1, y1); }, FLESH, lw);
  for (const [fx, len] of [[-55, 250], [20, 275], [92, 250]]) finger(fx, -330, fx * 1.05, -330 - len, fx * 1.02, -330 - len / 2, 66);
  out.beginPath(); out.moveTo(-150, 0); out.quadraticCurveTo(-175, -170, -150, -340); out.quadraticCurveTo(0, -380, 150, -320); out.quadraticCurveTo(190, -150, 150, 0); out.closePath();
  out.fillStyle = FLESH; out.fill(); out.lineWidth = 10; out.strokeStyle = INK; out.stroke();
  out.strokeStyle = SHADE; out.lineWidth = 6;
  out.beginPath(); out.moveTo(-140, -200); out.quadraticCurveTo(-20, -170, 120, -230); out.stroke();
  out.beginPath(); out.moveTo(100, -40); out.quadraticCurveTo(10, -150, 30, -300); out.stroke();
  // the little finger (viewer's left) curls over the palm and the thumb (viewer's right) swings across to meet it
  const meet = [-15, -250], mix = (a, b) => a + (b - a) * pinch;
  finger(-118, -325, mix(-130, meet[0] - 8), mix(-560, meet[1]), mix(-125, -175), mix(-450, -430), 56);
  finger(150, -70, mix(250, meet[0] + 8), mix(-260, meet[1]), mix(210, 240), mix(-160, -250), 70);
  if (pinch >= 1) { out.beginPath(); out.arc(meet[0], meet[1], 16, 0, 7); out.fillStyle = GOLD; out.fill(); out.lineWidth = 6; out.strokeStyle = INK; out.stroke(); }
  out.restore();
  if (tendon) {
    const k = sm(0, 1, flex);
    out.save(); out.globalAlpha = 0.25 + 0.75 * k;
    inked(() => { out.beginPath(); out.moveTo(-6, 330); out.quadraticCurveTo(-3, 160, 0, -10); }, CORD, 10 + 12 * k);
    out.restore();
  }
  out.restore();
}

const ARM = { x: 560, y: 960, s: 0.92 };
const SCENES = [
  { shots: ["hook"], draw(ts) {
    paper("#f1e6d6");
    const f = sm(1.4, 2.6, ts);
    cam(ts, () => arm(ARM.x, ARM.y, ARM.s, { pinch: 1, flex: f }), { from: 1.0, rate: 0.03, cy: 1000 });
    tag("THUMB TO LITTLE FINGER", 70, 200, -0.03, 1, 62);
    tag("SEE A TENDON?", 220, 1620, 0.02, pop(2.4, ts), 92);
  } },
  { shots: ["1"], draw(ts) {
    paper("#f1e6d6");
    arm(290, 900, 0.62, { flex: 1 });
    arm(800, 900, 0.62, { flex: 1, tendon: false });
    glow(290, 900 + 100, ts, 50);
    tag("PALMARIS LONGUS", 120, 230, -0.03, pop(0.3, ts), 80);
    tag("~1 IN 5: NONE", 560, 1620, 0.03, pop(2.2, ts), 60);
  } },
  { shots: ["2"], draw(ts) {
    back(ts, 6);
    P("pg-bac-si", 540, 1900 + 6 * Math.sin(ts * 1.4), 640, { shadow: 0 });
    tag("GRIP: LITTLE OR NO CHANGE", 50, 230, -0.03, pop(0.3, ts), 66);
    tag("A SPARE PART FOR SURGEONS", 50, 1640, 0.02, pop(2.4, ts), 56);
  } },
  { shots: ["kết"], draw(ts) {
    const w = 440, h = tall("pg-vuon", w), grip = [560, 980];
    cam(ts, () => {
      back(ts, 7);
      out.save(); out.translate(grip[0], grip[1]); out.rotate(0.12 * Math.sin(ts * 1.6)); P("pg-vuon", 0, h, w, { shadow: 0 }); out.restore();
    }, { rate: 0.02, cy: 900 });
    tag("GIBBONS: ALWAYS", 160, 1650, -0.02, pop(0.3, ts), 70);
    tag("ORANGUTANS: ALWAYS", 120, 1790, 0.02, pop(1.4, ts), 66);
  } },
];

start({ plates: PLATES, cuts: CUTS, scenes: SCENES, card: ["Into Deep Time", '<span style="font-size:50px">THE SPARE TENDON</span>', "ONE IN FIVE HAVE NONE"] });
