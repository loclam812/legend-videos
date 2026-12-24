// The scenes of Vô Đối, episode 22 (Lv 66), "Quyết định". The engine is giay/may.js; the layers are listed in anh.js.
// Real life is grey paper; the game is flat. It opens on the frozen keyboard close of episode 21 (hand and keys drawn by
// code: the model does not draw hands), then the win on the stage, the two PCs as Tuấn gets up and goes, and the prize
// form on Minh's monitor with Tuấn's name and phone number. The first tag is on screen from frame 0.
const BPM = 128; // keep in step with PIECES.dance2.bpm in giay/nhac.js: the HUD follows the music's beat grid
const NICK = "x_VôĐối_x";
const HOT = "HotGirl_9x";
const PLATES = ["pl-quan-net", "pl-san-khau"];
const CUTS = ["pg-dau-vui", "pg-dau-ngau", "pg-than-dung", "pg-than-a", "pg-than-b", "pg-than-c", "pg-king",
  "pg-tuan-canh", "pg-tuan-cho", "pg-coi-may-nghi", "pc-crt"];
// which way the generated pieces face, found by looking at them: 1 means the piece faces left as generated
const LEFT = { "tuan-canh": 1, "tuan-cho": 1, "coi-may-nghi": 1 };
// where each body's neck is, for pasting the shared head (measured in episode 1)
const HEAD = { "pg-than-dung": [0.501, 0.435, 1.034], "pg-than-a": [0.472, 0.444, 0.935], "pg-than-b": [0.498, 0.446, 0.675], "pg-than-c": [0.47, 0.449, 0.983] };
const POSES = ["pg-than-a", "pg-than-b", "pg-than-a", "pg-than-b"];
// the black screen inside pc-crt's visible box: [left, top, width, height] as fractions, measured on the image (episode 1)
const SCREEN = [0.108, 0.138, 0.79, 0.642];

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
  badge(66, NICK, 300, 640, 1.0);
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
// Minh's keyboard, close, seen as he sees it: his right hand rests on the keys from the bottom of the frame, the thumb on
// the space bar (lift 0) or raised off it (lift 1), trembling by `shiver`; the last arrow is on the screen beyond the
// keyboard (marker at `p`). Redrawn on 2026-12-24: the user saw that the hand came in from the screen's side, then that
// the space bar is pressed with the thumb, not the index finger.
const SPACE_TOP = 1160;
function keyboard(lift, shiver, p, pressed = false) {
  out.save();
  out.fillStyle = "#1b1d22"; out.fillRect(0, 0, 1080, 1920);
  lastArrow(p, 520);
  out.fillStyle = "#d9d2bf"; out.strokeStyle = "#2a2c31"; out.lineWidth = 6;
  out.beginPath(); out.roundRect(30, 760, 1020, 580, 30); out.fill(); out.stroke();
  for (let r = 0; r < 3; r++) for (let c = 0; c < 9; c++) {
    out.fillStyle = "#ece6d4"; out.beginPath(); out.roundRect(48 + c * 108 + (r % 2) * 26, 800 + r * 118, 92, 96, 12); out.fill(); out.stroke();
  }
  const sink = pressed ? 8 : 0;
  out.fillStyle = pressed ? "#cfc7b2" : "#ece6d4"; out.beginPath(); out.roundRect(230, SPACE_TOP + sink, 620, 110, 16); out.fill(); out.stroke();
  out.fillStyle = "#6b6f78"; out.font = `800 34px ${UI_FONT}`; out.textAlign = "center"; out.fillText("SPACE", 350, SPACE_TOP + sink + 68);
  // a finger lying along its own axis: tip at the top, open at the base, where it runs into the back of the hand
  const finger = (x, y, deg, length, w, nail = true) => {
    out.save(); out.translate(x, y); out.rotate((deg * Math.PI) / 180);
    out.beginPath(); out.moveTo(-w / 2 - 4, 0); out.lineTo(-w / 2, -length + w / 2); out.arc(0, -length + w / 2, w / 2, Math.PI, 0); out.lineTo(w / 2 + 4, 0); out.fill(); out.stroke();
    if (nail) {
      out.save(); out.fillStyle = "#f3e2d6"; out.lineWidth = 4; out.beginPath(); out.roundRect(-w * 0.29, -length + 13, w * 0.58, w * 0.72, w * 0.26); out.fill(); out.stroke(); out.restore();
      out.save(); out.lineWidth = 4; out.beginPath(); out.moveTo(-w * 0.25, -length * 0.52); out.quadraticCurveTo(0, -length * 0.52 + 10, w * 0.25, -length * 0.52); out.stroke(); out.restore();
    }
    out.restore();
  };
  const thumb = [-40 - 17 * lift, 350 + 22 * lift, 104 + 6 * lift];
  out.translate(shiver, 0);
  // shadows first; the thumb's falls away from it as it leaves the key
  out.save(); out.globalAlpha = 0.25; out.fillStyle = "#000"; out.strokeStyle = "rgba(0,0,0,0)";
  finger(738 + 26 * lift, 1512 + 44 * lift, ...thumb, false);
  [[672, 1420, -7, 400], [756, 1395, -1, 440], [840, 1405, 5, 415], [916, 1440, 12, 350]].forEach(([x, y, deg, length]) => finger(x + 14, y + 14, deg, length, 84, false));
  out.restore();
  out.fillStyle = "#e4cbb9";
  out.beginPath(); out.moveTo(650, 2000); out.bezierCurveTo(668, 1800, 612, 1640, 628, 1420); out.bezierCurveTo(660, 1360, 900, 1350, 962, 1430); out.bezierCurveTo(1000, 1620, 948, 1800, 966, 2000); out.closePath(); out.fill(); out.stroke();
  [[672, 1420, -7, 400], [756, 1395, -1, 440], [840, 1405, 5, 415], [916, 1440, 12, 350]].forEach(([x, y, deg, length]) => finger(x, y, deg, length, 84));
  finger(738, 1512, ...thumb);
  // the skin over the fingers' and the thumb's bases, so no line shows where they meet the hand
  out.beginPath(); out.moveTo(650, 1560); out.bezierCurveTo(668, 1440, 920, 1430, 945, 1500); out.lineTo(945, 1700); out.lineTo(660, 1700); out.closePath(); out.fill();
  out.restore();
}
// the net cafe monitor, close, with fn drawing the screen's contents into the clipped box (sx, sy, sw, sh)
function monitor(ts, fn) {
  const k = 1 + 0.02 * ts;
  out.save(); out.translate(540, 900); out.scale(k, k); out.translate(-540, -900);
  cafe(ts);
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
const NAME = "Nguyễn Văn Tuấn", PHONE = "09•• ••• •••";
// the prize form on Minh's screen: the name, then the phone number, typed letter by letter from `t0`; `sent` lights the button
function form(sx, sy, sw, sh, ts, t0, sent) {
  const n = Math.max(0, Math.floor((ts - t0) / 0.08)), name = NAME.slice(0, n), phone = PHONE.slice(0, Math.max(0, n - NAME.length - 4));
  const caret = !sent && Math.floor(ts * 2) % 2 ? "|" : "";
  glowText("NHẬN GIẢI · VÔ ĐỊCH", sx + sw / 2, sy + 70, 46, NEON.gold);
  glowText(`Nick: ${NICK}`, sx + 40, sy + 150, 38, NEON.white, { align: "left" });
  glowText(`Tên thật: ${name}${phone ? "" : caret}`, sx + 40, sy + 220, 38, NEON.white, { align: "left" });
  glowText(`Điện thoại: ${phone}${phone ? caret : ""}`, sx + 40, sy + 290, 38, NEON.white, { align: "left" });
  out.fillStyle = sent ? "rgba(255,210,80,.65)" : "rgba(255,210,80,.25)"; out.fillRect(sx + sw / 2 - 150, sy + sh - 100, 300, 66);
  glowText(sent ? "Đã gửi ✓" : "Xác nhận", sx + sw / 2, sy + sh - 54, 36, sent ? NEON.white : NEON.gold);
}
const ZONE = 0.75;

const SCENES = [
  // frame 0: the frozen keyboard of episode 21 and Tuấn's words; then the finger comes down on the zone: PERFECT
  { shots: ["mo"], draw(ts, i, u) {
    const first = firstLine("mo"), at = first + 0.35;
    const down = sm(0, 1, Math.min(1, Math.max(0, (u - at) / 0.15)));
    keyboard(1 - down, 0, Math.min(ZONE, 0.72 + 0.03 * Math.min(1, Math.max(0, u - first) / 0.35)), down === 1);
    if (u < first) tag("KHÔNG ĐƯỢC NHƯỜNG", 90, 210, -0.04, 1, 58);
    if (u > at) glowText("PERFECT", 540, 230, 120, NEON.gold, { k: pop(at, u) });
  } },
  // Vô Đối wins 3-2
  { shots: ["thang"], flat: true, draw(ts) {
    plate("pl-san-khau", ts, 7);
    confetti(ts);
    me(POSES[Math.floor(ts * 2.1) % 4], "vui", 300, 1300 - 18 * Math.abs(Math.sin(ts * 6.7)), 580);
    out.save(); out.globalAlpha = 0.6; P("pg-king", 790, 1300, wide("pg-king", 560), { shadow: 0 }); out.restore();
    badge(66, NICK, 300, 640, 1.0);
    badge(20, "KingDance", 790, 640, 0.9);
    glowText("3 - 2", 540, 300, 120, NEON.cyan, { k: pop(0.2, ts) });
    glowText("VÔ ĐỊCH", 300, 470, 80, NEON.gold, { k: pop(0.6, ts) });
    chat([[0.8, "Sói_Ca", "VÔ ĐỊCH!!!"], [1.6, "Mèo_Mun", "mũi cuối PERFECT luôn"], [2.4, HOT, "em biết mà ^^"]], ts, 40, 1460, 1000, 3);
  } },
  // Tuấn turned round on his stool, still: he has lost the money
  { shots: ["buon"], draw(ts) {
    push(0, 1.35 + 0.05 * ts, 0, 330, 1300, () => { cafe(ts); face("pg-tuan-canh", 320, 1660, 640, 1); face("pg-coi-may-nghi", 800, 1640, 580, -1); dim(0.15); });
    tag("THUA", 90, 640, -0.05, pop(0.4, ts), 76);
  } },
  // Tuấn gets up, turned away, and goes; then only Minh at his PC
  { shots: ["di"], draw(ts) {
    const leave = sm(0, 1, Math.min(1, Math.max(0, (ts - 1.3) / 1.0)));
    push(0, 1.08 + 0.02 * ts, 0, 540, 1350, () => {
      cafe(ts);
      if (leave < 1) face("pg-tuan-cho", 330 - 700 * leave, 1700 - 26 * Math.abs(Math.sin(leave * Math.PI * 4)), 800, -1, { rot: -0.06 * Math.min(1, leave * 5) });
      face("pg-coi-may-nghi", 800, 1640, 580, -1);
    });
  } },
  // the prize form: Tuấn's name, then his phone number
  { shots: ["ten"], draw(ts) {
    monitor(ts, (sx, sy, sw, sh) => form(sx, sy, sw, sh, ts, 1.6, false));
  } },
  // confirmed; Minh alone in the empty cafe
  { shots: ["kết"], draw(ts, i, u) {
    const said = durOf("kết"), first = firstLine("kết");
    if (u < first + 0.6) monitor(ts, (sx, sy, sw, sh) => form(sx, sy, sw, sh, 99, 0, u > first * 0.6));
    else push(0, 1.05 + 0.1 * sm(0, 1, Math.min(1, (u - first) / 3)), 0, 700, 1350, () => { cafe(ts); dim(0.3); face("pg-coi-may-nghi", 800, 1640, 580, -1); });
    if (u > said + 0.3) dim(0.25);
    tag("TẬP 23 · CUỘC GỌI", 200, 1590, -0.03, pop(said + 0.8, u), 60);
  } },
];

start({ plates: PLATES, cuts: CUTS, scenes: SCENES, card: ["Tập 22 · Lv 66", "VÔ ĐỐI", ""] });
