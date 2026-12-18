// The scenes of Vô Đối, episode 20 (Lv 64), "Chung kết". The engine is giay/may.js; the layers are listed in anh.js.
// Real life is grey paper; the game is flat. The two PCs of episode 19 (Tuấn turned round on his stool, Minh at his PC),
// then the best-of-five final on the game stage round by round, the tally and the room chat drawn by code, to 2-2.
// The first tag is on screen from frame 0: it does not pop in.
const BPM = 128; // keep in step with PIECES.dance3.bpm in giay/nhac.js: the HUD follows the music's beat grid
const NICK = "x_VôĐối_x";
const HOT = "HotGirl_9x";
const PLATES = ["pl-quan-net", "pl-san-khau"];
const CUTS = ["pg-dau-ngau", "pg-than-dung", "pg-than-a", "pg-than-b", "pg-than-c", "pg-king",
  "pg-tuan-canh", "pg-coi-may-nghi"];
// which way the generated pieces face, found by looking at them: 1 means the piece faces left as generated
const LEFT = { "tuan-canh": 1, "coi-may-nghi": 1 };
// where each body's neck is, for pasting the shared head (measured in episode 1)
const HEAD = { "pg-than-dung": [0.501, 0.435, 1.034], "pg-than-a": [0.472, 0.444, 0.935], "pg-than-b": [0.498, 0.446, 0.675], "pg-than-c": [0.47, 0.449, 0.983] };
const POSES = ["pg-than-a", "pg-than-b", "pg-than-c", "pg-than-b"];

const wide = (name, height) => (height * L[name].w) / L[name].h;
const me = (body, mood, x, y, height, opts) => avatar(body, `pg-dau-${mood}`, x, y, wide(body, height), HEAD[body], opts);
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
// the two PCs of episode 19: Tuấn on his stool turned round towards Minh, Minh at his PC looking at the keys
const row = (ts) => {
  cafe(ts);
  face("pg-tuan-canh", 320, 1660, 640, 1);
  face("pg-coi-may-nghi", 800, 1640, 580, -1);
};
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
  P("pg-king", 790, 1300 - up(0.3, 22), wide("pg-king", 600), { shadow: 0, rot: b < 0 ? 0 : 0.05 * Math.sin(ts * 2.7) });
  badge(64, NICK, 300, 640, 1.0);
  badge(20, "KingDance", 790, 640, 1.0);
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
  // frame 0: Tuấn turned round on his stool, saying it again; then Minh
  { shots: ["mo"], draw(ts, i, u, line) {
    if (line === 0) {
      push(0, 1.3 + 0.04 * ts, 0, 330, 1300, () => row(ts));
      tag("KHÔNG ĐƯỢC NHƯỜNG", 90, 720, -0.05, 1, 60);
    } else {
      push(0, 1.3 + 0.04 * ts, 0, 800, 1350, () => row(ts));
      tag("CHƯA NHƯỜNG AI", 380, 640, 0.04, pop(firstLine("mo") + 0.3, u), 62);
    }
  } },
  // ten at night: the cafe empty but for the two of them
  { shots: ["dem"], draw(ts) {
    push(0, 1.02 + 0.02 * ts, 0, 560, 1350, () => { row(ts); dim(0.3); });
    tag("CHUNG KẾT · 5 HIỆP", 90, 600, -0.04, pop(0.3, ts), 60);
  } },
  // rounds one to four on the stage; in round four KingDance dances to the beat and the HUD runs
  { shots: ["h1", "h2", "h3", "h4"], flat: true, draw(ts, i, u) {
    const label = ["h1", "h2", "h3", "h4"][i], [tally, mine] = TALLY[label];
    const now = window.NOW, from = barAfter(now - ts), b = beats(now, BPM) - beats(from, BPM);
    stage(ts, b);
    glowText(`HIỆP ${i + 1}`, 540, 290, 64, NEON.white, { k: pop(0.05, u) });
    const done = label !== "h4" || u > durOf("h4") + 1.6;
    if (done) {
      glowText(mine ? NICK : "KingDance", 540, 390, 52, mine ? NEON.cyan : NEON.gold, { k: pop(0.3, u) });
      glowText(tally, 540, 500, 90, NEON.pink, { k: pop(0.5, u) });
    } else {
      const { since, hits } = hud(now, BPM, from);
      if (b >= 0 && since < 0.9) {
        const k = pop(0, since, 0.3) * (since > 0.6 ? 1 - (since - 0.6) / 0.3 : 1);
        glowText("PERFECT", 790, 520, 66, NEON.gold, { k });
      }
      scores([[NICK, 0.5 + 0.3 * Math.min(1, u / 4), NEON.cyan, 100], ["KingDance", 0.4 + 0.45 * Math.min(1, u / 4), NEON.gold, 160]]);
    }
    chat(CHAT[label], u, 40, 1080, 1000, 2);
  } },
  // 2-2: the deciding round is next
  { shots: ["kết"], flat: true, draw(ts, i, u) {
    const said = durOf("kết");
    const now = window.NOW, b = beats(now, BPM) - beats(barAfter(now - ts), BPM);
    stage(ts, b);
    dim(0.45);
    glowText("2 - 2", 540, 900, 170, NEON.pink, { k: pop(0.1, ts) });
    glowText("HIỆP 5", 540, 1080, 90, NEON.white, { k: pop(firstLine("kết") * 0.6, u) });
    if (u > said + 0.3) dim(0.25);
    tag("TẬP 21 · MŨI TÊN CUỐI", 140, 1590, -0.03, pop(said + 0.8, u), 58);
  } },
];

start({ plates: PLATES, cuts: CUTS, scenes: SCENES, card: ["Tập 20 · Lv 64", "VÔ ĐỐI", ""] });
