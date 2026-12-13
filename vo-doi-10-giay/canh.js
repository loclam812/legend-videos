// The scenes of Vô Đối, episode 10 (Lv 45), "Chủ Nhật". The engine is giay/may.js; the layers are listed in anh.js.
// Real life is grey paper; the solo is flat. Sunday at chú Ba's: Tuấn at one PC, the boy in glasses at PC 9 with Minh
// behind him. The boy logs in as Mây_Trắng, loses the first round to KingDance, and asks Minh to sit down.
// The first tag is on screen from frame 0: it does not pop in.
const BPM = 128; // keep in step with PIECES.dance2.bpm in giay/nhac.js: the HUD follows the music's beat grid
const PLATES = ["pl-san-khau", "pl-quan-net"];
const CUTS = ["pg-may-trang", "pg-king", "pg-ban-may", "pg-coi-dung", "pg-tuan-may"];
// which way the generated pieces face, found by looking at them: 1 means the piece faces left as generated
const LEFT = { "tuan-may": 0, "coi-dung": 0, "ban-may": 1 };
const MAY = "Mây_Trắng";

const wide = (name, height) => (height * L[name].w) / L[name].h;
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
// two desks facing each other across the aisle: Tuấn on the left facing right, PC 9 on the right facing left, Minh
// standing in the aisle at the boy's shoulder, watching his screen
const room = (ts) => {
  cafe(ts);
  face("pg-tuan-may", 250, 1650, 470, 1);
  face("pg-coi-dung", 530, 1640, 700, 1);
  face("pg-ban-may", 830, 1660, 500, -1);
};
const dim = (a) => { out.save(); out.fillStyle = `rgba(20,22,28,${a})`; out.fillRect(0, 0, 1080, 1920); out.restore(); };
function spot(x, color, t, alpha = 0.18) {
  out.save(); out.globalAlpha = alpha; out.fillStyle = color; out.globalCompositeOperation = "lighter";
  const sway = 120 * Math.sin(t * 1.3 + x);
  out.beginPath(); out.moveTo(x - 40, 0); out.lineTo(x + 40, 0); out.lineTo(540 + sway + 260, 1300); out.lineTo(540 + sway - 260, 1300); out.closePath(); out.fill();
  out.restore();
}
// the dance starts on the first bar line after the scene begins, so its taps land on the music
const barAfter = (t) => (Math.ceil(beats(t, BPM) / 4) * 4 * 60) / BPM;
const scores = (a, b) => [[MAY, a, NEON.pink, 100], ["KingDance", b, NEON.cyan, 160]].forEach(([who, f, c, y]) => {
  out.save(); out.fillStyle = "rgba(10,8,30,.75)"; out.fillRect(60, y, 960, 44); out.fillStyle = c; out.fillRect(60, y, 960 * f, 44); out.restore();
  glowText(who, 80, y + 32, 30, NEON.white, { align: "left" });
});

const SCENES = [
  // frame 0: Tuấn at his PC across the aisle, shouting for Vô Đối
  { shots: ["mo"], draw(ts) {
    push(0, 1.25 + 0.02 * ts, 0, 320, 1450, () => room(ts));
    tag("CHỦ NHẬT · SOLO", 90, 600, -0.05, 1, 70);
  } },
  // the boy turns to Minh: no password
  { shots: ["pass"], draw(ts) {
    push(0, 1.25 + 0.04 * ts, 0, 720, 1350, () => room(ts));
    tag("MẬT KHẨU?", 560, 640, 0.05, pop(0.6, ts), 66);
  } },
  // he logs in on his own account and calls it a spare
  { shots: ["phu"], draw(ts, i, u, line) {
    push(0, 1.04 + 0.015 * ts, 0, 540, 1300, () => room(ts));
    if (line >= 0) tag(`${MAY} · Lv 9`, 470, 640, 0.04, pop(0.4, ts), 54);
    if (line >= 1) tag("?!", 150, 780, -0.08, pop(durOf("phu") * 0.45, u), 90);
    if (line >= 2) tag("NICK PHỤ!", 560, 800, -0.05, pop(durOf("phu") * 0.75, u), 66);
  } },
  // round one: Minh whispers every key, Mây_Trắng still misses, KingDance pulls away
  { shots: ["nhay"], flat: true, draw(ts) {
    const now = window.NOW, from = barAfter(now - ts), b = beats(now, BPM) - beats(from, BPM);
    plate("pl-san-khau", ts, 7);
    spot(250, NEON.pink, ts, 0.25); spot(830, NEON.cyan, ts, 0.25);
    P("pg-may-trang", 300, 1300 - (b < 0 ? 0 : 10 * Math.abs(Math.sin(Math.PI * b))), wide("pg-may-trang", 560), { shadow: 0, rot: b < 0 ? 0 : 0.06 * Math.sin(ts * 4.1) });
    P("pg-king", 790, 1300 - (b < 0 ? 0 : 24 * Math.abs(Math.sin(Math.PI * (b + 0.3)))), wide("pg-king", 600), { shadow: 0, rot: b < 0 ? 0 : 0.05 * Math.sin(ts * 2.7) });
    badge(9, MAY, 300, 640, 1.0);
    badge(20, "KingDance", 790, 640, 1.0);
    const { since, hits } = hud(now, BPM, from);
    if (b >= 0 && since < 0.9) {
      const k = pop(0, since, 0.3) * (since > 0.6 ? 1 - (since - 0.6) / 0.3 : 1);
      glowText(hits % 3 === 1 ? "GREAT" : "MISS", 300, 520, 60, hits % 3 === 1 ? NEON.cyan : "#ff6a6a", { k });
      glowText("PERFECT", 790, 520, 72, NEON.gold, { k });
    }
    const p = Math.min(1, ts / (window.STARTS.find((s) => s[0] === "nhay")[2] - 0.5));
    scores(0.5 - 0.3 * p, 0.5 + 0.4 * p);
    chat([[1.5, "Sói_Ca", "Vô Đối đâu??"], [3.5, "Mèo_Mun", "nick phụ gà thế =))"], [5.5, "HotGirl_9x", "King đỉnh quá <3"]], ts, 40, 230, 1000, 2);
    glowText("trái... phải... cách!", 540, 458, 40, NEON.white, { k: b < 0 ? 0 : 0.85 + 0.15 * Math.sin(ts * 6) });
  } },
  // round one lost
  { shots: ["thua"], flat: true, draw(ts) {
    plate("pl-san-khau", ts, 7);
    out.save(); out.globalAlpha = 0.6; P("pg-may-trang", 300, 1300, wide("pg-may-trang", 540), { shadow: 0 }); out.restore();
    P("pg-king", 790, 1300 - 16 * Math.abs(Math.sin(ts * 5)), wide("pg-king", 620), { shadow: 0 });
    scores(0.2, 0.9);
    glowText("HIỆP 1", 540, 420, 80, NEON.white, { k: pop(0.1, ts) });
    glowText("LOSE", 300, 600, 90, "#9aa0b5", { k: pop(0.4, ts) });
    glowText("WIN", 790, 600, 110, NEON.gold, { k: pop(0.6, ts) });
  } },
  // the boy turns round to Minh; the whole cafe watching
  { shots: ["kết"], draw(ts, i, u) {
    const said = durOf("kết");
    push(0, 1.1 + 0.05 * Math.min(ts, said), 0, 700, 1350, () => room(ts));
    tag("NGỒI VÀO ĐI...", 520, 640, 0.04, pop(0.3, ts), 60);
    if (u > said + 0.3) dim(0.25);
    tag("TẬP 11 · ĐỔI GHẾ", 140, 1590, -0.03, pop(said + 0.8, u), 58);
  } },
];

start({ plates: PLATES, cuts: CUTS, scenes: SCENES, card: ["Tập 10 · Lv 45", "VÔ ĐỐI", ""] });
