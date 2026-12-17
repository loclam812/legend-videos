// The scenes of Vô Đối, episode 13 (Lv 52), "gg". The engine is giay/may.js; the layers are listed in anh.js.
// Real life only, in grey paper: the cafe after the solo, Tuấn on his stool facing Minh's PC, chú Ba behind them; then
// the cafe's room chat on Minh's monitor, and the alley behind the cafe at night.
// The first tag is on screen from frame 0: it does not pop in.
const PLATES = ["pl-quan-net", "pl-ngo"];
const CUTS = ["pc-crt", "pg-chu-ba", "pg-tuan-canh", "pg-tuan-dien", "pg-tuan-cho", "pg-coi-may", "pg-coi-di"];
// which way the generated pieces face, found by looking at them: 1 means the piece faces left as generated
const LEFT = { "chu-ba": 1, "tuan-canh": 1, "tuan-dien": 0, "tuan-cho": 1, "coi-may": 1, "coi-di": 1 };
// the black screen inside pc-crt's visible box: [left, top, width, height] as fractions, measured on the image (episode 1)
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
const shake = (t, len = 0.8, amp = 14) => (t < len ? amp * (1 - t / len) * Math.sin(t * 55) : 0);
const dim = (a) => { out.save(); out.fillStyle = `rgba(20,22,28,${a})`; out.fillRect(0, 0, 1080, 1920); out.restore(); };
// drawn enlarged: the plates came back on a sheet of paper with a pale border
const enlarged = (name, ts) => {
  out.save(); out.translate(540, 960); out.scale(1.14, 1.14); out.translate(-540, -960); plate(name, ts, 9); out.restore();
  out.save(); out.fillStyle = "#16181c"; out.fillRect(0, 1500, 1080, 420); out.restore();
};
// Tuấn on his stool facing Minh at PC 9, chú Ba standing behind them
const room = (ts, boss = true) => {
  enlarged("pl-quan-net", ts);
  if (boss) face("pg-chu-ba", 560, 1560, 720, -1);
  face("pg-tuan-canh", 320, 1660, 640, 1);
  face("pg-coi-may", 800, 1660, 540, -1);
};
// the net cafe monitor, close, with fn drawing the screen's contents into the clipped box (sx, sy, sw, sh)
function monitor(ts, fn) {
  const k = 1 + 0.02 * ts;
  out.save(); out.translate(540, 900); out.scale(k, k); out.translate(-540, -900);
  enlarged("pl-quan-net", ts);
  const w = 900, h = tall("pc-crt", w), x0 = 540 - w / 2, top = 1350 - h;
  P("pc-crt", 540, 1350, w);
  const [sx, sy, sw, sh] = [x0 + SCREEN[0] * w, top + SCREEN[1] * h, SCREEN[2] * w, SCREEN[3] * h];
  out.save(); out.beginPath(); out.rect(sx, sy, sw, sh); out.clip();
  const g = out.createLinearGradient(sx, sy, sx, sy + sh); g.addColorStop(0, "#3a137a"); g.addColorStop(1, "#0d3a6b");
  out.fillStyle = g; out.fillRect(sx, sy, sw, sh);
  fn(sx, sy, sw, sh);
  out.restore();
  out.restore();
}

const SCENES = [
  // frame 0: chú Ba calls the bet over Tuấn's shoulder
  { shots: ["mo"], draw(ts) {
    push(0, 1.08 + 0.02 * ts, 0, 540, 1350, () => room(ts));
    tag("THUA THÌ XÓA NICK", 90, 600, -0.05, 1, 64);
  } },
  // the cafe waits; Tuấn only looks at Minh
  { shots: ["nhin"], draw(ts) {
    push(0, 1.25 + 0.05 * ts, 0, 420, 1300, () => room(ts));
  } },
  { shots: ["gg"], draw(ts) {
    push(0, 1.5 + 0.06 * ts, 0, 330, 1250, () => room(ts));
    tag("gg, THẰNG CÒI.", 470, 620, 0.04, pop(0.2, ts), 70);
  } },
  // close on Minh at the screen
  { shots: ["hieu"], draw(ts) {
    push(0, 1.35 + 0.04 * ts, 0, 790, 1400, () => room(ts));
    tag("CHỈ MÌNH TÔI HIỂU", 90, 620, -0.04, pop(0.4, ts), 60);
  } },
  // the phone: Tuấn on his feet, a hand to his forehead
  { shots: ["dien"], draw(ts, i, u, line) {
    push(0, 1.1 + 0.03 * ts, 0, 420, 1350, () => {
      enlarged("pl-quan-net", ts);
      face("pg-tuan-dien", 380 + shake(ts, 1.2, 6), 1690, 820, 1);
      face("pg-coi-may", 850, 1660, 540, -1);
    });
    if (line === 0) tag("REENG... REENG...", 520 + shake(ts, 1.2, 8), 560, 0.05, pop(0.2, ts), 58);
    if (line >= 1) tag("CON VỀ NGAY", 520, 600, 0.04, pop(firstLine("dien") + 0.2, u), 62);
  } },
  // the cafe's room chat, on Minh's screen
  { shots: ["chay"], draw(ts) {
    monitor(ts, (sx, sy, sw, sh) => {
      glowText("PHÒNG CHAT", sx + 30, sy + 60, 44, NEON.gold, { align: "left" });
      [[0.3, "Sói_Ca: King đâu rồi?"], [1.1, "Mèo_Mun: King bỏ chạy =))"], [1.9, "HotGirl_9x: ko xóa nick à??"]].forEach(([at, text], n) => {
        if (ts > at) glowText(text, sx + 30, sy + 140 + 70 * n, 38, NEON.white, { align: "left", k: pop(at, ts) });
      });
    });
  } },
  // the alley: Minh comes out of the back door and stops; Tuấn is in the dark by the wall
  { shots: ["kết"], draw(ts, i, u) {
    const said = durOf("kết"), first = firstLine("kết");
    push(0, 1.04 + 0.04 * Math.min(ts, said), 0, 540, 1400, () => {
      enlarged("pl-ngo", ts);
      face("pg-tuan-cho", 300, 1700, 800, 1);
      face("pg-coi-di", 1000 - 220 * sm(0, 1, Math.min(1, ts / first)), 1700, 700, -1);
    });
    if (ts < first) dim(0.45 * (1 - ts / first) + 0.15);
    tag("CHỜ TÔI", 120, 640, -0.04, pop(first + 0.3, u), 70);
    if (u > said + 0.3) dim(0.25);
    tag("TẬP 14 · NGÕ SAU", 180, 1590, -0.03, pop(said + 0.8, u), 60);
  } },
];

start({ plates: PLATES, cuts: CUTS, scenes: SCENES, card: ["Tập 13 · Lv 52", "VÔ ĐỐI", ""] });
