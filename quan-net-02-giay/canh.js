// The scenes of "Chuyện quán net chú Ba", "Ván cuối". The engine is giay/may.js; the layers are listed in anh.js. Real
// life in grey paper: the two friends at PCs 7 and 8, chú Ba behind them, the bowls of phở. The solo on the screen is
// drawn by code as a plain top-down field with two armies of dots (nothing of the real game is shown). The first tag is
// on screen from frame 0.
const PLATES = ["pl-quan-net"];
const CUTS = ["pg-hai-ban", "pg-chu-ba", "pc-crt", "pc-pho"];
// which way the generated pieces face, found by looking at them: 1 means the piece faces left as generated
const LEFT = { "hai-ban": 1, "chu-ba": 1 };
// the black screen inside pc-crt's visible box: [left, top, width, height] as fractions, measured on the image (Vô Đối episode 1)
const SCREEN = [0.108, 0.138, 0.79, 0.642];

const wide = (name, height) => (height * L[name].w) / L[name].h;
function push(t, k0, rate, cx, cy, fn) {
  const k = k0 + rate * t;
  out.save(); out.translate(cx, cy); out.scale(k, k); out.translate(-cx, -cy); fn(); out.restore();
}
// a real-life piece facing `dir` (1 right, -1 left)
const face = (name, x, y, height, dir, opts = {}) => P(name, x, y, wide(name, height), { ...opts, flip: (LEFT[name.slice(3)] === 1) === (dir > 0) ? 1 : 0 });
const durOf = (label) => window.CUT.find((c) => c.label === label).lines.reduce((sum, l) => sum + l.dur, 0);
const firstLine = (label) => window.CUT.find((c) => c.label === label).lines[0].dur;
const dim = (a) => { out.save(); out.fillStyle = `rgba(20,22,28,${a})`; out.fillRect(0, 0, 1080, 1920); out.restore(); };
// drawn enlarged: the plate came back on a sheet of paper with a pale border
const cafe = (ts) => {
  out.save(); out.translate(540, 960); out.scale(1.14, 1.14); out.translate(-540, -960); plate("pl-quan-net", ts, 9); out.restore();
  out.save(); out.fillStyle = "#16181c"; out.fillRect(0, 1500, 1080, 420); out.restore();
};
const pair = (ts) => { cafe(ts); face("pg-hai-ban", 540, 1640, 640, -1); };
// a monitor, close, with fn drawing the screen's contents into the clipped box (sx, sy, sw, sh)
function monitor(ts, fn) {
  const k = 1 + 0.02 * ts;
  out.save(); out.translate(540, 900); out.scale(k, k); out.translate(-540, -900);
  cafe(ts);
  const w = 900, h = tall("pc-crt", w), x0 = 540 - w / 2, top = 1350 - h;
  P("pc-crt", 540, 1350, w);
  const [sx, sy, sw, sh] = [x0 + SCREEN[0] * w, top + SCREEN[1] * h, SCREEN[2] * w, SCREEN[3] * h];
  out.save(); out.beginPath(); out.rect(sx, sy, sw, sh); out.clip();
  fn(sx, sy, sw, sh);
  out.restore();
  out.restore();
}
// a top-down field: red army (Long) attacking from the left at `push` (0 to 1), blue army (Hùng) at the right; idle
// means the blue dots never move
function field(sx, sy, sw, sh, ts, advance, blueAlive = 1, idle = false) {
  out.fillStyle = "#5d7d3e"; out.fillRect(sx, sy, sw, sh);
  out.fillStyle = "rgba(0,0,0,.12)"; for (let n = 0; n < 9; n++) out.fillRect(sx + ((n * 137) % sw), sy + ((n * 89) % sh), 60, 40);
  for (let n = 0; n < 14; n++) {
    const row = n % 5, col = Math.floor(n / 5);
    const x = sx + sw * (0.12 + 0.6 * advance) + col * 34 + 6 * Math.sin(ts * 6 + n), y = sy + sh * 0.22 + row * 60;
    out.fillStyle = "#c8402f"; out.beginPath(); out.arc(x, y, 12, 0, Math.PI * 2); out.fill();
  }
  for (let n = 0; n < Math.round(14 * blueAlive); n++) {
    const row = n % 5, col = Math.floor(n / 5);
    const x = sx + sw * 0.82 - col * 34 + (idle ? 0 : 6 * Math.sin(ts * 6 + n)), y = sy + sh * 0.22 + row * 60;
    out.fillStyle = "#3b6ea8"; out.beginPath(); out.arc(x, y, 12, 0, Math.PI * 2); out.fill();
  }
}
const banner = (sx, sy, sw, sh, text, color) => {
  out.save(); out.fillStyle = "rgba(10,10,14,.7)"; out.fillRect(sx, sy + sh * 0.38, sw, sh * 0.24);
  out.fillStyle = color; out.font = `900 80px ${UI_FONT}`; out.textAlign = "center"; out.fillText(text, sx + sw / 2, sy + sh * 0.54); out.restore();
};
// the bowls of phở on chú Ba's counter
const pho = (ts) => { cafe(ts); dim(0.35); P("pc-pho", 540, 1500, 860); };

const SCENES = [
  // frame 0: the two friends at PCs 7 and 8
  { shots: ["mo"], draw(ts) {
    push(0, 1.25 + 0.04 * ts, 0, 540, 1300, () => pair(ts));
    tag("3 NĂM · 0 VÁN THẮNG", 60, 560, -0.05, 1, 60);
  } },
  // the rule: the loser buys phở
  { shots: ["luat"], draw(ts) {
    push(0, 1.05 + 0.03 * ts, 0, 540, 1350, () => pair(ts));
    tag("MÁY 7 & 8 · THUA TRẢ PHỞ", 60, 560, -0.04, pop(0.4, ts), 54);
  } },
  // Long loses, pays; again
  { shots: ["thua"], draw(ts) {
    const half = durOf("thua") / 2;
    if (ts < half) monitor(ts, (sx, sy, sw, sh) => { field(sx, sy, sw, sh, ts, 0.1, 1); banner(sx, sy, sw, sh, "THUA", "#e06a5a"); });
    else pho(ts);
    tag(ts < half ? "LONG THUA" : "LẠI TRẢ PHỞ", 90, 380, -0.04, pop(ts < half ? 0.2 : half + 0.2, ts), 64);
  } },
  // Hùng is leaving for Saigon: the last Sunday
  { shots: ["di"], draw(ts) {
    push(0, 1.1 + 0.03 * ts, 0, 540, 1350, () => pair(ts));
    dim(0.25);
    tag("CHỦ NHẬT CUỐI · VÁN CUỐI", 60, 560, -0.04, pop(0.6, ts), 56);
  } },
  // Long wins for the first time
  { shots: ["thang"], draw(ts, i, u, line) {
    const win = Math.min(1, ts / 2);
    monitor(ts, (sx, sy, sw, sh) => {
      field(sx, sy, sw, sh, ts, win * 0.55, 1 - win);
      if (ts > 2.1) banner(sx, sy, sw, sh, "THẮNG!", "#f6c453");
    });
    if (line === 1) tag("MÀY TRẢ PHỞ!", 120, 1600, -0.04, pop(0.2, u), 64);
    else tag("LẦN ĐẦU TIÊN", 120, 380, -0.04, pop(1.2, ts), 64);
  } },
  // chú Ba behind Hùng: his army never moved
  { shots: ["sau"], draw(ts) {
    const half = durOf("sau") * 0.45;
    if (ts < half) {
      push(0, 1.05 + 0.03 * ts, 0, 540, 1350, () => { pair(ts); face("pg-chu-ba", 880, 1680, 820, -1); });
      tag("TÔI ĐỨNG SAU MÁY HÙNG", 60, 560, -0.04, pop(0.4, ts), 56);
    } else {
      monitor(ts, (sx, sy, sw, sh) => field(sx, sy, sw, sh, ts, 0.3, 1, true));
      tag("KHÔNG CHO QUÂN NÀO ĐÁNH", 40, 380, -0.04, pop(half + 0.3, ts), 54);
    }
  } },
  // ten years later: he knew, and paid anyway
  { shots: ["kết"], draw(ts, i, u, line) {
    const said = durOf("kết");
    if (line === 0) {
      push(0, 1.05 + 0.02 * ts, 0, 540, 1350, () => { cafe(ts); dim(0.2); face("pg-chu-ba", 540, 1680, 860, 1); });
      tag("10 NĂM SAU", 120, 760, -0.04, pop(0.3, ts), 66);
    } else {
      pho(ts);
      tag("CON VẪN TRẢ PHỞ", 120, 760, -0.04, pop(1.2, u), 64);
    }
    if (u > said + 0.3) dim(0.2);
  } },
];

start({ plates: PLATES, cuts: CUTS, scenes: SCENES, card: ["Chuyện quán net chú Ba", "VÁN CUỐI", ""] });
