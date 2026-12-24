// The scenes of Vô Đối, episode 19 (Lv 62), "Bán kết". The engine is giay/may.js; the layers are listed in anh.js.
// Real life is grey paper; the game is flat. Two PCs in a row at chú Ba's, both facing left, Tuấn at the left one turned
// round on his stool towards Minh at the right one, as in episode 12; the two semi-finals split the screen, then each is shown alone.
// The first tag is on screen from frame 0: it does not pop in.
const BPM = 128; // keep in step with PIECES.dance2.bpm in giay/nhac.js: the HUD follows the music's beat grid
const NICK = "x_VôĐối_x";
const HOT = "HotGirl_9x";
const PLATES = ["pl-quan-net", "pl-san-khau"];
const CUTS = ["pg-dau-vui", "pg-dau-ngau", "pg-than-dung", "pg-than-a", "pg-than-b", "pg-than-c", "pg-king", "pg-king-a", "pg-king-b", "pg-king-c", "pg-tuan-choi",
  "pg-tuan-canh", "pg-coi-may-nghi"];
// which way the generated pieces face, found by looking at them: 1 means the piece faces left as generated
const LEFT = { "tuan-choi": 0, "tuan-canh": 1, "coi-may-nghi": 1 };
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
// two PCs in a row, both facing left: Tuấn on his stool turned round towards Minh, Minh at his PC looking at the keys
const row = (ts) => {
  cafe(ts);
  face("pg-tuan-canh", 320, 1660, 640, 1);
  face("pg-coi-may-nghi", 800, 1640, 580, -1);
};
// both boys playing, their PCs back to back, so both faces show
const play = (ts) => {
  cafe(ts);
  face("pg-tuan-choi", 270, 1650, 640, 1);
  face("pg-coi-may-nghi", 830, 1640, 580, -1);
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
// one semi-final in a band of the split screen: the player, the opponent's name and the score in rounds
function match(y, ts, who, them, score, mine) {
  out.save(); out.fillStyle = "rgba(10,8,30,.7)"; out.strokeStyle = mine ? NEON.cyan : NEON.pink; out.lineWidth = 5;
  out.beginPath(); out.roundRect(40, y, 1000, 500, 28); out.fill(); out.stroke(); out.restore();
  const bob = 14 * Math.abs(Math.sin(ts * 6.7));
  if (mine) me(POSES[Math.floor(ts * 2.1) % 4], "ngau", 230, y + 470 - bob, 400);
  else king(ts * 2.1, 230, y + 470, 400);
  glowText(who, 650, y + 120, 48, mine ? NEON.cyan : NEON.gold);
  glowText(`vs ${them}`, 650, y + 200, 40, NEON.white);
  glowText(score, 650, y + 360, 120, mine ? NEON.cyan : "#ff6a6a");
}

const SCENES = [
  // frame 0: KingDance a round down; then Tuấn himself at his PC; then Minh, at the next one
  { shots: ["mo"], draw(ts, i, u, line) {
    const lines = window.CUT.find((c) => c.label === "mo").lines;
    if (line === 0 && u < lines[0].dur * 0.55) {
      push(0, 1 + 0.03 * ts, 0, 540, 900, () => {
        plate("pl-san-khau", ts, 7);
        spot(300, "#ff6a6a", ts, 0.22); spot(780, "#ff6a6a", ts, 0.22);
        king(beats(window.NOW, BPM), 540, 1330, 800);
      });
      glowText("BÁN KẾT", 540, 180, 64, NEON.gold);
      glowText("0 - 1", 540, 330, 170, "#ff6a6a");
      badge(20, "KingDance", 540, 470, 1.1);
    } else if (line === 0) view(300, 1300, 1.5 + 0.05 * ts, () => play(ts));
    else {
      view(800, 1300, 1.3 + 0.04 * ts, () => play(ts));
      tag("NGHE NHẠC.", 380, 620, 0.04, pop(lines[0].dur + lines[1].dur + 0.2, u), 66);
    }
  } },
  // the two semi-finals at once, split; HotGirl cheering in the room chat
  { shots: ["ban"], flat: true, draw(ts) {
    plate("pl-san-khau", ts, 7);
    glowText("BÁN KẾT", 540, 110, 64, NEON.gold, { k: pop(0.1, ts) });
    match(150, ts, "KingDance", "Sói_Ca", "0 - 1", false);
    match(680, ts, NICK, "Mèo_Mun", "1 - 0", true);
    chat([[1.6, HOT, "Vô Đối cố lên!!!"]], ts, 40, 1200, 1000, 1);
  } },
  // Minh's semi-final over in two rounds
  { shots: ["toi"], flat: true, draw(ts) {
    plate("pl-san-khau", ts, 7);
    confetti(ts);
    me(POSES[Math.floor(ts * 2.1) % 4], "vui", 540, 1260 - 18 * Math.abs(Math.sin(ts * 6.7)), 640);
    badge(62, NICK, 540, 560, 1.1);
    glowText("2 - 0", 540, 330, 130, NEON.cyan, { k: pop(0.3, ts) });
    glowText("WIN", 540, 450, 80, NEON.gold, { k: pop(0.6, ts) });
    chat([[1.4, HOT, "đỉnh quá anh ơi ^^"]], ts, 40, 1180, 1000, 1);
  } },
  // KingDance's third round: on the beat at last, PERFECT after PERFECT, then the win
  { shots: ["nghe"], flat: true, draw(ts) {
    const now = window.NOW, from = barAfter(now - ts), b = beats(now, BPM) - beats(from, BPM);
    const won = ts > durOf("nghe") + 2.4;
    plate("pl-san-khau", ts, 7);
    spot(300, NEON.cyan, ts, 0.22); spot(780, NEON.gold, ts, 0.22);
    king(b, 540, 1300, 620);
    badge(20, "KingDance", 540, 640, 1.1);
    if (won) {
      confetti(ts);
      glowText("2 - 1", 540, 330, 130, NEON.gold, { k: pop(durOf("nghe") + 2.4, ts) });
      glowText("WIN", 540, 470, 90, NEON.gold, { k: pop(durOf("nghe") + 2.6, ts) });
      return;
    }
    glowText("HIỆP 3", 540, 300, 60, NEON.white, { k: pop(0.1, ts) });
    const p = Math.min(1, ts / (durOf("nghe") + 2.4));
    scores([["KingDance", 0.3 + 0.62 * p, NEON.gold, 100], ["Sói_Ca", 0.3 + 0.45 * p, NEON.pink, 160]]);
    const { since, hits } = hud(now, BPM, from);
    if (b >= 0 && since < 0.9) {
      const k = pop(0, since, 0.3) * (since > 0.6 ? 1 - (since - 0.6) / 0.3 : 1);
      glowText(hits % 3 === 1 ? "GREAT" : "PERFECT", 540, 520, 80, hits % 3 === 1 ? NEON.cyan : NEON.gold, { k });
    }
  } },
  // Tuấn turned round on his stool: no pity in the final; Minh says nothing
  { shots: ["kết"], draw(ts, i, u, line) {
    const said = durOf("kết"), first = firstLine("kết");
    if (line === 0) {
      push(0, 1.25 + 0.04 * ts, 0, 330, 1300, () => row(ts));
      tag("KHÔNG ĐƯỢC NHƯỜNG", 90, 720, -0.05, pop(0.2, ts), 60);
    } else {
      push(0, 1.25 + 0.15 * sm(0, 1, Math.min(1, (u - first) / 3)), 0, 800, 1350, () => row(ts));
    }
    if (u > said + 0.3) dim(0.25);
    tag("TẬP 20 · CHUNG KẾT", 160, 1590, -0.03, pop(said + 0.8, u), 60);
  } },
];

start({ plates: PLATES, cuts: CUTS, scenes: SCENES, card: ["Tập 19 · Lv 62", "VÔ ĐỐI", ""] });
