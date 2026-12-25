// The scenes of Vô Đối, episode 15 (Lv 55), "Thầy trò". The engine is giay/may.js; the layers are listed in anh.js.
// Real life is grey paper; the game is flat. Tuấn at PC 9 on the left facing right, Minh standing on the right of the desk
// facing him and the screen. Then KingDance practising alone, the solo's replay going round the server, and HotGirl's
// whispers on Minh's monitor. The first tags are on screen from frame 0: they do not pop in.
const BPM = 128; // keep in step with PIECES.dance.bpm in giay/nhac.js: the HUD follows the music's beat grid
const PLATES = ["pl-quan-net", "pl-san-khau"];
const CUTS = ["pg-tuan-choi", "pg-tuan-nghe", "pg-tuan-mat-cang", "pg-coi-dung", "pg-coi-may", "pg-king", "pg-king-a", "pg-king-b", "pg-king-c", "pg-may-trang", "pc-crt"];
// which way the generated pieces face, found by looking at them: 1 means the piece faces left as generated
const LEFT = { "tuan-choi": 0, "tuan-nghe": 1, "tuan-mat-cang": 1, "coi-dung": 1, "coi-may": 1 };
const MAY = "Mây_Trắng";
const HOT = "HotGirl_9x";
// the black screen inside pc-crt's visible box: [left, top, width, height] as fractions, measured on the image (episode 1)
const SCREEN = [0.108, 0.138, 0.79, 0.642];

const wide = (name, height) => (height * L[name].w) / L[name].h;
function push(t, k0, rate, cx, cy, fn) {
  const k = k0 + rate * t;
  out.save(); out.translate(cx, cy); out.scale(k, k); out.translate(-cx, -cy); fn(); out.restore();
}
// a real-life piece facing `dir` (1 right, -1 left)
const face = (name, x, y, height, dir, opts = {}) => P(name, x, y, wide(name, height), { ...opts, flip: (LEFT[name.slice(3)] === 1) === (dir > 0) ? 1 : 0 });
const KING = ["pg-king-b", "pg-king-a", "pg-king-b", "pg-king-c"];
// KingDance at beat `b`, a new pose on every beat
const king = (b, x, y, height) => { const n = KING[Math.floor(b) % 4]; P(n, x, y - 0.04 * height * Math.abs(Math.sin(Math.PI * b)), wide(n, height), { shadow: 0 }); };
const durOf = (label) => window.CUT.find((c) => c.label === label).lines.reduce((sum, l) => sum + l.dur, 0);
const firstLine = (label) => window.CUT.find((c) => c.label === label).lines[0].dur;
const dim = (a) => { out.save(); out.fillStyle = `rgba(20,22,28,${a})`; out.fillRect(0, 0, 1080, 1920); out.restore(); };
// drawn enlarged: the plate came back on a sheet of paper with a pale border
const cafe = (ts) => {
  out.save(); out.translate(540, 960); out.scale(1.14, 1.14); out.translate(-540, -960); plate("pl-quan-net", ts, 9); out.restore();
  out.save(); out.fillStyle = "#16181c"; out.fillRect(0, 1500, 1080, 420); out.restore();
};
// the lesson: Tuấn at PC 9, Minh standing at the end of the desk looking down at his screen
const lesson = (ts) => {
  cafe(ts);
  face("pg-tuan-choi", 330, 1650, 640, 1);
  face("pg-coi-dung", 790, 1660, 720, -1);
};
// Tuấn's face alone, turned to the screen on the right
const close = (name, t) => push(t, 1.02, 0.03, 540, 1200, () => { cafe(t); dim(0.35); face(name, 470, 1960, 1400, 1); });
function spot(x, color, t, alpha = 0.18) {
  out.save(); out.globalAlpha = alpha; out.fillStyle = color; out.globalCompositeOperation = "lighter";
  const sway = 120 * Math.sin(t * 1.3 + x);
  out.beginPath(); out.moveTo(x - 40, 0); out.lineTo(x + 40, 0); out.lineTo(540 + sway + 260, 1300); out.lineTo(540 + sway - 260, 1300); out.closePath(); out.fill();
  out.restore();
}
// the dance starts on the first bar line after the scene begins, so its taps land on the music
const barAfter = (t) => (Math.ceil(beats(t, BPM) / 4) * 4 * 60) / BPM;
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
// a whisper window from HotGirl on Minh's screen, in her pink: each line popping in at its time
function whisper(sx, sy, sw, sh, ts, lines) {
  out.fillStyle = "rgba(255,236,246,.96)"; out.strokeStyle = NEON.pink; out.lineWidth = 5;
  out.beginPath(); out.roundRect(sx + sw * 0.06, sy + sh * 0.12, sw * 0.88, sh * 0.76, 24); out.fill(); out.stroke();
  out.fillStyle = "#b0306f"; out.font = `800 46px ${UI_FONT}`; out.textAlign = "left"; out.fillText(`♥ ${HOT}`, sx + sw * 0.12, sy + sh * 0.27);
  lines.forEach(([at, text], n) => {
    if (ts < at) return;
    out.save(); out.globalAlpha = Math.min(1, (ts - at) / 0.2);
    out.fillStyle = "#3a2433"; out.font = `600 44px ${UI_FONT}`; out.fillText(text, sx + sw * 0.12, sy + sh * (0.42 + 0.125 * n));
    out.restore();
  });
}

const SCENES = [
  // frame 0: who the two boys are; then Tuấn's face, sure he is right; then Minh, standing over him
  { shots: ["mo"], draw(ts, i, u, line) {
    const [who, tuan] = window.CUT.find((c) => c.label === "mo").lines.map((l) => l.dur);
    if (line === 0) {
      push(ts, 1.05, 0.035, 420, 1350, () => lesson(ts));
      tag("KẺ BẮT NẠT TÔI", 90, 700, -0.05, 1, 58);
      tag("TÔI", 800, 560, 0.04, 1, 58);
    } else if (line === 1) {
      close("pg-tuan-mat-cang", u - who);
    } else {
      push(u - who - tuan, 1.75, 0.04, 830, 1120, () => lesson(ts));
    }
  } },
  // KingDance practising: misses while Tuấn watches his hands; Tuấn closes his eyes and listens; then he hits
  { shots: ["nhip"], flat: true, draw(ts, i, u, line) {
    const said = firstLine("nhip"), listening = u > said + 1.5;
    if (line >= 1 && !listening) { close("pg-tuan-nghe", u - said); return; }
    const now = window.NOW, from = barAfter(now - ts), b = beats(now, BPM) - beats(from, BPM);
    plate("pl-san-khau", ts, 7);
    spot(300, NEON.cyan, ts, 0.22); spot(780, NEON.pink, ts, 0.22);
    // off the beat by a third until he listens
    king(b + 8 + (listening ? 0 : 0.33), 540, 1300, 620);
    badge(20, "KingDance", 540, 640, 1.1);
    glowText("LUYỆN TẬP", 540, 330, 66, NEON.white, { k: pop(0.1, ts) });
    const { since, hits } = hud(now, BPM, from);
    if (!listening) glowText("MISS", 540, 520, 80, "#ff6a6a", { k: pop(0.3, ts) });
    else if (b >= 0 && since < 0.9) {
      const k = pop(0, since, 0.3) * (since > 0.6 ? 1 - (since - 0.6) / 0.3 : 1);
      glowText(hits % 2 ? "PERFECT" : "GREAT", 540, 520, 80, hits % 2 ? NEON.gold : NEON.cyan, { k });
    }
  } },
  // the replay of the Sunday solo going round: Mây_Trắng Lv 9 dancing like Vô Đối, the views climbing
  { shots: ["replay"], flat: true, draw(ts) {
    plate("pl-san-khau", ts, 7);
    spot(300, NEON.pink, ts, 0.25);
    P("pg-may-trang", 330, 1300 - 26 * Math.abs(Math.sin(ts * 7.5)), wide("pg-may-trang", 580), { shadow: 0, rot: 0.06 * Math.sin(ts * 4.1) });
    out.save(); out.globalAlpha = 0.6; king(ts * 2.1, 790, 1300, 540); out.restore();
    badge(9, MAY, 330, 690, 1.0);
    badge(20, "KingDance", 790, 690, 0.9);
    if (Math.floor(ts * 2) % 2 === 0) { out.save(); out.fillStyle = "#ff3b3b"; out.beginPath(); out.arc(90, 140, 18, 0, 7); out.fill(); out.restore(); }
    glowText("REPLAY · SOLO", 130, 158, 56, NEON.white, { align: "left" });
    glowText(`Lượt xem: ${Math.floor(1200 + 900 * ts).toLocaleString("vi-VN")}`, 130, 232, 40, NEON.gold, { align: "left" });
    chat([[0.3, "Sói_Ca", "lv9 mà nhảy thế này??"], [1.3, "Mèo_Mun", "Vô Đối đánh hộ chắc"], [2.3, HOT, "..."]], ts, 40, 290, 1000, 3);
  } },
  // that night, on Minh's screen
  { shots: ["tin"], draw(ts) {
    monitor(ts, (sx, sy, sw, sh) => whisper(sx, sy, sw, sh, ts, [[0.4, "Vô Đối ơi..."], [1.4, "hồi đó em kick anh"], [2.4, "xin lỗi nha :("]]));
    tag("TING!", 120, 420, -0.05, pop(0.4, ts), 60);
  } },
  // one more whisper, held into "Ngày mai..." so its last line can be read, then Minh frozen at his PC
  { shots: ["kết"], draw(ts, i, u) {
    const said = durOf("kết"), cut = firstLine("kết") + 1.3;
    if (u < cut) {
      monitor(ts, (sx, sy, sw, sh) => whisper(sx, sy, sw, sh, ts, [[0, "xin lỗi nha :("], [0.5, "nghe nói anh chơi ở"], [0.5, "quán chú Ba?"], [1.3, "mai em ra đó ^^"]]));
    } else {
      push(0, 1.15 + 0.12 * sm(0, 1, Math.min(1, (u - cut) / 2.5)), 0, 560, 1250, () => {
        cafe(ts);
        face("pg-coi-may", 560, 1660, 700, -1);
      });
      tag("QUÁN CHÚ BA", 90, 600, -0.04, pop(cut + 0.2, u), 64);
    }
    if (u > said + 0.3) dim(0.25);
    tag("TẬP 16 · HOTGIRL", 180, 1590, -0.03, pop(said + 0.8, u), 60);
  } },
];

start({ plates: PLATES, cuts: CUTS, scenes: SCENES, card: ["Tập 15 · Lv 55", "VÔ ĐỐI", ""] });
