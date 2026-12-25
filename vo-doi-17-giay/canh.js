// The scenes of Vô Đối, episode 17 (Lv 58), "Giải đấu". The engine is giay/may.js; the layers are listed in anh.js.
// Real life is grey paper; the game lobby is flat. The lesson at PC 9 as in episode 15 (Tuấn at the PC on the left facing
// right, Minh standing at the end of the desk facing him); the cup notice, the entry list and the bracket drawn by code
// over the lobby; then Tuấn on the phone, and his bag left at PC 9 with a hospital pass drawn by code behind its flap.
// The first tag is on screen from frame 0: it does not pop in.
const PLATES = ["pl-quan-net", "pl-sanh"];
const CUTS = ["pg-tuan-choi", "pg-tuan-mat-cang", "pg-tuan-mat-lanh", "pg-coi-dung", "pg-coi-mat-cang", "pg-coi-may-nghi", "pg-tuan-dien", "pc-cap",
  "pg-king-a", "pg-king-b", "pg-king-c", "pg-than-a", "pg-than-b"];
// which way the generated pieces face, found by looking at them: 1 means the piece faces left as generated
const LEFT = { "tuan-choi": 0, "tuan-mat-cang": 1, "tuan-mat-lanh": 1, "coi-dung": 1, "coi-mat-cang": 1, "coi-may-nghi": 1, "tuan-dien": 0 };
const NICK = "x_VôĐối_x";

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
// drawn enlarged: the plate came back on a sheet of paper with a pale border
const cafe = (ts) => {
  out.save(); out.translate(540, 960); out.scale(1.14, 1.14); out.translate(-540, -960); plate("pl-quan-net", ts, 9); out.restore();
  out.save(); out.fillStyle = "#16181c"; out.fillRect(0, 1500, 1080, 420); out.restore();
};
// the lesson, laid out as in episode 15
const lesson = (ts) => {
  cafe(ts);
  face("pg-tuan-choi", 330, 1650, 640, 1);
  face("pg-coi-dung", 790, 1660, 720, -1);
};
// Tuấn's face alone, turned to Minh on the right
const close = (name, t) => push(t, 1.02, 0.03, 540, 1200, () => { cafe(t); dim(0.35); face(name, 470, 1960, 1400, 1); });
// an avatar at `x` under the bracket, a new pose on every beat
const dancer = (poses, ts, x) => {
  const b = ts * 2.13, name = poses[Math.floor(b) % poses.length];
  P(name, x, 1290 - 16 * Math.abs(Math.sin(Math.PI * b)), wide(name, 400), { shadow: 0 });
};
// a dark panel over the lobby, for the notice, the list and the bracket
const panel = (x, y, w, h, stroke = NEON.gold) => {
  out.save(); out.fillStyle = "rgba(10,8,30,.84)"; out.strokeStyle = stroke; out.lineWidth = 5;
  out.beginPath(); out.roundRect(x, y, w, h, 26); out.fill(); out.stroke(); out.restore();
};
// one slot of the bracket: a name in a box, lit when it is one of the two
const slot = (name, x, y, lit, k = 1) => {
  out.save(); out.globalAlpha = k;
  out.fillStyle = lit ? "rgba(255,210,80,.22)" : "rgba(255,255,255,.08)"; out.strokeStyle = lit ? NEON.gold : "rgba(255,255,255,.35)"; out.lineWidth = 4;
  out.beginPath(); out.roundRect(x, y - 34, 300, 68, 16); out.fill(); out.stroke();
  out.restore();
  glowText(name, x + 150, y + 14, 40, lit ? NEON.gold : NEON.white, { k });
};
// the hospital pass behind the bag's flap, the one a patient's family shows at the ward: the patient's name stays hidden
function pass(x, y) {
  out.save(); out.translate(x, y); out.rotate(0.14);
  out.fillStyle = "#ece8dd"; out.strokeStyle = "#2a2c31"; out.lineWidth = 5;
  out.beginPath(); out.roundRect(-210, -150, 420, 300, 18); out.fill(); out.stroke();
  out.fillStyle = "#5d6f86"; out.fillRect(-210, -150, 420, 64);
  out.fillStyle = "#ece8dd"; out.font = `900 34px ${UI_FONT}`; out.textAlign = "center"; out.fillText("BỆNH VIỆN", 0, -106);
  out.fillStyle = "#2a2c31"; out.font = `900 30px ${UI_FONT}`; out.fillText("THẺ NGƯỜI NHÀ", 0, -42);
  out.fillText("BỆNH NHÂN", 0, -6);
  out.font = `700 26px ${UI_FONT}`; out.fillText("Khoa Nội · Giường 12", 0, 40);
  out.restore();
}

const SCENES = [
  // frame 0: the two faces and who they are; then Tuấn's face, set on first prize; then Minh, standing over him
  { shots: ["mo"], draw(ts, i, u, line) {
    const [who, tuan] = window.CUT.find((c) => c.label === "mo").lines.map((l) => l.dur);
    if (line === 0) {
      push(ts, 1.02, 0.02, 540, 1200, () => {
        cafe(ts); dim(0.35);
        face("pg-coi-mat-cang", 910, 1960, 1150, -1);
        face("pg-tuan-mat-lanh", 130, 1960, 1300, 1);
      });
      tag("KẺ BẮT NẠT TÔI", 60, 480, -0.05, 1, 58);
      tag("TÔI", 800, 640, 0.04, 1, 58);
    } else if (line === 1) close("pg-tuan-mat-cang", u - who);
    else push(u - who - tuan, 1.75, 0.04, 830, 1120, () => lesson(ts));
  } },
  // the cup notice over the lobby
  { shots: ["giai"], flat: true, draw(ts) {
    plate("pl-sanh", ts, 4);
    panel(80, 300, 920, 860);
    glowText("GIẢI ĐẤU SERVER", 540, 420, 76, NEON.gold, { k: 1 });
    glowText("ĐÁNH ĐƠN", 540, 510, 50, NEON.cyan, { k: 1 });
    glowText("Giải nhất: 5.000.000đ", 540, 660, 56, NEON.white, { k: pop(0.1, ts) });
    glowText("+ bộ đồ Ngôi Sao ★", 540, 750, 50, NEON.pink, { k: pop(0.4, ts) });
    glowText("Người thắng xưng tên thật", 540, 930, 46, NEON.white, { k: pop(0.9, ts) });
    glowText("để nhận giải", 540, 1000, 46, NEON.white, { k: pop(1.1, ts) });
  } },
  // Minh asks; Tuấn shuts him out
  { shots: ["vi"], draw(ts, i, u, line) {
    if (line === 0) push(ts, 1.12, 0.04, 540, 1350, () => lesson(ts));
    else close("pg-tuan-mat-lanh", u - firstLine("vi"));
  } },
  // that night, the entry list: one more name at the bottom
  { shots: ["ten"], flat: true, draw(ts) {
    if (ts < 1.3) {
      push(ts, 1.3, 0.04, 760, 1250, () => { cafe(ts); face("pg-coi-may-nghi", 620, 1660, 700, -1); });
      return;
    }
    plate("pl-sanh", ts, 4);
    panel(80, 260, 920, 940, NEON.cyan);
    glowText("DANH SÁCH ĐĂNG KÝ", 540, 360, 58, NEON.cyan);
    [["KingDance", 20], ["Sói_Ca", 40], ["Mèo_Mun", 33], ["Bé_Bông", 27], ["Rồng_Đỏ", 45]].forEach(([nick, lv], n) => badge(lv, nick, 540, 470 + 100 * n, 0.95));
    if (ts > 2.2) { badge(58, NICK, 540, 990, 1.15 * pop(2.2, ts)); tag("+1", 820, 950, 0.06, pop(2.4, ts), 56); }
    // HotGirl's answer to his entry, the reply to her question at the end of episode 16
    chat([[3.2, "HotGirl_9x", "anh đăng ký rồi!! em cổ vũ anh ^^"]], ts, 60, 1070, 960, 1);
  } },
  // the bracket: KingDance at the top of one half, Vô Đối at the bottom of the other
  { shots: ["nhanh"], flat: true, draw(ts) {
    plate("pl-sanh", ts, 4);
    out.save(); out.fillStyle = "rgba(10,8,30,.6)"; out.fillRect(0, 0, 1080, 1920); out.restore();
    glowText("NHÁNH ĐẤU", 540, 300, 64, NEON.gold);
    const left = ["KingDance", "Bé_Bông", "Sói_Ca", "Rồng_Đỏ"], right = ["Mèo_Mun", "Gió_Bấc", "Cá_Mập", NICK];
    left.forEach((nick, n) => slot(nick, 30, 420 + 125 * n, n === 0, pop(0.2 + 0.1 * n, ts)));
    right.forEach((nick, n) => slot(nick, 750, 420 + 125 * n, n === 3, pop(0.2 + 0.1 * n, ts)));
    const k = Math.min(1, Math.max(0, (ts - 1.2) / 1.2));
    out.save(); out.strokeStyle = NEON.gold; out.lineWidth = 6; out.shadowColor = NEON.gold; out.shadowBlur = 16;
    out.beginPath(); out.moveTo(330, 420); out.lineTo(330 + 210 * k, 420 + 230 * k); out.stroke();
    out.beginPath(); out.moveTo(750, 795); out.lineTo(750 - 210 * k, 795 - 145 * k); out.stroke();
    out.restore();
    glowText("CHUNG KẾT", 540, 720, 46, NEON.white, { k: pop(2.2, ts) });
    dancer(["pg-king-b", "pg-king-a", "pg-king-b", "pg-king-c"], ts, 240);
    dancer(["pg-than-a", "pg-than-b"], ts, 840);
    glowText("?", 540, 1120, 200, NEON.pink, { k: pop(2.5, ts) });
  } },
  // the phone again, and the bag he leaves behind with a hospital paper behind its flap
  { shots: ["kết"], draw(ts, i, u, line) {
    const said = durOf("kết"), first = firstLine("kết");
    if (line === 0) {
      push(0, 1.1 + 0.03 * ts, 0, 420, 1350, () => {
        cafe(ts);
        face("pg-tuan-dien", 380 + shake(ts, 1.2, 6), 1690, 820, 1);
      });
      tag("REENG... REENG...", 440 + shake(ts, 1.2, 8), 820, 0.05, pop(0.2, ts), 58);
    } else {
      push(0, 1.0 + 0.1 * sm(0, 1, Math.min(1, (u - first) / 3)), 0, 560, 1200, () => {
        cafe(ts);
        dim(0.35);
        pass(600, 885);
        P("pc-cap", 540, 1520, 640);
      });
    }
    if (u > said + 0.3) dim(0.25);
    tag("TẬP 18 · NHÀ TUẤN", 180, 1590, -0.03, pop(said + 0.8, u), 60);
  } },
];

start({ plates: PLATES, cuts: CUTS, scenes: SCENES, card: ["Tập 17 · Lv 58", "VÔ ĐỐI", ""] });
