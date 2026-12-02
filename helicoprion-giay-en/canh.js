// The paper-cut scenes of the Helicoprion short. The engine is giay/may.js; the layers are listed in anh.js.
// Mystery format: the bare tooth whorl and the question at frame 0, the wrong placements, the CT answer, the growth payoff.
// The camera pushes in from frame 0; labels stay outside the camera so they do not grow.
const PLATES = ["pl-bien"];
const CUTS = ["pg-heli-than"];
// which way the generated pieces face, found by looking at them: 1 means the piece faces left as generated
const LEFT = { than: 1 };
// where the head and lower jaw sit on pg-heli-than, as fractions of its width from the centre and of its height above its
// bottom, found on kiem.jpg; the fish is drawn facing left, so the head is at negative x
const JAW = { x: -0.34, y: 0.3 }, SNOUT = { x: -0.5, y: 0.45 }, THROAT = { x: -0.22, y: 0.35 };

// the generated skies have a pale paper border: draw them enlarged so it falls outside the frame
const back = (t, total) => { out.save(); out.translate(540, 960); out.scale(1.16, 1.16); out.translate(-540, -960); plate("pl-bien", t, total, 0.5); out.restore(); };
function bubbles(t) {
  for (let n = 0; n < 8; n++) { const k = (t * 0.3 + n * 0.13) % 1; out.save(); out.globalAlpha = 0.7 * (1 - k); out.strokeStyle = "#dff3f5"; out.lineWidth = 4; out.beginPath(); out.arc(100 + n * 125, 1850 - 1600 * k, 8 + 10 * rnd(n, 3), 0, 7); out.stroke(); out.restore(); }
}
// draws `fn` through a camera that pushes in from frame 0, drifting sideways by `dx` pixels a second
function cam(t, fn, { from = 1, rate = 0.035, cx = 540, cy = 1150, dx = 0 } = {}) {
  const k = from + rate * t;
  out.save(); out.translate(cx + dx * t, cy); out.scale(k, k); out.translate(-cx, -cy); fn(); out.restore();
}
// the fish, facing left, its bottom centre at (x, y)
const FISH = { w: 1000 };
const fish = (x, y, t, alpha = 1) => P("pg-heli-than", x, y + 12 * Math.sin(t * 1.6), FISH.w, { flip: LEFT.than !== 1, rot: 0.02 * Math.sin(t * 1.6), alpha, shadow: 0 });
// a point on the fish given as fractions (see JAW)
const on = (x, y, t, at) => [x + at.x * FISH.w, y + 12 * Math.sin(t * 1.6) - at.y * tall("pg-heli-than", FISH.w)];
// the tooth whorl, drawn here because the model drew a closed ring: one spiral of teeth, the oldest and smallest at the centre,
// each newer tooth larger and further out (Tapanila et al. 2013); w is its outer diameter, spin its turn in radians
function whorl(cx, cy, w, spin, alpha = 1) {
  if (alpha <= 0) return;
  const r = w / 2, n = 34;
  out.save(); out.translate(cx, cy); out.rotate(spin); out.globalAlpha = alpha;
  out.lineJoin = "round"; out.strokeStyle = "#2a1608";
  const at = (i) => { const k = i / n, a = i * 0.38, rho = r * (0.1 + 0.62 * k); return { a, rho, s: r * (0.06 + 0.26 * k) }; };
  out.lineWidth = r * 0.16; out.lineCap = "round"; out.strokeStyle = "#7a4e2c";
  out.beginPath(); for (let i = 0; i <= n; i++) { const { a, rho } = at(i); i ? out.lineTo(rho * Math.cos(a), rho * Math.sin(a)) : out.moveTo(rho * Math.cos(a), rho * Math.sin(a)); } out.stroke();
  for (let i = 0; i <= n; i++) {
    const { a, rho, s } = at(i), c = Math.cos(a), sn = Math.sin(a), tx = -sn, ty = c;
    const bx = rho * c, by = rho * sn;
    out.beginPath();
    out.moveTo(bx + tx * s * 0.45, by + ty * s * 0.45);
    out.lineTo(bx + c * s * 1.25, by + sn * s * 1.25);
    out.lineTo(bx - tx * s * 0.45, by - ty * s * 0.45);
    out.closePath();
    out.fillStyle = i % 2 ? "#f1e4c4" : "#e3cfa2"; out.fill();
    out.lineWidth = Math.max(3, s * 0.08); out.strokeStyle = "#2a1608"; out.stroke();
  }
  out.restore();
}
// a red cross over a wrong guess
function cross(x, y, r, k) {
  if (k <= 0) return;
  out.save(); out.globalAlpha = Math.min(1, k); out.strokeStyle = "#c8402f"; out.lineWidth = 16; out.lineCap = "round";
  out.beginPath(); out.moveTo(x - r, y - r); out.lineTo(x + r, y + r); out.moveTo(x + r, y - r); out.lineTo(x - r, y + r); out.stroke(); out.restore();
}
// a CT scan line sweeping left to right, k from 0 to 1
function scan(k) {
  if (k <= 0 || k >= 1) return;
  const x = 1080 * k;
  out.save(); out.globalAlpha = 0.55; out.fillStyle = "#9fe8ff"; out.fillRect(x - 10, 0, 20, 1920);
  out.globalAlpha = 0.18; out.fillRect(x - 90, 0, 180, 1920); out.restore();
}

const SCENES = [
  { shots: ["hook"], draw(ts) {
    cam(ts, () => {
      back(ts, 4);
      bubbles(ts);
      whorl(540, 960, 600, 0.35 * ts);
    }, { from: 1.02, rate: 0.05 });
    tag("WHERE DID THIS", 140, 330, -0.03, 1, 96);
    tag("SPIRAL GO?", 230, 520, 0.02, 1, 112);
  } },
  { shots: ["1"], draw(ts) {
    const x = 600, y = 1230, first = ts < 2.6;
    cam(ts, () => {
      back(ts, 4);
      bubbles(ts);
      fish(x, y, ts);
      const [wx, wy] = on(x, y, ts, first ? SNOUT : THROAT);
      whorl(wx - (first ? 90 : 0), wy - (first ? 60 : 0), first ? 260 : 220, 0.3 * ts, first ? 1 : 0.85);
      cross(wx - (first ? 90 : 0), wy - (first ? 60 : 0), 110, first ? sm(1.6, 2.1, ts) : sm(4.4, 4.9, ts));
    }, { rate: 0.03, dx: -5 });
    tag("OUTSIDE THE MOUTH?", 90, 380, -0.03, pop(0.4, ts), 74);
    tag("IN THE THROAT?", 170, 540, 0.02, pop(2.8, ts), 78);
  } },
  { shots: ["2"], draw(ts) {
    const x = 560, y = 1230;
    cam(ts, () => {
      back(ts, 4);
      bubbles(ts);
      fish(x, y, ts);
      const [wx, wy] = on(x, y, ts, JAW);
      whorl(wx, wy, 230, 0.3 * ts, 0.9 * sm(1.6, 2.4, ts));
      scan(sm(0.2, 2, ts));
    }, { rate: 0.04, cx: 380 });
    tag("2013: CT SCANS", 160, 380, -0.03, pop(0.3, ts), 90);
    tag("INSIDE THE LOWER JAW", 70, 540, 0.02, pop(2.2, ts), 70);
  } },
  { shots: ["kết"], draw(ts) {
    cam(ts, () => {
      back(ts, 6);
      bubbles(ts);
      rays(540, 0, ts);
      whorl(540, 1020, 520, 0.5 * ts);
    }, { rate: 0.03 });
    tag("NEW TEETH: AT THE BACK", 70, 1640, -0.02, pop(0.4, ts), 62);
    tag("OLD TEETH: KEPT", 210, 1790, 0.02, pop(2, ts), 64);
  } },
];

start({ plates: PLATES, cuts: CUTS, scenes: SCENES, card: ["Into Deep Time", '<span style="font-size:50px">HELICOPRION</span>', "THE SPIRAL JAW"] });
