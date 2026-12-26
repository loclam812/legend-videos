// The scenes of Vô Đối, episode 18 (Lv 60), "Nhà Tuấn". The engine is giay/may.js; the layers are listed in anh.js.
// Real life only, in grey paper: the one room of Tuấn's house, its front door on the left where Minh stands, Tuấn inside
// facing him, the table in the middle with the hospital bills drawn by code; the alley behind the cafe on the way there;
// a sepia flashback to the phone call of episode 13 and the alley of episode 14; and the lesson at PC 9 to close.
// The first tag is on screen from frame 0: it does not pop in.
const PLATES = ["pl-nha-tuan", "pl-ngo", "pl-quan-net"];
const CUTS = ["pg-tuan-cho", "pg-tuan-dien", "pg-tuan-choi", "pg-tuan-mat-lanh", "pg-tuan-mat-ngai", "pg-coi-di", "pg-coi-dung", "pg-coi-mat-cang", "pc-cap"];
// which way the generated pieces face, found by looking at them: 1 means the piece faces left as generated
const LEFT = { "tuan-cho": 1, "tuan-dien": 0, "coi-di": 1, "coi-dung": 1, "tuan-choi": 0, "tuan-mat-lanh": 1, "tuan-mat-ngai": 1, "coi-mat-cang": 1 };

const wide = (name, height) => (height * L[name].w) / L[name].h;
function push(t, k0, rate, cx, cy, fn) {
  const k = k0 + rate * t;
  out.save(); out.translate(cx, cy); out.scale(k, k); out.translate(-cx, -cy); fn(); out.restore();
}
// a real-life piece facing `dir` (1 right, -1 left)
const face = (name, x, y, height, dir, opts = {}) => P(name, x, y, wide(name, height), { ...opts, flip: (LEFT[name.slice(3)] === 1) === (dir > 0) ? 1 : 0 });
const durOf = (label) => window.CUT.find((c) => c.label === label).lines.reduce((sum, l) => sum + l.dur, 0);
const firstLine = (label) => window.CUT.find((c) => c.label === label).lines[0].dur;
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
  // frame 0: whose house it is, both boys in the room; then Tuấn's face; then Minh in the doorway with the bag
  { shots: ["mo"], draw(ts, i, u, line) {
    const [who, tuan] = window.CUT.find((c) => c.label === "mo").lines.map((l) => l.dur);
    if (line === 0) {
      push(ts, 1.14, 0.02, 500, 1400, () => room(ts));
      tag("KẺ BẮT NẠT TÔI", 500, 700, 0.04, 1, 58);
      tag("TÔI", 90, 800, -0.05, 1, 58);
    } else if (line === 1) close("pg-tuan-mat-lanh", u - who);
    else push(u - who - tuan, 1.45, 0.04, 330, 1350, () => room(ts));
  } },
  // on the way there: the alley behind the cafe, Minh with Tuấn's bag
  { shots: ["dia"], draw(ts) {
    const x = 980 - 360 * sm(0, 1, Math.min(1, ts / 3));
    push(0, 1.04 + 0.02 * ts, 0, 540, 1400, () => {
      enlarged("pl-ngo", ts);
      face("pg-coi-di", x, 1700, 700, -1);
      P("pc-cap", x - 120, 1560, 170, { rot: 0.1 * Math.sin(ts * 6) });
    });
    tag("CUỐI NGÕ SAU QUÁN", 90, 600, -0.04, pop(0.3, ts), 58);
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
      push(0, 1.02 + 0.08 * sm(0, 1, Math.min(1, (u - first) / 3)), 0, 520, 1350, () => {
        enlarged("pl-quan-net", ts);
        face("pg-tuan-choi", 330, 1650, 640, 1);
        face("pg-coi-dung", 790, 1660, 720, -1);
      });
    }
    if (u > said + 0.3) dim(0.25);
    tag("TẬP 19 · BÁN KẾT", 180, 1590, -0.03, pop(said + 0.8, u), 60);
  } },
];

start({ plates: PLATES, cuts: CUTS, scenes: SCENES, card: ["Tập 18 · Lv 60", "VÔ ĐỐI", ""] });
