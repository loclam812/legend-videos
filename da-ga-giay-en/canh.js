// The paper-cut scenes of the goosebumps short. The engine is giay/may.js; the layers are listed in anh.js.
// Mystery format: skin breaking into goosebumps and the question at frame 0, the muscle under one hair, furry animals, the mouse study.
// The skin, hairs, muscle and nerve are drawn by code; labels stay outside the camera so they do not grow.
const PLATES = ["pl-xam", "pl-dong"];
const CUTS = ["pg-thu", "pg-meo"];
// which way the generated pieces face, found by looking at them: 1 means the piece faces left as generated
const LEFT = { thu: 0, meo: 1 };
const INK = "#2a1608", SKIN = "#e9b48f", SKIN_DARK = "#d39572", DERMIS = "#e7a98c", MUSCLE = "#c8402f", NERVE = "#f2c14e";

const back = (name, t, total) => { out.save(); out.translate(540, 960); out.scale(1.16, 1.16); out.translate(-540, -960); plate(name, t, total, 0.5); out.restore(); };
function paper(color) { out.save(); out.fillStyle = color; out.fillRect(0, 0, 1080, 1920); out.restore(); }
function cam(t, fn, { from = 1, rate = 0.035, cx = 540, cy = 1000, dx = 0 } = {}) {
  const k = from + rate * t;
  out.save(); out.translate(cx + dx * t, cy); out.scale(k, k); out.translate(-cx, -cy); fn(); out.restore();
}
const piece = (name, x, y, w, t, { bob = 8, alpha = 1 } = {}) => P(name, x, y + bob * Math.sin(t * 1.6), w, { flip: LEFT[name.slice(3)] !== 1, alpha, shadow: 0 });
// a close-up of skin: hairs lying flat at k = 0, standing on raised bumps at k = 1
function skin(t, k) {
  out.save();
  out.fillStyle = SKIN; out.strokeStyle = INK; out.lineWidth = 8;
  out.beginPath(); out.moveTo(-20, 640); for (let x = -20; x <= 1100; x += 40) out.lineTo(x, 640 + 10 * Math.sin(x * 0.02)); out.lineTo(1100, 1300); out.lineTo(-20, 1300); out.closePath(); out.fill(); out.stroke();
  for (let row = 0; row < 4; row++) for (let col = 0; col < 6; col++) {
    const x = 110 + col * 175 + (row % 2) * 85, y = 760 + row * 140, kk = Math.min(1, Math.max(0, k * 1.4 - 0.4 * rnd(row * 6 + col, 2)));
    out.beginPath(); out.arc(x, y, 14 + 22 * kk, 0, 7); out.fillStyle = SKIN_DARK; out.fill();
    out.beginPath(); out.arc(x - 5 * kk, y - 6 * kk, 10 + 14 * kk, 0, 7); out.fillStyle = "#f4caa9"; out.fill();
    const a = -1.25 + 1.15 * kk + 0.05 * Math.sin(t * 2 + col);
    out.strokeStyle = "#3a2414"; out.lineWidth = 6; out.lineCap = "round";
    out.beginPath(); out.moveTo(x, y); out.quadraticCurveTo(x + 50 * Math.sin(a), y - 50 * Math.cos(a), x + 95 * Math.sin(a + 0.15), y - 95 * Math.cos(a + 0.15)); out.stroke();
  }
  out.restore();
}
// a cut through the skin under one hair: k = 1 pulls the muscle tight and the hair upright; `cells` lights the follicle and its nerve
function section(t, k, cells = 0) {
  const sx = 520, sy = 900 - 40 * k;
  out.save(); out.lineJoin = "round"; out.lineCap = "round";
  out.fillStyle = DERMIS; out.strokeStyle = INK; out.lineWidth = 8;
  out.beginPath(); out.moveTo(-20, 1300); out.lineTo(-20, 900); out.lineTo(380, 900); out.quadraticCurveTo(sx, sy - 10, 660, 900); out.lineTo(1100, 900); out.lineTo(1100, 1300); out.closePath(); out.fill(); out.stroke();
  out.fillStyle = SKIN; out.beginPath(); out.moveTo(-20, 900); out.lineTo(380, 900); out.quadraticCurveTo(sx, sy - 10, 660, 900); out.lineTo(1100, 900); out.lineTo(1100, 960); out.lineTo(660, 960); out.quadraticCurveTo(sx, sy + 50, 380, 960); out.lineTo(-20, 960); out.closePath(); out.fill(); out.stroke();
  const a = -1.15 + 1.05 * k, c = Math.cos(a), s = Math.sin(a);
  const bx = sx - 260 * s, by = sy + 260 * c;
  out.fillStyle = "#b9785a"; out.beginPath(); out.ellipse((sx + bx) / 2, (sy + by) / 2, 34, 150, a, 0, 7); out.fill(); out.lineWidth = 6; out.stroke();
  if (cells > 0) { out.save(); out.globalAlpha = cells; for (let n = 0; n < 5; n++) { out.beginPath(); out.arc(bx + (sx - bx) * 0.35 + 22 * Math.cos(n * 1.3), by + (sy - by) * 0.35 + 22 * Math.sin(n * 1.7), 13 + 3 * Math.sin(t * 4 + n), 0, 7); out.fillStyle = NERVE; out.fill(); out.lineWidth = 4; out.stroke(); } out.restore(); }
  out.strokeStyle = "#3a2414"; out.lineWidth = 12;
  out.beginPath(); out.moveTo(bx, by); out.lineTo(sx + 330 * s, sy - 330 * c); out.stroke();
  const mx = bx + (sx - bx) * 0.15, my = by + (sy - by) * 0.15, ex = 730, ey = 965;
  out.strokeStyle = INK; out.lineWidth = 34 + 14 * k; out.beginPath(); out.moveTo(mx, my); out.lineTo(ex, ey); out.stroke();
  out.strokeStyle = MUSCLE; out.lineWidth = 24 + 14 * k; out.beginPath(); out.moveTo(mx, my); out.lineTo(ex, ey); out.stroke();
  if (cells > 0) { out.save(); out.globalAlpha = cells; out.strokeStyle = NERVE; out.lineWidth = 10; out.setLineDash([22, 14]); out.lineDashOffset = -t * 60; out.beginPath(); out.moveTo(1100, 1240); out.quadraticCurveTo(820, 1180, (mx + ex) / 2, (my + ey) / 2 + 20); out.stroke(); out.restore(); }
  out.restore();
}
function snow(t) {
  out.save(); out.fillStyle = "#ffffff";
  for (let n = 0; n < 40; n++) { const y = (rnd(n, 1) * 1920 + t * (120 + 80 * rnd(n, 2))) % 1920, x = rnd(n, 3) * 1080 + 30 * Math.sin(t + n); out.globalAlpha = 0.85; out.beginPath(); out.arc(x, y, 6 + 6 * rnd(n, 4), 0, 7); out.fill(); }
  out.restore();
}
function warmth(x, y, rx, ry, k) {
  if (k <= 0) return;
  out.save(); out.globalAlpha = 0.45 * k; out.fillStyle = "#ffb86b"; out.beginPath(); out.ellipse(x, y, rx, ry, 0, 0, 7); out.fill();
  out.globalAlpha = 0.6 * k; out.strokeStyle = "#ff9a3c"; out.lineWidth = 6; out.setLineDash([18, 14]); out.stroke(); out.restore();
}

const SCENES = [
  { shots: ["hook"], draw(ts) {
    cam(ts, () => { back("pl-xam", ts, 3); skin(ts, sm(0.2, 1.6, ts)); }, { from: 1.03, rate: 0.05 });
    tag("WHY GOOSEBUMPS?", 110, 340, -0.03, 1, 82);
  } },
  { shots: ["1"], draw(ts) {
    paper("#f3e3c9");
    cam(ts, () => section(ts, sm(0.8, 1.8, ts)), { from: 1.6, rate: 0.04, cx: 560, cy: 1250 });
    tag("A TINY MUSCLE", 160, 340, -0.03, pop(0.4, ts), 86);
    tag("PULLS A HAIR UP", 130, 500, 0.02, pop(1.6, ts), 84);
  } },
  { shots: ["2"], draw(ts) {
    const second = ts > 2.7;
    cam(ts, () => {
      back("pl-dong", ts, 6);
      if (!second) { warmth(540, 1080, 420, 230, sm(0.4, 1.2, ts)); piece("pg-thu", 540, 1250, 760, ts); snow(ts); }
      else piece("pg-meo", 540, 1320, 640 + 120 * sm(2.8, 3.8, ts), ts, { bob: 4 });
    }, { rate: 0.03, cy: 1050 });
    tag("FUR TRAPS WARM AIR", 90, 340, -0.03, pop(0.3, ts), 76);
    tag("LOOK BIGGER?", 230, 500, 0.02, pop(2.9, ts), 86);
  } },
  { shots: ["kết"], draw(ts) {
    paper("#f3e3c9");
    rays(540, 0, ts);
    cam(ts, () => section(ts, 1, sm(0.6, 1.6, ts)), { from: 1.5, rate: 0.03, cx: 600, cy: 900 });
    tag("IN MICE, 2020", 220, 1600, -0.02, pop(0.4, ts), 70);
    tag("NERVES WAKE HAIR STEM CELLS", 40, 1750, 0.02, pop(2, ts), 52);
  } },
];

start({ plates: PLATES, cuts: CUTS, scenes: SCENES, card: ["Into Deep Time", '<span style="font-size:50px">GOOSEBUMPS</span>', "AN OLD FUR TRICK"] });
