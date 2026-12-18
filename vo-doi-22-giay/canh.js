// The scenes of Vô Đối, episode 22 (Lv 66), "Sau giải". The engine is giay/may.js; the layers are listed in anh.js.
// Real life only, in grey paper: the classroom of episodes 1 to 4, the nosy classmate on the right facing left, Tuấn on
// the left facing him, Minh at his desk and then standing up; and the hospital bill of episode 18, now stamped as paid,
// drawn by code. The first tag is on screen from frame 0: it does not pop in.
const PLATES = ["pl-lop-hoc"];
const CUTS = ["pg-ban-dung", "pg-tuan-cho", "pg-coi-ngoi", "pg-coi-dung"];
// which way the generated pieces face, found by looking at them: 1 means the piece faces left as generated
const LEFT = { "ban-dung": 0, "tuan-cho": 1, "coi-ngoi": 1, "coi-dung": 1 };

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
const room = (ts) => {
  out.save(); out.translate(540, 960); out.scale(1.14, 1.14); out.translate(-540, -960); plate("pl-lop-hoc", ts, 9); out.restore();
  out.save(); out.fillStyle = "#16181c"; out.fillRect(0, 1500, 1080, 420); out.restore();
};
// Tuấn on the left facing the classmate on the right
const crowd = (ts) => {
  room(ts);
  face("pg-tuan-cho", 330, 1700, 800, 1);
  face("pg-ban-dung", 790, 1700, 740, -1);
};
// the bill of episode 18, stamped as paid now
function paid(x, y) {
  out.save(); out.translate(x, y); out.rotate(-0.06); out.scale(3, 3);
  out.fillStyle = "#ece8dd"; out.strokeStyle = "#2a2c31"; out.lineWidth = 3;
  out.fillRect(-115, -75, 230, 150); out.strokeRect(-115, -75, 230, 150);
  out.fillStyle = "#2a2c31"; out.font = `900 17px ${UI_FONT}`; out.textAlign = "center"; out.fillText("PHIẾU THU VIỆN PHÍ", 0, -46);
  out.fillStyle = "rgba(42,44,49,.45)"; for (let n = 0; n < 3; n++) out.fillRect(-90, -28 + 18 * n, n === 1 ? 120 : 180, 6);
  out.save(); out.translate(30, 42); out.rotate(-0.18);
  out.strokeStyle = "#3f7a4f"; out.lineWidth = 3; out.strokeRect(-70, -18, 140, 34);
  out.fillStyle = "#3f7a4f"; out.font = `900 20px ${UI_FONT}`; out.fillText("ĐÃ THANH TOÁN", 0, 6);
  out.restore();
  out.restore();
}

const SCENES = [
  // frame 0: the classmate points at Tuấn; Tuấn denies it
  { shots: ["mo"], draw(ts, i, u, line) {
    if (line === 0) {
      push(0, 1.2 + 0.04 * ts, 0, 760, 1300, () => crowd(ts));
      tag("TÊN MÀY TRÊN GIẢI!", 90, 600, -0.05, 1, 62);
    } else {
      push(0, 1.3 + 0.04 * ts, 0, 330, 1300, () => crowd(ts));
      tag("KHÔNG PHẢI TAO", 420, 620, 0.04, pop(firstLine("mo") + 0.2, u), 62);
    }
  } },
  // the class talks of nothing else; Minh at his desk, head down
  { shots: ["lop"], draw(ts) {
    push(0, 1.04 + 0.03 * ts, 0, 540, 1400, () => {
      room(ts);
      face("pg-coi-ngoi", 300, 1720, 640, 1);
    });
    tag("VÔ ĐỐI LÀ AI?", 520, 560, 0.05, pop(0.4, ts), 62);
  } },
  // why the money; Tuấn keeps the secret
  { shots: ["ban"], draw(ts, i, u, line) {
    if (line === 0) {
      push(0, 1.2 + 0.04 * ts, 0, 760, 1300, () => crowd(ts));
      tag("SAO CHO MÀY 5 TRIỆU?", 90, 600, -0.05, pop(0.2, ts), 58);
    } else {
      push(0, 1.35 + 0.04 * ts, 0, 330, 1300, () => crowd(ts));
      tag("NÓ KHÔNG MUỐN AI BIẾT", 180, 640, 0.04, pop(firstLine("ban") + 0.3, u), 56);
    }
  } },
  // the classmate turns on Minh, who stands up and answers
  { shots: ["coi"], draw(ts, i, u, line) {
    push(0, 1.12 + 0.03 * ts, 0, 540, 1350, () => {
      room(ts);
      face(line === 0 ? "pg-coi-ngoi" : "pg-coi-dung", 300, 1720, line === 0 ? 640 : 760, 1);
      face("pg-ban-dung", 790, 1700, 740, -1);
    });
    if (line === 0) tag("TRÁNH RA, CÒI", 500, 600, 0.05, pop(0.2, ts), 60);
    else tag("TÊN TÔI LÀ MINH.", 90, 600, -0.04, pop(firstLine("coi") + 0.2, u), 64);
  } },
  // Tuấn steps between them
  { shots: ["yen"], draw(ts, i, u, line) {
    push(0, 1.1 + 0.03 * ts, 0, 560, 1350, () => {
      room(ts);
      face("pg-coi-dung", 190, 1720, 740, 1);
      face("pg-tuan-cho", 520, 1710, 800, 1);
      face("pg-ban-dung", 860, 1700, 720, -1);
    });
    tag("ĐỂ NÓ YÊN.", 300, 600, -0.04, pop(0.2, ts), 70);
  } },
  // the bill, paid; then Minh standing in class, head up
  { shots: ["kết"], draw(ts, i, u, line) {
    const said = durOf("kết"), first = firstLine("kết");
    if (line === 0) {
      out.save(); out.fillStyle = "#2b2d31"; out.fillRect(0, 0, 1080, 1920); out.restore();
      paid(540, 980);
    } else {
      push(0, 1.0 + 0.12 * sm(0, 1, Math.min(1, (u - first) / 3)), 0, 360, 1300, () => {
        room(ts);
        face("pg-coi-dung", 360, 1720, 780, 1);
      });
    }
    if (u > said + 0.3) dim(0.25);
    tag("TẬP 23 · TOP 1", 220, 1590, -0.03, pop(said + 0.8, u), 60);
  } },
];

start({ plates: PLATES, cuts: CUTS, scenes: SCENES, card: ["Tập 22 · Lv 66", "VÔ ĐỐI", ""] });
