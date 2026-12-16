// The scenes of Vô Đối, episode 12 (Lv 50), "Hiệp cuối". The engine is giay/may.js; the layers are listed in anh.js.
// Real life is grey paper; the game is flat. Minh at his PC on the right facing left, Tuấn on a stool at his elbow on the
// left, turned to watch his hands. Minh wins the last round on Mây_Trắng, types "gg", and Tuấn reads it.
// The first tag is on screen from frame 0: it does not pop in.
const BPM = 128; // keep in step with PIECES.dance.bpm in giay/nhac.js: the HUD follows the music's beat grid
const PLATES = ["pl-san-khau", "pl-quan-net"];
const CUTS = ["pg-may-trang", "pg-king", "pg-coi-may", "pg-tuan-canh", "pc-crt"];
// which way the generated pieces face, found by looking at them: 1 means the piece faces left as generated
const LEFT = { "coi-may": 1, "tuan-canh": 1 };
const MAY = "Mây_Trắng";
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
// drawn enlarged: the plate came back on a sheet of paper with a pale border
const cafe = (ts) => {
  out.save(); out.translate(540, 960); out.scale(1.14, 1.14); out.translate(-540, -960); plate("pl-quan-net", ts, 9); out.restore();
  out.save(); out.fillStyle = "#16181c"; out.fillRect(0, 1500, 1080, 420); out.restore();
};
const room = (ts) => {
  cafe(ts);
  face("pg-tuan-canh", 320, 1660, 640, 1);
  face("pg-coi-may", 800, 1660, 540, -1);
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

const SCENES = [
  // frame 0: Tuấn on a stool at Minh's elbow, arms crossed, eyes on his hands
  { shots: ["mo"], draw(ts) {
    push(0, 1.08 + 0.02 * ts, 0, 560, 1350, () => room(ts));
    tag("TAO NHÌN TAY MÀY", 90, 600, -0.05, 1, 64);
  } },
  // the choice, close on Minh
  { shots: ["chon"], draw(ts, i, u, line) {
    push(0, 1.3 + 0.04 * ts, 0, 780, 1400, () => room(ts));
    tag("NHẢY THẬT: LỘ", 90, 600, -0.05, pop(0.3, ts), 60);
    if (line >= 1) tag("NHẢY GÀ: MẤT NICK", 90, 760, 0.04, pop(firstLine("chon") + 0.2, u), 60);
  } },
  // round three: Minh forgets the stool beside him, PERFECT after PERFECT
  { shots: ["nhay"], flat: true, draw(ts) {
    const now = window.NOW, from = barAfter(now - ts), b = beats(now, BPM) - beats(from, BPM);
    plate("pl-san-khau", ts, 7);
    spot(250, NEON.pink, ts, 0.25); spot(830, NEON.cyan, ts, 0.25);
    P("pg-may-trang", 300, 1300 - (b < 0 ? 0 : 30 * Math.abs(Math.sin(Math.PI * b))), wide("pg-may-trang", 600), { shadow: 0, rot: b < 0 ? 0 : 0.07 * Math.sin(ts * 4.1) });
    P("pg-king", 790, 1300 - (b < 0 ? 0 : 18 * Math.abs(Math.sin(Math.PI * (b + 0.3)))), wide("pg-king", 600), { shadow: 0, rot: b < 0 ? 0 : 0.05 * Math.sin(ts * 2.7) });
    badge(9, MAY, 300, 640, 1.0);
    badge(20, "KingDance", 790, 640, 1.0);
    const { since, hits } = hud(now, BPM, from);
    if (b >= 0 && since < 0.9) {
      const k = pop(0, since, 0.3) * (since > 0.6 ? 1 - (since - 0.6) / 0.3 : 1);
      glowText("PERFECT", 300, 520, 72, NEON.gold, { k });
      glowText(hits % 3 === 2 ? "MISS" : "GREAT", 790, 520, 60, hits % 3 === 2 ? "#ff6a6a" : NEON.cyan, { k });
    }
    const p = Math.min(1, ts / (window.STARTS.find((s) => s[0] === "nhay")[2] - 0.5));
    scores(0.3 + 0.65 * p, 0.3 + 0.4 * p);
    chat([[1.5, "Sói_Ca", "lại PERFECT??"], [3.5, "Mèo_Mun", "sao giống Vô Đối thế"], [5.5, "HotGirl_9x", "King run tay kìa =))"]], ts, 40, 230, 1000, 2);
    glowText("HIỆP 3", 540, 458, 56, NEON.white, { k: pop(0.1, ts) });
  } },
  { shots: ["thang"], flat: true, draw(ts) {
    plate("pl-san-khau", ts, 7);
    confetti(ts);
    P("pg-may-trang", 300, 1300 - 16 * Math.abs(Math.sin(ts * 5)), wide("pg-may-trang", 600), { shadow: 0 });
    out.save(); out.globalAlpha = 0.6; P("pg-king", 790, 1300, wide("pg-king", 560), { shadow: 0 }); out.restore();
    scores(0.95, 0.7);
    glowText("HIỆP 3", 540, 330, 70, NEON.white, { k: pop(0.1, ts) });
    glowText("2 - 1", 540, 480, 120, NEON.pink, { k: pop(1.0, ts) });
    glowText("WIN", 300, 660, 110, NEON.gold, { k: pop(0.4, ts) });
    glowText("LOSE", 790, 660, 90, "#9aa0b5", { k: pop(0.6, ts) });
  } },
  // out of habit, he types gg in the room chat, the one Tuấn reads on his own screen
  { shots: ["gg"], draw(ts) {
    monitor(ts, (sx, sy, sw, sh) => {
      glowText("PHÒNG CHAT", sx + 30, sy + 60, 44, NEON.gold, { align: "left" });
      glowText("KingDance: ...", sx + 30, sy + 140, 40, NEON.white, { align: "left" });
      const typed = "gg".slice(0, Math.max(0, Math.min(2, Math.floor((ts - 1.0) / 0.35) + 1)));
      const sent = ts > 2.0;
      if (sent) glowText(`${MAY}: gg`, sx + 30, sy + 210, 40, NEON.cyan, { align: "left", k: pop(2.0, ts) });
      out.fillStyle = "rgba(255,255,255,.12)"; out.fillRect(sx + 20, sy + sh - 80, sw - 40, 56);
      glowText((sent ? "" : typed) + (Math.floor(ts * 2) % 2 ? "|" : ""), sx + 36, sy + sh - 40, 40, NEON.white, { align: "left" });
    });
  } },
  // close on Tuấn: he has read it
  { shots: ["nhin"], draw(ts) {
    push(0, 1.35 + 0.05 * ts, 0, 330, 1250, () => room(ts));
    tag("gg...", 600, 620, 0.05, pop(0.3, ts), 80);
  } },
  // the two of them, Tuấn turned on his stool; frozen there
  { shots: ["kết"], draw(ts, i, u) {
    const said = durOf("kết"), t = Math.min(u, said + 0.3);
    push(0, 1 + 0.18 * sm(0, 1, Math.min(1, t / 2.6)), 0, 540, 1250, () => room(ts));
    if (u > firstLine("kết")) tag("LẦN NÀY NÓ THẤY", 330, 780, -0.04, pop(firstLine("kết") + 0.2, u), 62);
    if (u > said + 0.3) dim(0.25);
    tag("TẬP 13 · GG", 200, 1590, -0.03, pop(said + 0.8, u), 60);
  } },
];

start({ plates: PLATES, cuts: CUTS, scenes: SCENES, card: ["Tập 12 · Lv 50", "VÔ ĐỐI", ""] });
