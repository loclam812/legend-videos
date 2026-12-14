// The scenes of Vô Đối, episode 11 (Lv 47), "Đổi ghế". The engine is giay/may.js; the layers are listed in anh.js.
// Real life is grey paper; the game is flat. Minh at PC 9 on the right facing left, Tuấn standing in the aisle on the
// left facing right. Minh plays round two on Mây_Trắng, wins it, and Tuấn calls him to the PC next to his own.
// The first tag is on screen from frame 0: it does not pop in.
const BPM = 128; // keep in step with PIECES.dance3.bpm in giay/nhac.js: the HUD follows the music's beat grid
const PLATES = ["pl-san-khau", "pl-quan-net"];
const CUTS = ["pg-may-trang", "pg-king", "pg-coi-may", "pg-coi-may-cuoi", "pg-tuan-dung", "pg-tuan-cuoi"];
// which way the generated pieces face, found by looking at them: 1 means the piece faces left as generated
const LEFT = { "coi-may": 1, "coi-may-cuoi": 1, "tuan-dung": 0, "tuan-cuoi": 0 };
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
const minh = (name = "pg-coi-may") => face(name, 800, 1660, 520, -1);
const shake = (t, len = 0.8, amp = 14) => (t < len ? amp * (1 - t / len) * Math.sin(t * 55) : 0);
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
  // frame 0: Minh already on the stool at PC 9, Tuấn on his feet in the aisle
  { shots: ["mo"], draw(ts) {
    push(0, 1.08 + 0.02 * ts, 0, 560, 1350, () => {
      cafe(ts);
      minh();
      face("pg-tuan-dung", 300 + shake(ts), 1690, 780, 1);
    });
    tag("THẰNG CÒI?!", 110 + shake(ts, 0.8, 6), 600, -0.05, 1, 76);
  } },
  // Minh, eyes on the screen
  { shots: ["ngoi"], draw(ts) {
    push(0, 1.3 + 0.04 * ts, 0, 780, 1400, () => { cafe(ts); minh(); });
    tag("CHƠI HỘ 1 HIỆP", 430, 640, 0.05, pop(0.4, ts), 60);
  } },
  { shots: ["cuoi"], draw(ts) {
    push(0, 1.04 + 0.015 * ts, 0, 540, 1350, () => {
      cafe(ts);
      minh();
      face("pg-tuan-cuoi", 320, 1690 + 6 * Math.abs(Math.sin(ts * 9)), 760, 1);
    });
    tag("HA HA HA", 110, 620, -0.05, pop(0.2, ts), 62);
  } },
  // the login: not Vô Đối, still Mây_Trắng Lv 9
  { shots: ["nick"], flat: true, draw(ts, i, u, line) {
    plate("pl-san-khau", ts, 7);
    P("pg-may-trang", 540, 1300, wide("pg-may-trang", 620), { shadow: 0 });
    const k = pop(0.2, ts);
    glowText("x_VôĐối_x", 540, 420, 76, NEON.gold, { k });
    if (ts > 0.9) {
      const f = Math.min(1, (ts - 0.9) / 0.4);
      out.save(); out.strokeStyle = "#ff6a6a"; out.lineWidth = 14; out.lineCap = "round";
      out.beginPath(); out.moveTo(290, 428); out.lineTo(290 + 500 * f, 428); out.stroke(); out.restore();
    }
    if (line >= 1) badge(9, MAY, 540, 620, 1.7 * pop(window.CUT.find((c) => c.label === "nick").lines[0].dur, u));
  } },
  // round two: Minh's hands on Mây_Trắng, PERFECT after PERFECT, the score turning
  { shots: ["nhay"], flat: true, draw(ts) {
    const now = window.NOW, from = barAfter(now - ts), b = beats(now, BPM) - beats(from, BPM);
    plate("pl-san-khau", ts, 7);
    spot(250, NEON.pink, ts, 0.25); spot(830, NEON.cyan, ts, 0.25);
    P("pg-may-trang", 300, 1300 - (b < 0 ? 0 : 26 * Math.abs(Math.sin(Math.PI * b))), wide("pg-may-trang", 580), { shadow: 0, rot: b < 0 ? 0 : 0.06 * Math.sin(ts * 4.1) });
    P("pg-king", 790, 1300 - (b < 0 ? 0 : 18 * Math.abs(Math.sin(Math.PI * (b + 0.3)))), wide("pg-king", 600), { shadow: 0, rot: b < 0 ? 0 : 0.05 * Math.sin(ts * 2.7) });
    badge(9, MAY, 300, 640, 1.0);
    badge(20, "KingDance", 790, 640, 1.0);
    const { since, hits } = hud(now, BPM, from);
    if (b >= 0 && since < 0.9) {
      const k = pop(0, since, 0.3) * (since > 0.6 ? 1 - (since - 0.6) / 0.3 : 1);
      glowText("PERFECT", 300, 520, 72, NEON.gold, { k });
      glowText(hits % 3 === 2 ? "GREAT" : "PERFECT", 790, 520, 60, hits % 3 === 2 ? NEON.cyan : NEON.gold, { k });
    }
    const p = Math.min(1, ts / (window.STARTS.find((s) => s[0] === "nhay")[2] - 0.5));
    scores(0.2 + 0.72 * p, 0.25 + 0.5 * p);
    chat([[1.5, "Sói_Ca", "ơ Mây Trắng???"], [3.5, "Mèo_Mun", "lv 9 mà PERFECT??"], [5.5, "HotGirl_9x", "hack à =))"]], ts, 40, 230, 1000, 2);
    glowText("HIỆP 2", 540, 458, 56, NEON.white, { k: pop(0.1, ts) });
  } },
  { shots: ["thang"], flat: true, draw(ts) {
    plate("pl-san-khau", ts, 7);
    P("pg-may-trang", 300, 1300 - 16 * Math.abs(Math.sin(ts * 5)), wide("pg-may-trang", 600), { shadow: 0 });
    out.save(); out.globalAlpha = 0.6; P("pg-king", 790, 1300, wide("pg-king", 560), { shadow: 0 }); out.restore();
    scores(0.92, 0.75);
    glowText("HIỆP 2", 540, 330, 70, NEON.white, { k: pop(0.1, ts) });
    glowText("1 - 1", 540, 480, 120, NEON.pink, { k: pop(1.0, ts) });
    glowText("WIN", 300, 660, 110, NEON.gold, { k: pop(0.4, ts) });
    glowText("LOSE", 790, 660, 90, "#9aa0b5", { k: pop(0.6, ts) });
  } },
  // Tuấn stares; Minh keeps his eyes on the screen, a small smile he cannot hide
  { shots: ["nghi"], draw(ts) {
    push(0, 1.12 + 0.04 * ts, 0, 440, 1350, () => {
      cafe(ts);
      minh("pg-coi-may-cuoi");
      face("pg-tuan-dung", 300, 1690, 780, 1);
    });
    tag("LEVEL 9??", 120, 620, -0.05, pop(0.3, ts), 66);
  } },
  // Tuấn points at the seat beside his own; Minh frozen
  { shots: ["kết"], draw(ts, i, u) {
    const said = durOf("kết");
    push(0, 1.05 + 0.05 * Math.min(ts, said), 0, 640, 1350, () => {
      cafe(ts);
      minh();
      face("pg-tuan-dung", 280, 1690, 790, 1);
    });
    tag("HIỆP CUỐI", 560, 690, -0.05, pop(0.3, ts), 66);
    tag("NGỒI CẠNH TAO", 500, 830, 0.04, pop(0.9, ts), 58);
    if (u > said + 0.3) dim(0.25);
    tag("TẬP 12 · HIỆP CUỐI", 140, 1590, -0.03, pop(said + 0.8, u), 58);
  } },
];

start({ plates: PLATES, cuts: CUTS, scenes: SCENES, card: ["Tập 11 · Lv 47", "VÔ ĐỐI", ""] });
