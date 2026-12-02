// The paper-cut scenes of the blind-spot short. The engine is giay/may.js; the layers are listed in anh.js.
// Mystery format: an eye with its blind spot and the claim at frame 0, the backwards retina, the fibres leaving through one hole,
// the octopus. The eye is drawn by code; labels stay outside the camera so they do not grow.
const PLATES = ["pl-bien"];
const CUTS = ["pg-bach-tuoc"];
// which way the generated pieces face, found by looking at them: 1 means the piece faces left as generated
const LEFT = { "bach-tuoc": 1 };
const INK = "#2a1608", WHITE = "#f7f1e4", LIGHT = "#f2c14e", ROD = "#9b7fd1", NERVE = "#e8833a", RETINA = "#e9a6a0";

const back = (t, total) => { out.save(); out.translate(540, 960); out.scale(1.16, 1.16); out.translate(-540, -960); plate("pl-bien", t, total, 0.5); out.restore(); };
function paper(color) { out.save(); out.fillStyle = color; out.fillRect(0, 0, 1080, 1920); out.restore(); }
function cam(t, fn, { from = 1, rate = 0.035, cx = 540, cy = 1000, dx = 0 } = {}) {
  const k = from + rate * t;
  out.save(); out.translate(cx + dx * t, cy); out.scale(k, k); out.translate(-cx, -cy); fn(); out.restore();
}
const piece = (name, x, y, w, t, bob = 10) => P(name, x, y + bob * Math.sin(t * 1.4), w, { flip: LEFT[name.slice(3)] !== 1, alpha: 1, shadow: 0 });
// a cut through an eye at (cx, cy), light coming in from the left; the retina lines the back, its rods point away from the light,
// its nerve fibres run over its inner face to the optic disc and leave as the optic nerve. `flow` animates the fibres, `spot` lights
// the disc.
const R = 300, DISC = 0.22;
function eye(cx, cy, t, { flow = 0, spot = 0, rays = 1 } = {}) {
  out.save(); out.translate(cx, cy); out.lineCap = "round"; out.lineJoin = "round";
  out.strokeStyle = INK; out.lineWidth = 120; out.beginPath(); out.moveTo(R - 20, R * Math.sin(DISC)); out.lineTo(R + 300, R * Math.sin(DISC) + 40); out.stroke();
  out.strokeStyle = "#f0d9a8"; out.lineWidth = 104; out.stroke();
  out.beginPath(); out.arc(0, 0, R, 0, 7); out.fillStyle = WHITE; out.fill(); out.lineWidth = 12; out.strokeStyle = INK; out.stroke();
  out.beginPath(); out.arc(-R + 20, 0, 140, Math.PI * 0.62, Math.PI * 1.38); out.fillStyle = "#d8ecf2"; out.fill(); out.lineWidth = 8; out.stroke();
  out.beginPath(); out.ellipse(-R + 110, 0, 38, 110, 0, 0, 7); out.fillStyle = "#cfe6c8"; out.fill(); out.lineWidth = 8; out.stroke();
  out.save(); out.globalAlpha = rays; out.strokeStyle = LIGHT; out.lineWidth = 8; out.setLineDash([30, 18]); out.lineDashOffset = -t * 120;
  for (const y0 of [-90, 0, 90]) { out.beginPath(); out.moveTo(-R - 260, y0); out.lineTo(-R + 110, y0 * 0.6); out.lineTo(R * Math.cos(-y0 / 400) - 60, -y0 * 0.7); out.stroke(); }
  out.restore();
  out.lineWidth = 46; out.strokeStyle = RETINA; out.beginPath(); out.arc(0, 0, R - 34, -1.25, 1.25); out.stroke();
  for (let a = -1.2; a <= 1.2; a += 0.06) {
    if (Math.abs(a - DISC) < 0.07) continue;
    const c = Math.cos(a), s = Math.sin(a);
    out.strokeStyle = ROD; out.lineWidth = 9; out.beginPath(); out.moveTo((R - 44) * c, (R - 44) * s); out.lineTo((R - 14) * c, (R - 14) * s); out.stroke();
    out.beginPath(); out.arc((R - 14) * c, (R - 14) * s, 7, 0, 7); out.fillStyle = ROD; out.fill();
  }
  out.strokeStyle = NERVE; out.lineWidth = 6; out.setLineDash([16, 10]); out.lineDashOffset = -t * 60 * flow;
  for (const from of [-1.15, -0.7, -0.25, 0.7, 1.15]) {
    out.beginPath();
    for (let i = 0; i <= 20; i++) { const a = from + (DISC - from) * (i / 20), r = R - 66 - 8 * Math.sin(Math.PI * i / 20); i ? out.lineTo(r * Math.cos(a), r * Math.sin(a)) : out.moveTo(r * Math.cos(a), r * Math.sin(a)); }
    out.lineTo((R + 40) * Math.cos(DISC), (R + 40) * Math.sin(DISC)); out.stroke();
  }
  out.setLineDash([]);
  const dx = (R - 30) * Math.cos(DISC), dy = (R - 30) * Math.sin(DISC);
  out.beginPath(); out.arc(dx, dy, 30, 0, 7); out.fillStyle = INK; out.fill();
  if (spot > 0) { out.save(); out.strokeStyle = LIGHT; out.lineWidth = 8; for (let n = 0; n < 2; n++) { const k = (t * 0.8 + n / 2) % 1; out.globalAlpha = spot * (1 - k); out.beginPath(); out.arc(dx, dy, 40 + 70 * k, 0, 7); out.stroke(); } out.restore(); }
  out.restore();
  return [cx + dx, cy + dy];
}

const SCENES = [
  { shots: ["hook"], draw(ts) {
    paper("#e4eef0");
    cam(ts, () => eye(460, 980, ts, { spot: 1 }), { from: 1.02, rate: 0.05, cx: 620, cy: 1000 });
    tag("YOUR BLIND SPOT", 140, 330, -0.03, 1, 88);
    tag("IN EVERY EYE", 230, 490, 0.02, pop(1.4, ts), 84);
  } },
  { shots: ["1"], draw(ts) {
    paper("#e4eef0");
    cam(ts, () => eye(460, 980, ts, { rays: 1 }), { from: 1 + 1.1 * sm(0.4, 1.8, ts), rate: 0, cx: 700, cy: 900 });
    tag("BUILT BACKWARDS", 150, 330, -0.03, pop(0.3, ts), 84);
    tag("SENSORS FACE AWAY", 110, 490, 0.02, pop(2.0, ts), 78);
  } },
  { shots: ["2"], draw(ts) {
    paper("#e4eef0");
    cam(ts, () => eye(460, 980, ts, { flow: 1, spot: sm(2.4, 3.0, ts) }), { rate: 0.035, cx: 720, cy: 1050 });
    tag("WIRES OUT THROUGH ONE HOLE", 30, 330, -0.03, pop(0.3, ts), 58);
    tag("NOTHING SEES HERE", 130, 490, 0.02, pop(2.6, ts), 78);
  } },
  { shots: ["kết"], draw(ts) {
    cam(ts, () => { back(ts, 6); rays(540, 0, ts); piece("pg-bach-tuoc", 560 - 20 * ts, 1330, 600, ts); }, { rate: 0.03, cy: 1300 });
    tag("OCTOPUS: FACING THE LIGHT", 40, 1620, -0.02, pop(0.5, ts), 58);
    tag("OURS? STILL A MYSTERY", 110, 1770, 0.02, pop(2.4, ts), 64);
  } },
];

start({ plates: PLATES, cuts: CUTS, scenes: SCENES, card: ["Into Deep Time", '<span style="font-size:50px">YOUR BLIND SPOT</span>', "AN EYE BUILT BACKWARDS"] });
