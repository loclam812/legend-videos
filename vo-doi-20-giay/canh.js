// The scenes of Vô Đối, episode 20 (Lv 64), "Chung kết". The engine is giay/may.js; the layers are listed in anh.js.
// Real life is grey paper; the game is flat. The two PCs of episode 19 (Tuấn turned round on his stool, Minh at his PC),
// then the best-of-five final on the game stage round by round, the tally and the room chat drawn by code, to 2-2.
// The first tag is on screen from frame 0: it does not pop in.
const BPM = 128; // keep in step with PIECES.dance3.bpm in giay/nhac.js: the HUD follows the music's beat grid
const NICK = "x_VôĐối_x";
const HOT = "HotGirl_9x";
const PLATES = ["pl-quan-net", "pl-san-khau"];
const CUTS = ["pg-dau-ngau", "pg-than-dung", "pg-than-a", "pg-than-b", "pg-than-c", "pg-king", "pg-king-a", "pg-king-b", "pg-king-c", "pg-tuan-choi", "pg-tuan-nghe", "pg-tuan-mat-cang", "pg-gai-may", "pg-ban-may",
  "pg-coi-may-nghi"];
// which way the generated pieces face, found by looking at them: 1 means the piece faces left as generated
const LEFT = { "tuan-choi": 0, "tuan-nghe": 1, "tuan-mat-cang": 1, "gai-may": 1, "ban-may": 1, "coi-may-nghi": 1 };
// where each body's neck is, for pasting the shared head (measured in episode 1)
const HEAD = { "pg-than-dung": [0.501, 0.435, 1.034], "pg-than-a": [0.472, 0.444, 0.935], "pg-than-b": [0.498, 0.446, 0.675], "pg-than-c": [0.47, 0.449, 0.983] };
const POSES = ["pg-than-a", "pg-than-b", "pg-than-a", "pg-than-b"];
const KING = ["pg-king-b", "pg-king-a", "pg-king-b", "pg-king-c"];

const wide = (name, height) => (height * L[name].w) / L[name].h;
const me = (body, mood, x, y, height, opts) => avatar(body, `pg-dau-${mood}`, x, y, wide(body, height), HEAD[body], opts);
function push(t, k0, rate, cx, cy, fn) {
  const k = k0 + rate * t;
  out.save(); out.translate(cx, cy); out.scale(k, k); out.translate(-cx, -cy); fn(); out.restore();
}
// a real-life piece facing `dir` (1 right, -1 left)
const face = (name, x, y, height, dir, opts = {}) => P(name, x, y, wide(name, height), { ...opts, flip: (LEFT[name.slice(3)] === 1) === (dir > 0) ? 1 : 0 });
// KingDance at beat `b`: a new pose on every beat, standing with his arms crossed only before the music starts
const king = (b, x, y, height, opts = {}) => { const n = b < 0 ? "pg-king" : KING[Math.floor(b) % 4]; P(n, x, y - (b < 0 ? 0 : 0.04 * height * Math.abs(Math.sin(Math.PI * b))), wide(n, height), { shadow: 0, ...opts }); };
const durOf = (label) => window.CUT.find((c) => c.label === label).lines.reduce((sum, l) => sum + l.dur, 0);
const firstLine = (label) => window.CUT.find((c) => c.label === label).lines[0].dur;
const dim = (a) => { out.save(); out.fillStyle = `rgba(20,22,28,${a})`; out.fillRect(0, 0, 1080, 1920); out.restore(); };
// drawn enlarged: the plate came back on a sheet of paper with a pale border
const cafe = (ts) => {
  out.save(); out.translate(540, 960); out.scale(1.14, 1.14); out.translate(-540, -960); plate("pl-quan-net", ts, 9); out.restore();
  out.save(); out.fillStyle = "#16181c"; out.fillRect(0, 1500, 1080, 420); out.restore();
};
// both boys playing, their PCs back to back, so both faces show
const play = (ts) => {
  cafe(ts);
  face("pg-tuan-choi", 270, 1650, 640, 1);
  face("pg-coi-may-nghi", 830, 1640, 580, -1);
};
// a face close up, the cafe out of focus behind it: Tuấn looks right and Minh left, as they sit in play()
function close(name, ts, height = 1250) {
  out.save(); out.filter = "blur(14px) brightness(0.8)"; out.translate(540, 960); out.scale(1.5, 1.5); out.translate(-540, -960); plate("pl-quan-net", ts, 9); out.restore();
  push(ts, 1, 0.03, 540, 1200, () => face(name, name.startsWith("pg-tuan") ? 520 : 560, 1930, height, name.startsWith("pg-tuan") ? 1 : -1));
}
function spot(x, color, t, alpha = 0.18) {
  out.save(); out.globalAlpha = alpha; out.fillStyle = color; out.globalCompositeOperation = "lighter";
  const sway = 120 * Math.sin(t * 1.3 + x);
  out.beginPath(); out.moveTo(x - 40, 0); out.lineTo(x + 40, 0); out.lineTo(540 + sway + 260, 1300); out.lineTo(540 + sway - 260, 1300); out.closePath(); out.fill();
  out.restore();
}
// the dance starts on the first bar line after the scene begins, so its taps land on the music
const barAfter = (t) => (Math.ceil(beats(t, BPM) / 4) * 4 * 60) / BPM;
const scores = (rows) => rows.forEach(([who, f, c, y]) => {
  out.save(); out.fillStyle = "rgba(10,8,30,.75)"; out.fillRect(60, y, 960, 44); out.fillStyle = c; out.fillRect(60, y, 960 * f, 44); out.restore();
  glowText(who, 80, y + 32, 30, NEON.white, { align: "left" });
});
// the final on the stage: Vô Đối on the left, KingDance on the right, both dancing on the beat
function stage(ts, b) {
  plate("pl-san-khau", ts, 7);
  spot(250, NEON.cyan, ts, 0.25); spot(830, NEON.gold, ts, 0.25);
  const up = (phase, h) => (b < 0 ? 0 : h * Math.abs(Math.sin(Math.PI * (b + phase))));
  me(b < 0 ? "pg-than-dung" : POSES[Math.floor(b) % 4], "ngau", 300, 1300 - up(0, 24), 560);
  king(b, 790, 1300, 600);
  badge(64, NICK, 300, 640, 1.0);
  badge(20, "KingDance", 790, 640, 1.0);
}
// one dancer alone on the stage, large
function solo(ts, b, mine, level) {
  plate("pl-san-khau", ts, 7);
  spot(250, mine ? NEON.cyan : NEON.gold, ts, 0.25); spot(830, mine ? NEON.cyan : NEON.gold, ts, 0.25);
  if (mine) me(b < 0 ? "pg-than-dung" : POSES[Math.floor(b) % 4], "ngau", 540, 1330 - (b < 0 ? 0 : 32 * Math.abs(Math.sin(Math.PI * b))), 800);
  else king(b, 540, 1330, 800);
  badge(mine ? level : 20, mine ? NICK : "KingDance", 540, 440, 1.1);
}
// someone watching the match at a PC of their own, in the upper or lower half of the split screen
function watcher(y, name, level, nick, ts) {
  out.save(); out.beginPath(); out.rect(0, y, 1080, 950); out.clip();
  out.fillStyle = y ? "#23262d" : "#2c2630"; out.fillRect(0, y, 1080, 950);
  face(name, 540, y + 900 + 6 * Math.sin(ts * 2 + y), 780, -1);
  out.restore();
  badge(level, nick, 800, y + 110, 1.0);
}
// the tally after each round, Vô Đối first, and who took the round
const TALLY = { h1: ["1 - 0", true], h2: ["1 - 1", false], h3: ["2 - 1", true], h4: ["2 - 2", false] };
const CHAT = {
  h1: [[0.4, HOT, "Vô Đối!!!"], [1.2, "Sói_Ca", "ez cho Vô Đối"]],
  h2: [[0.4, "Mèo_Mun", "King gỡ rồi kìa"], [1.2, HOT, "cố lên anh ơi"]],
  h3: [[0.6, "Rồng_Đỏ", "1 hiệp nữa là xong"], [1.8, "Sói_Ca", "GG King"]],
  h4: [[2.6, "Mèo_Mun", "KING NHẢY ĐẸP THẾ???"], [3.6, HOT, "2-2 trời ơi"], [4.4, "Sói_Ca", "HIỆP 5!!!"]],
};

const SCENES = [
  // frame 0: the two finalists face to face on the stage; then Tuấn turned round on his stool, saying it again; then Minh
  { shots: ["mo"], draw(ts, i, u, line) {
    const lines = window.CUT.find((c) => c.label === "mo").lines;
    if (line === 0) {
      push(0, 1.12 + 0.03 * ts, 0, 540, 1050, () => stage(ts, -1));
      glowText("CHUNG KẾT", 540, 280, 96, NEON.gold);
      glowText("VS", 540, 1000, 130, NEON.pink);
    } else if (line === 1) close("pg-tuan-mat-cang", u - lines[0].dur);
    else {
      view(830, 1300, 1.45 + 0.04 * ts, () => play(ts));
      tag("CHƯA NHƯỜNG AI", 380, 560, 0.04, pop(lines[0].dur + lines[1].dur + 0.3, u), 62);
    }
  } },
  // ten at night: the cafe empty but for the two of them; then those who watch from elsewhere
  { shots: ["dem"], draw(ts) {
    const cutAt = firstLine("dem") * 0.62;
    if (ts < cutAt) push(0, 1.02 + 0.02 * ts, 0, 560, 1350, () => { play(ts); dim(0.3); });
    else {
      watcher(0, "pg-gai-may", 41, HOT, ts); watcher(960, "pg-ban-may", 9, "Mây_Trắng", ts);
      glowText(`Đang xem: ${Math.floor(1040 + 60 * (ts - cutAt)).toLocaleString("vi-VN")}`, 540, 955, 60, NEON.gold);
    }
  } },
  // rounds one to four, each in its own shots: Vô Đối alone; KingDance alone; both, then Tuấn's face with one round left
  // to lose; Tuấn at his PC, his eyes closing, then KingDance on the beat with the HUD running
  { shots: ["h1", "h2", "h3", "h4"], flat: true, draw(ts, i, u) {
    const label = ["h1", "h2", "h3", "h4"][i], [tally, mine] = TALLY[label], said = durOf(label);
    const now = window.NOW, from = barAfter(now - ts), b = beats(now, BPM) - beats(from, BPM);
    if (label === "h3" && u > said * 0.5) { close("pg-tuan-mat-cang", u - said * 0.5); tag("1 HIỆP NỮA", 90, 330, -0.05, pop(said * 0.5 + 0.2, u), 66); return; }
    if (label === "h4" && u < said * 0.35) { view(300, 1300, 1.5 + 0.05 * u, () => play(ts)); return; }
    if (label === "h4" && u < said + 0.5) { close("pg-tuan-nghe", u - said * 0.35); return; }
    if (label === "h3") stage(ts, b); else solo(ts, b, mine, 64);
    const top = label === "h3" ? 290 : 130, done = label !== "h4" || u > said + 2.4;
    glowText(`HIỆP ${i + 1}`, 540, label === "h4" && !done ? 300 : top, 64, NEON.white);
    if (done) glowText(tally, 540, top + 150, 140, mine ? NEON.cyan : NEON.gold, { k: pop(label === "h4" ? said + 2.4 : 0.3, u) });
    else {
      const { since, hits } = hud(now, BPM, from);
      if (b >= 0 && since < 0.9) {
        const k = pop(0, since, 0.3) * (since > 0.6 ? 1 - (since - 0.6) / 0.3 : 1);
        glowText("PERFECT", 540, 1400, 90, NEON.gold, { k });
      }
      const p = Math.min(1, (u - said) / 2.4);
      scores([[NICK, 0.5 + 0.3 * p, NEON.cyan, 100], ["KingDance", 0.4 + 0.45 * p, NEON.gold, 160]]);
    }
    if (done) chat(CHAT[label], u, 40, 1460, 1000, 2);
  } },
  // 2-2: the deciding round is next
  { shots: ["kết"], flat: true, draw(ts, i, u) {
    const said = durOf("kết");
    const now = window.NOW, b = beats(now, BPM) - beats(barAfter(now - ts), BPM);
    stage(ts, b);
    dim(0.45);
    glowText("2 - 2", 540, 220, 170, NEON.pink, { k: pop(0.1, ts) });
    glowText("HIỆP 5", 540, 1420, 110, NEON.white, { k: pop(said + 0.2, u) });
    if (u > said + 0.3) dim(0.25);
    tag("TẬP 21 · MŨI TÊN CUỐI", 140, 1590, -0.03, pop(said + 0.8, u), 58);
  } },
];

start({ plates: PLATES, cuts: CUTS, scenes: SCENES, card: ["Tập 20 · Lv 64", "VÔ ĐỐI", ""] });
