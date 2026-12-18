// The scenes of Vô Đối, episode 23 (Lv 67), "Cuộc gọi". The engine is giay/may.js; the layers are listed in anh.js.
// Real life only, in grey paper: the hospital ward at night, Tuấn on the phone at the foot of his mother's bed (the
// patient under the blanket, face to the wall, is part of the plate); then the alley behind the cafe of episodes 13 and
// 14, Tuấn by the wall on the left facing right and Minh coming in from the right. The first tag is on screen from frame 0.
const PLATES = ["pl-benh-vien", "pl-ngo"];
const CUTS = ["pg-tuan-dien", "pg-tuan-cho", "pg-coi-di", "pg-coi-dung"];
// which way the generated pieces face, found by looking at them: 1 means the piece faces left as generated
const LEFT = { "tuan-dien": 0, "tuan-cho": 1, "coi-di": 1, "coi-dung": 1 };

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
// drawn enlarged: the plates came back on a sheet of paper with a pale border
const enlarged = (name, ts) => {
  out.save(); out.translate(540, 960); out.scale(1.14, 1.14); out.translate(-540, -960); plate(name, ts, 9); out.restore();
  out.save(); out.fillStyle = "#16181c"; out.fillRect(0, 1500, 1080, 420); out.restore();
};
// the ward: Tuấn at the foot of the bed on the right, facing it
const ward = (ts, tuan) => { enlarged("pl-benh-vien", ts); face(tuan, 900, 1720, 780, -1); };
// the alley: Tuấn by the wall, Minh facing him
const alley = (ts, minh = "pg-coi-dung", mx = 780) => {
  enlarged("pl-ngo", ts);
  face("pg-tuan-cho", 300, 1700, 800, 1);
  face(minh, mx, 1700, minh === "pg-coi-di" ? 700 : 720, -1);
};

const SCENES = [
  // frame 0: the call at the bedside; Tuấn stops, then says yes
  { shots: ["mo"], draw(ts, i, u, line) {
    push(0, line === 0 ? 1.08 + 0.02 * ts : 1.3 + 0.04 * ts, 0, 820, 1300, () => ward(ts, "pg-tuan-dien"));
    if (line === 0) tag("CHỦ NICK VÔ ĐỐI?", 90, 560, -0.04, 1, 62);
    else tag("DẠ... VÂNG Ạ.", 90, 600, -0.05, pop(firstLine("mo") + 0.6, u), 66);
  } },
  // he understands who wrote his name; then Tuấn, phone down, by the bed a long time
  { shots: ["ghi"], draw(ts, i, u, line) {
    if (line === 0) {
      push(0, 1.3 + 0.04 * ts, 0, 820, 1300, () => ward(ts, "pg-tuan-dien"));
      tag("AI ĐÃ GHI TÊN NÓ", 90, 600, -0.04, pop(0.3, ts), 60);
    } else {
      push(0, 1.25 + 0.08 * sm(0, 1, Math.min(1, (u - firstLine("ghi")) / 3)), 0, 760, 1350, () => { ward(ts, "pg-tuan-cho"); dim(0.2); });
    }
  } },
  // the next day: Tuấn waiting in the alley, Minh coming in
  { shots: ["hom"], draw(ts) {
    const x = 1000 - 220 * sm(0, 1, Math.min(1, ts / 2.5));
    push(0, 1.04 + 0.03 * ts, 0, 540, 1400, () => alley(ts, ts < 2.5 ? "pg-coi-di" : "pg-coi-dung", x));
    tag("NGÕ SAU · CHỖ CŨ", 90, 600, -0.04, pop(0.3, ts), 58);
  } },
  // why; Minh did not let him win
  { shots: ["hoi"], draw(ts, i, u, line) {
    if (line === 0) {
      push(0, 1.4 + 0.04 * ts, 0, 300, 1250, () => alley(ts));
      tag("SAO CHO TAO TIỀN?", 380, 600, 0.04, pop(0.2, ts), 62);
    } else {
      push(0, 1.4 + 0.04 * ts, 0, 780, 1250, () => alley(ts));
      tag("TAO THẮNG THẬT.", 90, 620, -0.04, pop(firstLine("hoi") + 0.2, u), 64);
    }
  } },
  // what he entered for
  { shots: ["vi"], draw(ts) {
    push(0, 1.3 + 0.03 * ts, 0, 780, 1250, () => alley(ts));
    tag("KHÔNG VÌ TIỀN", 90, 620, -0.04, pop(0.4, ts), 64);
  } },
  // what he sees now; the two of them in the alley, wide
  { shots: ["kết"], draw(ts, i, u) {
    const said = durOf("kết"), first = firstLine("kết");
    push(0, 1.25 - 0.2 * sm(0, 1, Math.min(1, u / Math.max(1, first))), 0, 540, 1350, () => alley(ts));
    tag("LÀ CHÍNH MÌNH", 90, 780, -0.04, pop(first * 0.55, u), 64);
    if (u > said + 0.3) dim(0.25);
    tag("TẬP 24 · SAU GIẢI", 180, 1590, -0.03, pop(said + 0.8, u), 60);
  } },
];

start({ plates: PLATES, cuts: CUTS, scenes: SCENES, card: ["Tập 23 · Lv 67", "VÔ ĐỐI", ""] });
