// The scenes of Vô Đối, episode 9 (Lv 42), "Ai là Vô Đối?". The engine is giay/may.js; the layers are listed in anh.js.
// Real life is grey paper; the one game scene is flat. Tuấn grabs the boy in glasses, the boy takes the name for Minh,
// and Tuấn sets a solo for Sunday. The question is on screen from frame 0: the first tag does not pop in.
const PLATES = ["pl-san-khau", "pl-quan-net"];
const CUTS = ["pg-may-trang", "pg-ban-may", "pg-coi-dung", "pg-tuan-cuoi", "pg-tuan-dung"];
// which way the generated pieces face, found by looking at them: 1 means the piece faces left as generated
const LEFT = { "tuan-cuoi": 0, "tuan-dung": 0, "coi-dung": 0, "ban-may": 1 };

const wide = (name, height) => (height * L[name].w) / L[name].h;
// a slow push in on (cx, cy): scale k0 at t = 0, growing by `rate` a second
function push(t, k0, rate, cx, cy, fn) {
  const k = k0 + rate * t;
  out.save(); out.translate(cx, cy); out.scale(k, k); out.translate(-cx, -cy); fn(); out.restore();
}
// a real-life piece facing `dir` (1 right, -1 left)
const face = (name, x, y, height, dir, opts = {}) => P(name, x, y, wide(name, height), { ...opts, flip: (LEFT[name.slice(3)] === 1) === (dir > 0) ? 1 : 0 });
const durOf = (label) => window.CUT.find((c) => c.label === label).lines.reduce((sum, l) => sum + l.dur, 0);
// drawn enlarged: the plate came back on a sheet of paper with a pale border
const cafe = (ts) => {
  out.save(); out.translate(540, 960); out.scale(1.14, 1.14); out.translate(-540, -960); plate("pl-quan-net", ts, 9); out.restore();
  out.save(); out.fillStyle = "#16181c"; out.fillRect(0, 1500, 1080, 420); out.restore();
};
// PC 9 and the boy in glasses on the right, facing left, as in episode 8
const BOY = [760, 1640, 560];
const boy = () => face("pg-ban-may", BOY[0], BOY[1], BOY[2], -1);
// a hard shake that dies away over `len` seconds
const shake = (t, len = 0.8, amp = 14) => (t < len ? amp * (1 - t / len) * Math.sin(t * 55) : 0);
const dim = (a) => { out.save(); out.fillStyle = `rgba(20,22,28,${a})`; out.fillRect(0, 0, 1080, 1920); out.restore(); };

const SCENES = [
  // frame 0: Tuấn over PC 9, the question already on screen
  { shots: ["mo"], draw(ts) {
    push(0, 1.08 + 0.02 * ts, 0, 620, 1300, () => {
      cafe(ts);
      boy();
      face("pg-tuan-dung", 470 + shake(ts), 1680, 800, 1);
    });
    tag("MÀY LÀ VÔ ĐỐI?!", 110 + shake(ts, 0.8, 6), 620, -0.05, 1, 72);
  } },
  // the boy looks at Minh, who has just hissed at him
  { shots: ["nhin"], draw(ts) {
    push(0, 1.05 + 0.03 * ts, 0, 560, 1300, () => {
      cafe(ts);
      boy();
      face("pg-coi-dung", 320, 1660, 700, 1);
      face("pg-tuan-dung", -40, 1690, 820, 1);
    });
    tag("SUỴT...", 230, 760, -0.06, pop(1.4, ts), 60);
  } },
  // he takes the name
  { shots: ["nhan"], draw(ts) {
    const said = durOf("nhan");
    push(0, 1.25 + 0.04 * ts, 0, 740, 1250, () => {
      cafe(ts);
      boy();
      face("pg-coi-dung", 300, 1660, 700, 1);
    });
    tag("TỚ LÀ VÔ ĐỐI.", 420, 640, 0.05, pop(0.3, ts), 66);
    tag("?!", 130, 760, -0.08, pop(said + 0.1, ts), 90);
  } },
  // Tuấn laughs, then sets the solo
  { shots: ["cuoi", "thach"], draw(ts, i, u, line) {
    push(0, 1.04 + 0.015 * ts, 0, 540, 1300, () => {
      cafe(ts);
      boy();
      if (i === 0) face("pg-tuan-cuoi", 360, 1680 + 6 * Math.abs(Math.sin(ts * 9)), 760, 1);
      else face("pg-tuan-dung", 380, 1680, 800, 1);
    });
    if (i === 0) tag("HA HA HA", 110, 620, -0.05, pop(0.3, u), 62);
    else if (line === 0) tag("SOLO · CHỦ NHẬT", 90, 600, -0.04, pop(0.3, u), 62);
    else { tag("SOLO · CHỦ NHẬT", 90, 600, -0.04, 1, 62); tag("THUA = XÓA NICK", 300, 760, 0.05, pop(durOf("thach") * 0.5, u), 62); }
  } },
  // in game: Mây_Trắng, Lv 9, never a win
  { shots: ["yeu"], flat: true, draw(ts) {
    plate("pl-san-khau", ts, 7);
    P("pg-may-trang", 540, 1300, wide("pg-may-trang", 640), { shadow: 0 });
    glowText("Lv 9", 540, 520, 80, NEON.cyan, { k: pop(0.2, ts) });
    [[0.5, 250, 760], [1.0, 820, 700], [1.5, 300, 1000], [2.0, 800, 960], [2.5, 540, 640]].forEach(([at, x, y]) => {
      if (ts > at) glowText("MISS", x, y - 30 * Math.min(1, (ts - at) / 0.6), 64, NEON.pink, { k: pop(at, ts) });
    });
    tag("0 TRẬN THẮNG", 90, 400, -0.04, pop(0.6, ts), 56);
  } },
  // Tuấn walks off; the boy hunched at PC 9, Minh standing behind him
  { shots: ["kết"], draw(ts, i, u) {
    const said = durOf("kết");
    push(0, 1 + 0.04 * ts, 0, 600, 1300, () => {
      cafe(ts);
      boy();
      face("pg-coi-dung", 420, 1660, 680, 1);
      face("pg-tuan-dung", 120 - 260 * Math.min(1, ts / 3), 1690, 800, -1);
    });
    if (u > said + 0.3) dim(0.25);
    tag("TẬP 10 · CHỦ NHẬT", 140, 1590, -0.03, pop(said + 0.8, u), 58);
  } },
];

start({ plates: PLATES, cuts: CUTS, scenes: SCENES, card: ["Tập 9 · Lv 42", "VÔ ĐỐI", ""] });
