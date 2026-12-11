// The scenes of Vô Đối, episode 6 (Lv 35), "Solo". The engine is giay/may.js; the layers are listed in anh.js.
// Game scenes are flat (no paper grain) and draw the chat, the HUD and the badge by code; real life is grey paper.
// Minh accepts KingDance's challenge from the PC next to Tuấn's, wins, types "gg" out of habit, and Tuấn hears the keys.
const BPM = 128; // keep in step with PIECES.dance.bpm in giay/nhac.js: the HUD follows the music's beat grid
const NICK = "x_VôĐối_x";
const PLATES = ["pl-san-khau", "pl-quan-net"];
const CUTS = ["pg-dau-vui", "pg-dau-ngau", "pg-than-dung", "pg-than-a", "pg-than-b", "pg-than-c", "pg-king", "pc-crt",
  "pg-tuan-gian", "pg-tuan-canh", "pg-tuan-may", "pg-coi-may"];
// which way the generated pieces face, found by looking at them: 1 means the piece faces left as generated
const LEFT = { "tuan-gian": 0, "tuan-canh": 1, "tuan-may": 0, "coi-may": 1 };
// where each body's neck is, for pasting the shared head (measured in episode 1)
const HEAD = { "pg-than-dung": [0.501, 0.435, 1.034], "pg-than-a": [0.472, 0.444, 0.935], "pg-than-b": [0.498, 0.446, 0.675], "pg-than-c": [0.47, 0.449, 0.983] };
const POSES = ["pg-than-a", "pg-than-b", "pg-than-c", "pg-than-b"];
// the black screen inside pc-crt's visible box: [left, top, width, height] as fractions, measured on the image (episode 1)
const SCREEN = [0.108, 0.138, 0.79, 0.642];

// pieces are sized by height: the poses are of different widths, and sized by width the arms-out pose came out small
const wide = (name, height) => (height * L[name].w) / L[name].h;
const me = (body, mood, x, y, height, opts) => avatar(body, `pg-dau-${mood}`, x, y, wide(body, height), HEAD[body], opts);
const bob = (t, speed = 3, h = 8) => h * Math.sin(t * speed);
function spot(x, color, t, alpha = 0.18) {
  out.save(); out.globalAlpha = alpha; out.fillStyle = color; out.globalCompositeOperation = "lighter";
  const sway = 120 * Math.sin(t * 1.3 + x);
  out.beginPath(); out.moveTo(x - 40, 0); out.lineTo(x + 40, 0); out.lineTo(540 + sway + 260, 1300); out.lineTo(540 + sway - 260, 1300); out.closePath(); out.fill();
  out.restore();
}
// the dance starts on the first bar line after the scene begins, so its taps land on the music
const barAfter = (t) => (Math.ceil(beats(t, BPM) / 4) * 4 * 60) / BPM;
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
// two PCs in a row along the wall, both boys facing left: Tuấn's back is right beside Minh's screen
const TUAN_PC = [290, 1640, 560], MINH_PC = [800, 1640, 580];
const twoPCs = (tuan, ty = 0) => {
  face(tuan, TUAN_PC[0], TUAN_PC[1] + ty, TUAN_PC[2], -1);
  face("pg-coi-may", MINH_PC[0], MINH_PC[1], MINH_PC[2], -1);
};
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

// KingDance's challenge on Minh's screen, the arrow hovering between the two buttons
function invite(sx, sy, sw, sh, hover, pressed = 0) {
  out.fillStyle = "rgba(18,10,42,.95)"; out.strokeStyle = NEON.gold; out.lineWidth = 5;
  out.beginPath(); out.roundRect(sx + sw * 0.08, sy + sh * 0.2, sw * 0.84, sh * 0.6, 24); out.fill(); out.stroke();
  glowText("KingDance", sx + sw / 2, sy + sh * 0.36, 54, NEON.gold);
  glowText("mời bạn SOLO", sx + sw / 2, sy + sh * 0.5, 46, NEON.white);
  const yes = [sx + sw * 0.32, sy + sh * 0.67], no = [sx + sw * 0.68, sy + sh * 0.67];
  glowText("ĐỒNG Ý", yes[0], yes[1], 40, pressed ? NEON.gold : NEON.cyan, { k: 1 + 0.15 * pressed });
  glowText("TỪ CHỐI", no[0], no[1], 40, NEON.cyan);
  // the mouse arrow, drawn by code
  const [ax, ay] = [no[0] + (yes[0] - no[0]) * hover, no[1] + 20];
  out.save(); out.translate(ax, ay); out.fillStyle = "#fff"; out.strokeStyle = "#111"; out.lineWidth = 3;
  out.beginPath(); out.moveTo(0, 0); out.lineTo(0, 46); out.lineTo(12, 35); out.lineTo(22, 56); out.lineTo(30, 52); out.lineTo(20, 32); out.lineTo(36, 32); out.closePath(); out.fill(); out.stroke();
  out.restore();
}

const SCENES = [
  // the challenge: refuse and Vô Đối looks afraid, accept and Tuấn sits a hand away
  { shots: ["mo"], draw(ts, i, u, line, v) {
    const hover = line === 0 ? 0 : sm(0, 1, Math.min(1, v / 1.2));
    monitor(ts, (sx, sy, sw, sh) => invite(sx, sy, sw, sh, hover));
  } },
  // he clicks ĐỒNG Ý
  { shots: ["bam"], draw(ts) {
    const pressed = ts > 0.7 ? 1 : 0;
    monitor(ts, (sx, sy, sw, sh) => {
      if (ts < 1.4) invite(sx, sy, sw, sh, 1, pressed);
      else glowText("SOLO!", sx + sw / 2, sy + sh / 2, 120, NEON.pink, { k: pop(1.4, ts) });
    });
  } },
  // Tuấn, at the next PC, cracks his knuckles at the screen; Minh frozen beside him
  { shots: ["tuan"], draw(ts) {
    push(0, 1.04 + 0.02 * ts, 0, 520, 1300, () => {
      cafe(ts);
      twoPCs("pg-tuan-may", bob(ts, 24, 4));
    });
    tag("1 VS 1", 110, 520, -0.05, pop(0.4, ts), 60);
  } },
  // the solo: Vô Đối hits Perfect after Perfect, KingDance slips; the score bars pull apart
  { shots: ["nhay"], flat: true, draw(ts) {
    const now = window.NOW, from = barAfter(now - ts), b = beats(now, BPM) - beats(from, BPM);
    plate("pl-san-khau", ts, 7);
    spot(250, NEON.cyan, ts, 0.25); spot(830, NEON.pink, ts, 0.25);
    const pose = b < 0 ? "pg-than-dung" : POSES[Math.floor(b) % 4];
    me(pose, "ngau", 320, 1300 - (b < 0 ? 0 : 26 * Math.abs(Math.sin(Math.PI * b))), 560);
    P("pg-king", 790, 1300 - (b < 0 ? 0 : 18 * Math.abs(Math.sin(Math.PI * (b + 0.3)))), wide("pg-king", 600), { shadow: 0, rot: b < 0 ? 0 : 0.05 * Math.sin(ts * 2.7) });
    badge(35, NICK, 320, 640, 1.0);
    badge(20, "KingDance", 790, 640, 1.0);
    const { since, hits } = hud(now, BPM, from);
    if (b >= 0 && since < 0.9) {
      const k = pop(0, since, 0.3) * (since > 0.6 ? 1 - (since - 0.6) / 0.3 : 1);
      glowText("PERFECT", 320, 520, 72, NEON.gold, { k });
      glowText(hits % 3 === 2 ? "MISS" : "GREAT", 790, 520, 60, hits % 3 === 2 ? "#ff6a6a" : NEON.cyan, { k });
    }
    // the score bars at the top, Vô Đối pulling ahead
    const p = Math.min(1, ts / (window.STARTS.find((s) => s[0] === "nhay")[2] - 0.5));
    [[NICK, 0.5 + 0.45 * p, NEON.gold, 100], ["KingDance", 0.5 + 0.3 * p, NEON.cyan, 160]].forEach(([who, f, c, y]) => {
      out.save(); out.fillStyle = "rgba(10,8,30,.75)"; out.fillRect(60, y, 960, 44); out.fillStyle = c; out.fillRect(60, y, 960 * f, 44); out.restore();
      glowText(who, 80, y + 32, 30, NEON.white, { align: "left" });
    });
    chat([[2.0, "Sói_Ca", "solo kìa ae"], [4.5, "Mèo_Mun", "Vô Đối lại thắng à =))"], [7.0, "HotGirl_9x", "King gà thế"]], ts, 40, 230, 1000, 3);
  } },
  // Vô Đối wins again
  { shots: ["thang"], flat: true, draw(ts) {
    plate("pl-san-khau", ts, 7);
    confetti(ts);
    me("pg-than-a", "vui", 320, 1300 - 20 * Math.abs(Math.sin(ts * 5)), 600);
    out.save(); out.globalAlpha = 0.55; P("pg-king", 790, 1300, wide("pg-king", 560), { shadow: 0 }); out.restore();
    glowText("WIN", 320, 560, 130, NEON.gold, { k: pop(0.2, ts) });
    glowText("LOSE", 790, 560, 90, "#9aa0b5", { k: pop(0.5, ts) });
  } },
  // Tuấn on his feet, slamming the desk; Minh frozen at the next PC
  { shots: ["gian"], draw(ts) {
    push(0, 1.04 + 0.02 * ts, 0, 520, 1300, () => {
      cafe(ts);
      face("pg-tuan-gian", 300, 1660 + bob(ts, 30, 4), 700, 1);
      face("pg-coi-may", MINH_PC[0], MINH_PC[1], MINH_PC[2], -1);
    });
  } },
  // out of habit, he types gg in the room chat
  { shots: ["gg"], draw(ts) {
    monitor(ts, (sx, sy, sw, sh) => {
      glowText("PHÒNG CHAT", sx + 30, sy + 60, 44, NEON.gold, { align: "left" });
      glowText("KingDance: ???", sx + 30, sy + 140, 40, NEON.white, { align: "left" });
      const typed = "gg".slice(0, Math.max(0, Math.min(2, Math.floor((ts - 1.0) / 0.35) + 1)));
      const sent = ts > 2.0;
      if (sent) glowText(`${NICK}: gg`, sx + 30, sy + 210, 40, NEON.cyan, { align: "left", k: pop(2.0, ts) });
      out.fillStyle = "rgba(255,255,255,.12)"; out.fillRect(sx + 20, sy + sh - 80, sw - 40, 56);
      glowText((sent ? "" : typed) + (Math.floor(ts * 2) % 2 ? "|" : ""), sx + 36, sy + sh - 40, 40, NEON.white, { align: "left" });
    });
  } },
  // Tuấn, on his stool, hears two keystrokes from the next seat and turns; frozen there
  { shots: ["kết"], draw(ts, i, u) {
    const said = durOf("kết"), t = Math.min(u, said + 0.3);
    push(0, 1 + 0.2 * sm(0, 1, Math.min(1, t / 2.6)), 0, 520, 1250, () => {
      cafe(ts);
      face("pg-tuan-canh", 300, 1660, 640, 1);
      face("pg-coi-may", MINH_PC[0], MINH_PC[1], MINH_PC[2], -1);
    });
    tag("TÁCH.", 560, 1000, -0.08, pop(said * 0.55, u), 56);
    tag("TÁCH.", 640, 1100, 0.06, pop(said * 0.72, u), 56);
    if (u > said + 0.3) { out.save(); out.fillStyle = "rgba(20,22,28,.25)"; out.fillRect(0, 0, 1080, 1920); out.restore(); }
    tag("TẬP 7 · MÂY TRẮNG", 200, 1590, -0.03, pop(said + 0.8, u), 60);
  } },
];

start({ plates: PLATES, cuts: CUTS, scenes: SCENES, card: ["Tập 6 · Lv 35", "VÔ ĐỐI", ""] });
