// The scenes of Vô Đối, episode 18 (Lv 60), "Nhà Tuấn". The engine is giay/may.js; the layers are listed in anh.js.
// Real life in grey paper: the one room of Tuấn's house, its front door on the left where Minh stands, Tuấn inside facing
// him, the table in the middle with the hospital bills drawn by code; a sepia flashback to the phone call of episode 13 and
// the alley of episode 14; the lesson at PC 9. The game's stage, in colour, breaks the grey at the start and at the end.
const BPM = 128; // keep in step with PIECES.dance.bpm in giay/nhac.js
const PLATES = ["pl-nha-tuan", "pl-ngo", "pl-quan-net", "pl-san-khau"];
const CUTS = ["pg-tuan-cho", "pg-tuan-dien", "pg-tuan-choi", "pg-tuan-mat-lanh", "pg-tuan-mat-ngai", "pg-king", "pg-king-a", "pg-king-b", "pg-king-c", "pg-dau-vui", "pg-than-a", "pg-than-b", "pg-coi-dung", "pg-coi-mat-cang", "pc-cap"];
// which way the generated pieces face, found by looking at them: 1 means the piece faces left as generated
const LEFT = { "tuan-cho": 1, "tuan-dien": 0, "coi-dung": 1, "tuan-choi": 0, "tuan-mat-lanh": 1, "tuan-mat-ngai": 1, "coi-mat-cang": 1 };

// where each body's neck is, for pasting the shared head (measured in episode 1)
const HEAD = { "pg-than-a": [0.472, 0.444, 0.935], "pg-than-b": [0.498, 0.446, 0.675] };
const KING = ["pg-king-b", "pg-king-a", "pg-king-b", "pg-king-c"];
const wide = (name, height) => (height * L[name].w) / L[name].h;
function push(t, k0, rate, cx, cy, fn) {
  const k = k0 + rate * t;
  out.save(); out.translate(cx, cy); out.scale(k, k); out.translate(-cx, -cy); fn(); out.restore();
}
// a real-life piece facing `dir` (1 right, -1 left)
const face = (name, x, y, height, dir, opts = {}) => P(name, x, y, wide(name, height), { ...opts, flip: (LEFT[name.slice(3)] === 1) === (dir > 0) ? 1 : 0 });
// the dancers at beat `b`: a new pose on every beat
const king = (b, x, y, height) => { const n = KING[Math.floor(b) % 4]; P(n, x, y - 0.04 * height * Math.abs(Math.sin(Math.PI * b)), wide(n, height), { shadow: 0 }); };
const me = (b, x, y, height) => { const n = Math.floor(b) % 2 ? "pg-than-a" : "pg-than-b"; avatar(n, "pg-dau-vui", x, y - 0.04 * height * Math.abs(Math.sin(Math.PI * b)), wide(n, height), HEAD[n], {}); };
const durOf = (label) => window.CUT.find((c) => c.label === label).lines.reduce((sum, l) => sum + l.dur, 0);
const firstLine = (label) => window.CUT.find((c) => c.label === label).lines[0].dur;
const lineAt = (label, n) => window.CUT.find((c) => c.label === label).lines[n].dur;
const shake = (t, len = 0.8, amp = 14) => (t < len ? amp * (1 - t / len) * Math.sin(t * 55) : 0);
const dim = (a) => { out.save(); out.fillStyle = `rgba(20,22,28,${a})`; out.fillRect(0, 0, 1080, 1920); out.restore(); };
// drawn enlarged: the plates came back on a sheet of paper with a pale border
const enlarged = (name, ts) => {
  out.save(); out.translate(540, 960); out.scale(1.14, 1.14); out.translate(-540, -960); plate(name, ts, 9); out.restore();
  out.save(); out.fillStyle = "#16181c"; out.fillRect(0, 1500, 1080, 420); out.restore();
};
// Tuấn's room: Minh in the doorway on the left, Tuấn inside facing him; `tuan` picks his piece, null for the empty room
const room = (ts, tuan = "pg-tuan-cho", minh = true) => {
  enlarged("pl-nha-tuan", ts);
  bills();
  if (minh) { face("pg-coi-dung", 230, 1690, 720, 1); P("pc-cap", 380, 1700, 210); }
  if (tuan) face(tuan, 760, 1700, 800, -1);
};
// one face alone in front of the plate `at`: Tuấn on the right facing Minh, Minh on the left facing him
const close = (name, t, at = "pl-nha-tuan") => push(t, 1.02, 0.03, 540, 1200, () => {
  enlarged(at, t); dim(0.35);
  if (name === "pg-coi-mat-cang") face(name, 470, 1960, 1300, 1); else face(name, 610, 1960, 1400, -1);
});
// one hospital bill lying on the table: a heading, lines, and a stamp saying it is still owed
function bill(x, y, rot) {
  out.save(); out.translate(x, y); out.rotate(rot);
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
// the stack on the table, where the enlarged plate puts its top
const bills = () => { bill(610, 1168, -0.12); bill(700, 1176, 0.1); bill(650, 1186, -0.03); };
const onTable = (ts, k0 = 2.1) => push(0, k0 + 0.08 * ts, 0, 655, 1200, () => room(ts, null, false));
// the flashback look: drawn through a sepia filter, darker at the edges
function sepia(fn) {
  out.save(); out.filter = "sepia(0.75) contrast(0.9) brightness(0.85)"; fn(); out.restore();
  const g = out.createRadialGradient(540, 960, 400, 540, 960, 1150); g.addColorStop(0, "rgba(20,14,8,0)"); g.addColorStop(1, "rgba(20,14,8,.6)");
  out.save(); out.fillStyle = g; out.fillRect(0, 0, 1080, 1920); out.restore();
}

const SCENES = [
  // frame 0: the stamp on the bill; then the prize he wants, on the stage; then Minh finding out
  { shots: ["mo"], draw(ts, i, u, line, v) {
    const cut = firstLine("mo") * 0.42; // the cut lands on "cần năm triệu"
    if (line === 0 && v < cut) { out.save(); out.translate(-90, -330); onTable(ts, 3.9); out.restore(); } // the stamp clear of the captions
    else if (line === 0) {
      plate("pl-san-khau", ts, 9);
      king(beats(ts, BPM), 540, 1640, 900);
      glowText("GIẢI NHẤT", 540, 420, 84, NEON.gold); glowText("5.000.000đ", 540, 560, 130, NEON.cyan);
    } else if (v < lineAt("mo", 1) * 0.5) close("pg-coi-mat-cang", v);
    else { out.save(); out.translate(0, -160); onTable(v, 2.6); out.restore(); }
  } },
  // Tuấn's face; then both of them, Minh in the doorway with the bag
  { shots: ["cua"], draw(ts, i, u, line, v) {
    if (line === 0) { close("pg-tuan-mat-lanh", v); tag("KẺ BẮT NẠT TÔI", 90, 480, -0.04, 1, 62); }
    else push(v, 1.14, 0.03, 500, 1400, () => room(ts));
  } },
  // the table, close: the bills
  { shots: ["ban"], draw(ts) {
    const half = durOf("ban") * 0.55; // the cut lands on "Tờ nào cũng đóng dấu"
    if (ts < half) onTable(ts, 1.7); else onTable(ts - half, 2.7);
  } },
  // the phone rings; Tuấn answers in front of Minh
  { shots: ["dien"], draw(ts) {
    push(0, 1.15 + 0.04 * ts, 0, 600, 1350, () => room(ts, "pg-tuan-dien"));
    tag("REENG... REENG...", 300 + shake(ts, 1, 8), 560, 0.05, pop(0.05, ts), 58);
  } },
  // the flashback: the call of episode 13, then the alley of episode 14; then the bills again
  { shots: ["hieu"], draw(ts, i, u, line, v) {
    if (line === 0) {
      const half = firstLine("hieu") * 0.42; // the cut lands as the narrator reaches "Câu dạy tao nhảy"
      if (v < half) {
        sepia(() => push(0, 1.1 + 0.03 * v, 0, 420, 1350, () => { enlarged("pl-quan-net", ts); face("pg-tuan-dien", 380, 1690, 820, 1); }));
        tag("DẠ... CON VỀ NGAY", 90, 600, -0.04, pop(0.2, v), 58);
      } else {
        sepia(() => close("pg-tuan-mat-ngai", v - half, "pl-ngo"));
      }
    } else {
      const half = (durOf("hieu") - firstLine("hieu")) * 0.5;
      if (v < half) close("pg-coi-mat-cang", v);
      else { onTable(v - half, 2.0); tag("GIẢI NHẤT: 5 TRIỆU", 90, 560, -0.05, pop(half + 0.2, v), 62); }
    }
  } },
  // Tuấn, close: keep it quiet; then the lesson that night, an hour longer
  { shots: ["kết"], draw(ts, i, u, line) {
    const said = durOf("kết"), first = firstLine("kết");
    if (line === 0) {
      close("pg-tuan-mat-ngai", u);
    } else {
      const half = first + (said - first) * 0.42; // the cut lands on "Nhưng tối đó"
      if (u > half + 1.1) {
        plate("pl-san-khau", ts, 9);
        king(beats(ts, BPM), 300, 1560, 720); me(beats(ts, BPM), 780, 1560, 640);
      } else push(0, 1.02 + 0.08 * sm(0, 1, Math.min(1, (u - first) / 3)), 0, 520, 1350, () => {
        enlarged("pl-quan-net", ts);
        face("pg-tuan-choi", 330, 1650, 640, 1);
        face("pg-coi-dung", 790, 1660, 720, -1);
      });
    }
    tag("TẬP 19 · BÁN KẾT", 180, 1590, -0.03, pop(said + 0.8, u), 60);
  } },
];

start({ plates: PLATES, cuts: CUTS, scenes: SCENES, card: ["Tập 18 · Lv 60", "VÔ ĐỐI", ""] });
