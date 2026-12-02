// The paper-cut scenes of the appendix short. The engine is giay/may.js; the layers are listed in anh.js.
// Mystery format: Darwin and the "useless" appendix at frame 0, animals that evolved one, the safe-house idea, 80 million years.
// The gut and the bacteria are drawn by code; labels stay outside the camera so they do not grow.
const PLATES = ["pl-rung-thua"];
const CUTS = ["pg-darwin", "pg-khi", "pg-tho"];
// which way the generated pieces face, found by looking at them: 1 means the piece faces left as generated
const LEFT = { darwin: 1, khi: 1, tho: 1 };
const INK = "#2a1608", GUT = "#e9a6a0", GUT_DARK = "#cf8580", GOLD = "#f2c14e", GOOD = ["#6fbf73", "#4fa3d9", "#9b7fd1"], BAD = "#c8402f";

const back = (t, total) => { out.save(); out.translate(540, 960); out.scale(1.16, 1.16); out.translate(-540, -960); plate("pl-rung-thua", t, total, 0.5); out.restore(); };
function paper(color) { out.save(); out.fillStyle = color; out.fillRect(0, 0, 1080, 1920); out.restore(); }
function cam(t, fn, { from = 1, rate = 0.035, cx = 540, cy = 1000, dx = 0 } = {}) {
  const k = from + rate * t;
  out.save(); out.translate(cx + dx * t, cy); out.scale(k, k); out.translate(-cx, -cy); fn(); out.restore();
}
const piece = (name, x, y, w, t, bob = 6) => P(name, x, y + bob * Math.sin(t * 1.6), w, { flip: LEFT[name.slice(3)] !== 1, alpha: 1, shadow: 0 });
function tube(points, w, color) {
  const path = () => { out.beginPath(); points.forEach(([x, y], i) => (i ? out.lineTo(x, y) : out.moveTo(x, y))); };
  out.lineCap = "round"; out.lineJoin = "round";
  out.strokeStyle = INK; out.lineWidth = w + 12; path(); out.stroke();
  out.strokeStyle = color; out.lineWidth = w; path(); out.stroke();
}
// points along a quadratic curve, for the appendix and the small intestine
const curve = (x0, y0, qx, qy, x1, y1, n = 16) => Array.from({ length: n + 1 }, (_, i) => { const u = i / n; return [(1 - u) * (1 - u) * x0 + 2 * u * (1 - u) * qx + u * u * x1, (1 - u) * (1 - u) * y0 + 2 * u * (1 - u) * qy + u * u * y1]; });
const COLON = [[-250, 250], [-250, -250], [250, -250], [250, 300]];
const APPENDIX = curve(-235, 360, -260, 470, -150, 540);
// the large intestine with its cecum and appendix at (cx, cy); `glow` lights the appendix, `germs` fills it with good bacteria,
// `flush` sends illness through the colon and `refill` lets the bacteria out again
function gut(cx, cy, s, t, { glow = 0, germs = 0, flush = 0, refill = 0 } = {}) {
  out.save(); out.translate(cx, cy); out.scale(s, s);
  tube(curve(260, 120, 40, 380, -170, 300), 56, GUT_DARK);
  tube(COLON, 120, GUT);
  out.beginPath(); out.arc(-250, 300, 92, 0, 7); out.fillStyle = INK; out.fill(); out.beginPath(); out.arc(-250, 300, 84, 0, 7); out.fillStyle = GUT; out.fill();
  if (glow > 0) { out.save(); out.globalAlpha = glow * (0.5 + 0.3 * Math.sin(t * 5)); tube(APPENDIX, 70, GOLD); out.restore(); }
  tube(APPENDIX, 38, GUT_DARK);
  if (germs > 0) for (let i = 0; i < 9; i++) {
    const [ax, ay] = APPENDIX[2 + i];
    const k = Math.max(0, Math.min(1, refill * 1.6 - i * 0.07)), [px, py] = along(COLON, k);
    const x = k > 0 ? -250 + (px + 250) * k : ax, y = k > 0 ? 300 + (py - 300) * k : ay;
    out.save(); out.globalAlpha = Math.min(1, germs); out.translate(x + 6 * Math.sin(t * 3 + i), y); out.rotate(i);
    out.beginPath(); out.ellipse(0, 0, 13, 7, 0, 0, 7); out.fillStyle = GOOD[i % 3]; out.fill(); out.lineWidth = 3; out.strokeStyle = INK; out.stroke(); out.restore();
  }
  if (flush > 0 && flush < 1) for (let i = 0; i < 14; i++) {
    const [x, y] = along(COLON, (flush * 1.3 - i * 0.03 + 1) % 1);
    out.beginPath(); out.arc(x + 20 * Math.sin(i * 2.1), y + 20 * Math.cos(i * 1.7), 11, 0, 7); out.fillStyle = BAD; out.fill();
  }
  out.restore();
}
// a point a fraction k of the way along a polyline
function along(pts, k) {
  const lens = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1])), total = lens.reduce((a, b) => a + b, 0);
  let d = Math.max(0, Math.min(1, k)) * total;
  for (let i = 0; i < lens.length; i++) { if (d <= lens[i]) { const u = d / lens[i]; return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * u, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * u]; } d -= lens[i]; }
  return pts[pts.length - 1];
}

const SCENES = [
  { shots: ["hook"], draw(ts) {
    paper("#efe2cc");
    cam(ts, () => {
      piece("pg-darwin", 250, 1320, 300, ts, 3);
      gut(770, 860, 0.62, ts, { glow: 1 });
    }, { from: 1.02, rate: 0.045, cx: 600, cy: 1000 });
    tag("DARWIN:", 470, 330, -0.03, 1, 86);
    tag("A USELESS LEFTOVER?", 260, 490, 0.02, pop(1.0, ts), 62);
  } },
  { shots: ["1"], draw(ts) {
    cam(ts, () => {
      back(ts, 5);
      piece("pg-khi", 300, 1290, 470, ts);
      piece("pg-tho", 790, 1290, 400, ts, 3);
    }, { rate: 0.03, cy: 1050 });
    tag("EVOLVED AGAIN", 190, 330, -0.03, pop(0.4, ts), 84);
    tag("AND AGAIN", 300, 490, 0.02, pop(1.6, ts), 84);
  } },
  { shots: ["2"], draw(ts) {
    paper("#efe2cc");
    cam(ts, () => gut(560, 820, 1.05, ts, { glow: 0.4, germs: sm(0.2, 0.8, ts), flush: sm(1.6, 3.4, ts), refill: sm(3.6, 5.6, ts) }), { rate: 0.03, cx: 380, cy: 1100 });
    tag("A SAFE HOUSE", 210, 330, -0.03, pop(0.3, ts), 86);
    tag("FOR GOOD BACTERIA", 110, 490, 0.02, pop(1.4, ts), 76);
  } },
  { shots: ["kết"], draw(ts) {
    paper("#efe2cc");
    rays(540, 0, ts);
    cam(ts, () => gut(560, 1020, 0.72, ts, { glow: 1, germs: 1 }), { rate: 0.03 });
    tag("80+ MILLION YEARS", 140, 1640, -0.02, pop(0.4, ts), 74);
  } },
];

start({ plates: PLATES, cuts: CUTS, scenes: SCENES, card: ["Into Deep Time", '<span style="font-size:50px">YOUR APPENDIX</span>', "NOT SO USELESS?"] });
