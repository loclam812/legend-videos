// The scenes of Vô Đối, episode 21 (Lv 65), "Mũi tên cuối". The engine is giay/may.js; the layers are listed in anh.js.
// Real life is grey paper; the game is flat. The two PCs of episode 19, round five on the stage, a sepia flash of the
// pass, the bills and Tuấn, then Minh's keyboard close with his hand (drawn by code: the model does not draw hands): the
// finger stops over the space bar, lifts off it, and the picture freezes. The first tag is on screen from frame 0.
const BPM = 128; // keep in step with PIECES.dance.bpm in giay/nhac.js: the HUD follows the music's beat grid
const NICK = "x_VôĐối_x";
const HOT = "HotGirl_9x";
const PLATES = ["pl-quan-net", "pl-san-khau"];
const CUTS = ["pg-dau-vui", "pg-dau-ngau", "pg-than-dung", "pg-than-a", "pg-than-b", "pg-than-c", "pg-king",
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
  badge(65, NICK, 300, 640, 1.0);
  badge(20, "KingDance", 790, 640, 1.0);
}
// the last arrow alone: one tile, the track, the pink hit zone and the gold marker at `p` (0 to 1)
function lastArrow(p, y = 760) {
  out.save();
  out.fillStyle = "rgba(18,10,42,.86)"; out.strokeStyle = NEON.cyan; out.lineWidth = 4;
  out.beginPath(); out.roundRect(60, y - 150, 960, 300, 28); out.fill(); out.stroke();
  out.fillStyle = NEON.cyan; out.shadowColor = NEON.cyan; out.shadowBlur = 24;
  out.beginPath(); out.roundRect(160, y - 120, 120, 120, 20); out.fill();
  out.shadowBlur = 0; out.fillStyle = NEON.ink;
  out.beginPath(); out.moveTo(220, y - 100); out.lineTo(256, y - 60); out.lineTo(232, y - 60); out.lineTo(232, y - 22); out.lineTo(208, y - 22); out.lineTo(208, y - 60); out.lineTo(184, y - 60); out.closePath(); out.fill();
  const tx = 120, tw = 840, ty = y + 80, zone = 0.75;
  out.fillStyle = "rgba(255,255,255,.14)"; out.beginPath(); out.roundRect(tx, ty - 10, tw, 20, 10); out.fill();
  out.fillStyle = NEON.pink; out.shadowColor = NEON.pink; out.shadowBlur = 18; out.fillRect(tx + tw * zone - 16, ty - 26, 32, 52);
  out.fillStyle = NEON.gold; out.shadowColor = NEON.gold; out.beginPath(); out.arc(tx + tw * p, ty, 20, 0, 7); out.fill();
  out.restore();
}
// Minh's keyboard, close, with his hand over it, one finger above the space bar: its tip at `tip`, trembling by `shiver`;
// the hand comes in from the top in a white shirt sleeve, in front of the last arrow on the screen behind (marker at `p`)
const SPACE_TOP = 1380;
function keyboard(tip, shiver, p) {
  out.save();
  out.fillStyle = "#1b1d22"; out.fillRect(0, 0, 1080, 1920);
  lastArrow(p);
  out.fillStyle = "#d9d2bf"; out.strokeStyle = "#2a2c31"; out.lineWidth = 6;
  out.beginPath(); out.roundRect(30, 980, 1020, 640, 30); out.fill(); out.stroke();
  for (let r = 0; r < 3; r++) for (let c = 0; c < 9; c++) {
    out.fillStyle = "#ece6d4"; out.beginPath(); out.roundRect(70 + c * 108 + (r % 2) * 30, 1020 + r * 118, 92, 96, 12); out.fill(); out.stroke();
  }
  out.fillStyle = "#ece6d4"; out.beginPath(); out.roundRect(230, SPACE_TOP, 620, 110, 16); out.fill(); out.stroke();
  out.fillStyle = "#6b6f78"; out.font = `800 34px ${UI_FONT}`; out.textAlign = "center"; out.fillText("SPACE", 540, SPACE_TOP + 68);
  const x = 560 + shiver;
  out.fillStyle = "#eceae4"; out.beginPath(); out.roundRect(x - 210, tip - 1300, 360, 560, 40); out.fill(); out.stroke();
  out.fillStyle = "#c9bcae";
  out.beginPath(); out.roundRect(x - 190, tip - 780, 330, 300, 90); out.fill(); out.stroke();
  [-150, -95, 90].forEach((dx) => { out.beginPath(); out.roundRect(x + dx - 30, tip - 560, 60, 170, 30); out.fill(); out.stroke(); });
  out.beginPath(); out.roundRect(x - 58, tip - 560, 116, 560, 56); out.fill(); out.stroke();
  out.fillStyle = "#e3d9cc"; out.beginPath(); out.roundRect(x - 38, tip - 120, 76, 90, 28); out.fill(); out.stroke();
  out.restore();
}
// what comes back to him: the pass of episode 17 and the bills of episode 18, drawn as before, on dark paper
function pass(x, y) {
  out.save(); out.translate(x, y); out.rotate(0.08); out.scale(1.6, 1.6);
  out.fillStyle = "#ece8dd"; out.strokeStyle = "#2a2c31"; out.lineWidth = 5;
  out.beginPath(); out.roundRect(-210, -150, 420, 300, 18); out.fill(); out.stroke();
  out.fillStyle = "#5d6f86"; out.fillRect(-210, -150, 420, 64);
  out.fillStyle = "#ece8dd"; out.font = `900 34px ${UI_FONT}`; out.textAlign = "center"; out.fillText("BỆNH VIỆN", 0, -106);
  out.fillStyle = "#2a2c31"; out.font = `900 30px ${UI_FONT}`; out.fillText("THẺ NGƯỜI NHÀ", 0, -42);
  out.fillText("BỆNH NHÂN", 0, -6);
  out.font = `700 26px ${UI_FONT}`; out.fillText("Khoa Nội · Giường 12", 0, 40);
  out.restore();
}
function bill(x, y, rot) {
  out.save(); out.translate(x, y); out.rotate(rot); out.scale(2.2, 2.2);
  out.fillStyle = "#ece8dd"; out.strokeStyle = "#2a2c31"; out.lineWidth = 3;
  out.fillRect(-115, -75, 230, 150); out.strokeRect(-115, -75, 230, 150);
  out.fillStyle = "#2a2c31"; out.font = `900 17px ${UI_FONT}`; out.textAlign = "center"; out.fillText("PHIẾU THU VIỆN PHÍ", 0, -46);
  out.fillStyle = "rgba(42,44,49,.45)"; for (let n = 0; n < 3; n++) out.fillRect(-90, -28 + 18 * n, n === 1 ? 120 : 180, 6);
  out.save(); out.translate(36, 42); out.rotate(-0.18);
  out.strokeStyle = "#b23a3a"; out.lineWidth = 3; out.strokeRect(-52, -18, 104, 34);
  out.fillStyle = "#b23a3a"; out.font = `900 22px ${UI_FONT}`; out.fillText("CÒN NỢ", 0, 7);
  out.restore();
  out.restore();
}
function sepia(fn) {
  out.save(); out.filter = "sepia(0.75) contrast(0.9) brightness(0.85)"; fn(); out.restore();
  const g = out.createRadialGradient(540, 960, 400, 540, 960, 1150); g.addColorStop(0, "rgba(20,14,8,0)"); g.addColorStop(1, "rgba(20,14,8,.6)");
  out.save(); out.fillStyle = g; out.fillRect(0, 0, 1080, 1920); out.restore();
}
const ZONE = 0.75;

const SCENES = [
  // frame 0: Tuấn turned round on his stool; then Minh
  { shots: ["mo"], draw(ts, i, u, line) {
    if (line === 0) {
      push(0, 1.3 + 0.04 * ts, 0, 330, 1300, () => row(ts));
      tag("ĐÁNH HẾT SỨC", 90, 720, -0.05, 1, 64);
    } else {
      push(0, 1.3 + 0.04 * ts, 0, 800, 1350, () => row(ts));
      tag("MÀY CŨNG THẾ", 380, 640, 0.04, pop(firstLine("mo") + 0.3, u), 62);
    }
  } },
  // round five: Vô Đối just ahead, the arrows running out
  { shots: ["h5"], flat: true, draw(ts) {
    const now = window.NOW, from = barAfter(now - ts), b = beats(now, BPM) - beats(from, BPM);
    stage(ts, b);
    glowText("HIỆP 5 · 2 - 2", 540, 300, 60, NEON.white);
    const p = Math.min(1, ts / 4);
    scores([[NICK, 0.6 + 0.32 * p, NEON.cyan, 100], ["KingDance", 0.6 + 0.29 * p, NEON.gold, 160]]);
    hud(now, BPM, from);
    chat([[1.0, HOT, "1 mũi nữa thôi anh ơi!!!"]], ts, 40, 1080, 1000, 1);
  } },
  // the whole server holding its breath: the room chat floods, the watchers count up
  { shots: ["chat"], flat: true, draw(ts) {
    const now = window.NOW, b = beats(now, BPM) - beats(barAfter(now - ts), BPM);
    stage(ts, b);
    dim(0.35);
    glowText(`Đang xem: ${Math.floor(1180 + 140 * ts).toLocaleString("vi-VN")}`, 540, 300, 46, NEON.gold);
    chat([[0.1, "Sói_Ca", "VÔ ĐỐI 1 MŨI NỮA!!!"], [0.5, "Mèo_Mun", "King cố lên!!!"], [0.9, HOT, "anh ơi!!!"], [1.3, "Rồng_Đỏ", "đừng hụt nhé"], [1.7, "Bé_Bông", "tim tôi =(("]], ts, 40, 420, 1000, 5);
  } },
  // what he knows comes back in sepia: the pass and the bills, then Tuấn's own words
  { shots: ["nho"], draw(ts, i, u, line, v) {
    const first = firstLine("nho"), k = line === 0 ? (v < first / 2 ? 0 : 1) : 2;
    sepia(() => {
      out.save(); out.fillStyle = "#2b2d31"; out.fillRect(0, 0, 1080, 1920); out.restore();
      if (k === 0) pass(540, 900);
      else if (k === 1) { bill(470, 820, -0.12); bill(610, 900, 0.1); bill(540, 990, -0.03); }
      else push(0, 1.5, 0, 330, 1300, () => row(ts));
    });
    tag(["GIƯỜNG 12", "5 TRIỆU", "KHÔNG ĐƯỢC NHƯỜNG"][k], 90, 1180, -0.04, pop([0.1, first / 2 + 0.1, first + 0.1][k], u), 60);
  } },
  // the keyboard, close, in one scene so no sheet of paper slides between: the finger stops over the space bar,
  // trembling, the marker closing on the zone; then it lifts off the key and the picture freezes just short of the zone
  { shots: ["dung", "kết"], draw(ts, i, u) {
    if (i === 0) {
      keyboard(SPACE_TOP - 14, 3 * Math.sin(ts * 40), 0.5 + 0.14 * Math.min(1, ts / (durOf("dung") + 0.6)));
      return;
    }
    const said = durOf("kết"), t = Math.min(u, said);
    const up = sm(0, 1, Math.min(1, t / 1.1));
    keyboard(SPACE_TOP - 14 - 220 * up, u < said ? 2 * Math.sin(u * 40) : 0, 0.64 + 0.08 * Math.min(1, t / said));
    if (u > said) { out.save(); out.globalAlpha = Math.min(0.35, (u - said) * 0.6); out.fillStyle = "#e8e8ea"; out.fillRect(0, 0, 1080, 1920); out.restore(); }
    if (u > said + 0.3) dim(0.25);
    tag("TẬP 22 · QUYẾT ĐỊNH", 160, 1590, -0.03, pop(said + 0.8, u), 58);
  } },
];

start({ plates: PLATES, cuts: CUTS, scenes: SCENES, card: ["Tập 21 · Lv 65", "VÔ ĐỐI", ""] });
