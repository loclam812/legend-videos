// The scenes of Vô Đối, episode 14 (Lv 53), "Ngõ sau". The engine is giay/may.js; the layers are listed in anh.js.
// The alley behind the cafe at night, in grey paper: Tuấn by the wall on the left facing right, Minh on the right
// facing him. One flat game shot: KingDance dancing alone in the lobby under a banner for the coming server cup.
// The first tags are on screen from frame 0: they do not pop in.
const PLATES = ["pl-ngo", "pl-sanh", "pl-quan-net"];
const CUTS = ["pg-tuan-cho", "pg-tuan-chi", "pg-tuan-mat-lanh", "pg-tuan-mat-ngai", "pg-coi-dung", "pg-coi-mat-cang", "pg-coi-may-nghi", "pg-ban-may", "pg-king-a", "pg-king-b", "pg-king-c"];
const BPM = 128; // keep in step with PIECES.dance3.bpm in giay/nhac.js
// which way the generated pieces face, found by looking at them: 1 means the piece faces left as generated
const LEFT = { "tuan-cho": 1, "tuan-chi": 1, "tuan-mat-lanh": 1, "tuan-mat-ngai": 1, "coi-dung": 1, "coi-mat-cang": 1, "coi-may-nghi": 1, "ban-may": 1 };

const wide = (name, height) => (height * L[name].w) / L[name].h;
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
const wall = (ts) => {
  out.save(); out.translate(540, 960); out.scale(1.14, 1.14); out.translate(-540, -960); plate("pl-ngo", ts, 9); out.restore();
  out.save(); out.fillStyle = "#16181c"; out.fillRect(0, 1500, 1080, 420); out.restore();
};
const alley = (ts, tuan = "pg-tuan-cho") => {
  wall(ts);
  face(tuan, tuan === "pg-tuan-chi" ? 370 : 300, 1700, 800, 1);
  face("pg-coi-dung", 800, 1700, 720, -1);
};
const onTuan = (ts, k = 1.4) => push(ts, k, 0.05, 300, 1250, () => alley(ts));
const onMinh = (ts, k = 1.4) => push(ts, k, 0.05, 780, 1250, () => alley(ts));
// one face alone against the dimmed wall
const close = (name, t, x, height, dir) => push(t, 1.02, 0.03, 540, 1200, () => { wall(t); dim(0.35); face(name, x, 1960, height, dir); });
const tuanFace = (t, mood = "lanh") => close(`pg-tuan-mat-${mood}`, t, 470, 1300, 1);
const minhFace = (t) => close("pg-coi-mat-cang", t, 610, 1300, -1);
// the solo of episodes 10 to 12, remembered: one player at his PC
const memory = (name, t) => {
  out.save(); out.filter = "sepia(0.75) contrast(0.9) brightness(0.85)";
  push(t, 1.05, 0.05, 540, 1300, () => {
    out.save(); out.translate(540, 960); out.scale(1.14, 1.14); out.translate(-540, -960); plate("pl-quan-net", t, 9); out.restore();
    out.fillStyle = "#16181c"; out.fillRect(0, 1500, 1080, 420);
    face(name, 540, 1700, 900, -1);
  });
  out.restore();
};
const KING = ["pg-king-b", "pg-king-a", "pg-king-b", "pg-king-c"];

const SCENES = [
  // frame 0: who the two boys are; then Tuấn's face, naming him
  { shots: ["mo"], draw(ts, i, u, line) {
    if (line === 0) {
      push(ts, 1.06, 0.03, 540, 1350, () => alley(ts));
      tag("KẺ BẮT NẠT TÔI", 90, 620, -0.05, 1, 58);
      tag("TÔI", 790, 800, 0.04, 1, 58);
    } else tuanFace(u - firstLine("mo"));
  } },
  { shots: ["dam"], draw(ts, i, u, line) {
    if (line === 0) minhFace(ts);
    else onTuan(u - firstLine("dam"), 1.2);
  } },
  // why he kept his account: Minh asks; the solo comes back, the boy in glasses and then Minh; Tuấn answers
  { shots: ["hoi"], draw(ts, i, u, line) {
    const asked = firstLine("hoi"), t = u - asked;
    if (line === 0) onMinh(ts, 1.7);
    else if (t < 1.4) memory("pg-ban-may", t);
    else if (t < 2.6) memory("pg-coi-may-nghi", t - 1.4);
    else { onTuan(t - 2.6, 1.6); tag("KÈO KHÔNG TÍNH", 380, 480, 0.04, pop(asked + 2.8, u), 62); }
  } },
  { shots: ["day"], draw(ts) {
    tuanFace(ts, "ngai"); // asking is harder for him than threatening
    tag("DẠY TAO NHẢY.", 120, 420, -0.04, pop(0.2, ts), 72);
  } },
  { shots: ["doa"], draw(ts) {
    if (ts < 1.7) push(ts, 1.12, 0.04, 480, 1350, () => alley(ts, "pg-tuan-chi"));
    else minhFace(ts - 1.7);
    tag("CẢ TRƯỜNG SẼ BIẾT", 200, 420, 0.04, pop(1.9, ts), 62);
  } },
  // KingDance alone in the lobby; the banner for the coming cup hangs over him
  { shots: ["giai"], flat: true, draw(ts) {
    plate("pl-sanh", ts, 4);
    const b = beats(window.NOW, BPM) / 2, body = KING[Math.floor(b) % 4];
    P(body, 540, 1320 - 26 * Math.abs(Math.sin(Math.PI * b)), wide(body, 640), { shadow: 0 });
    badge(20, "KingDance", 540, 640, 1.2);
    out.save(); out.fillStyle = "rgba(10,8,30,.8)"; out.strokeStyle = NEON.gold; out.lineWidth = 5;
    out.beginPath(); out.roundRect(120, 200, 840, 230, 26); out.fill(); out.stroke(); out.restore();
    glowText("SẮP DIỄN RA", 540, 280, 46, NEON.cyan, { k: pop(0.3, ts) });
    glowText("GIẢI ĐẤU SERVER", 540, 380, 74, NEON.gold, { k: pop(0.6, ts) });
  } },
  // the alley again: Minh sets the terms
  { shots: ["kết"], draw(ts, i, u, line) {
    const said = durOf("kết"), first = firstLine("kết");
    if (line === 0) onMinh(ts, 1.7);
    else push(Math.min(ts, said) - first, 1.05, 0.04, 540, 1350, () => alley(ts));
    tag("TỐI MAI · 10 GIỜ · MÁY 9", 120, 640, -0.04, pop(0.3, ts), 58);
    if (u > said + 0.3) dim(0.25);
    tag("TẬP 15 · THẦY TRÒ", 180, 1590, -0.03, pop(said + 0.8, u), 60);
  } },
];

start({ plates: PLATES, cuts: CUTS, scenes: SCENES, card: ["Tập 14 · Lv 53", "VÔ ĐỐI", ""] });
