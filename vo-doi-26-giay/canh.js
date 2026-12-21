// The scenes of Vô Đối, episode 26 (Lv 70), "Cổng trường". The engine is giay/may.js; the layers are listed in anh.js.
// Real life only, in grey paper, at the school gate after class: HotGirl on the right facing left, Tuấn in the middle
// facing her, Minh behind him on the left, the nosy classmate of episode 24 pointing; Minh's words of episode 23 come
// back in sepia in the alley. A premise strip stays at the top
// from frame 0 to the end, and the second shot labels who is who: the test of 2026-12-21 for viewers who arrive from
// the Shorts feed without the earlier episodes. The first tag is on screen from frame 0: it does not pop in.
const PLATES = ["pl-cong-truong", "pl-ngo"];
const CUTS = ["pg-gai-dung", "pg-tuan-cho", "pg-coi-dung", "pg-ban-dung"];
// which way the generated pieces face, found by looking at them: 1 means the piece faces left as generated
const LEFT = { "gai-dung": 1, "tuan-cho": 1, "coi-dung": 1, "ban-dung": 0 };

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
// drawn enlarged: the plate came back on a sheet of paper with a pale border; its pavement runs to the bottom edge
const gate = (ts) => {
  out.save(); out.translate(540, 960); out.scale(1.14, 1.14); out.translate(-540, -960); plate("pl-cong-truong", ts, 9); out.restore();
};
// Minh, Tuấn and HotGirl, left to right
const three = (ts) => {
  gate(ts);
  face("pg-coi-dung", 250, 1700, 720, 1);
  face("pg-tuan-cho", 520, 1710, 800, 1);
  face("pg-gai-dung", 860, 1700, 780, -1);
};
// Minh's words in the alley of episode 23, in sepia: Tuấn by the wall, Minh facing him
const alley = (ts) => {
  out.save(); out.filter = "sepia(0.75) contrast(0.9) brightness(0.85)";
  out.save(); out.translate(540, 960); out.scale(1.14, 1.14); out.translate(-540, -960); plate("pl-ngo", ts, 9); out.restore();
  out.save(); out.fillStyle = "#16181c"; out.fillRect(0, 1500, 1080, 420); out.restore();
  face("pg-tuan-cho", 300, 1700, 800, 1);
  face("pg-coi-dung", 780, 1700, 720, -1);
  out.restore();
};
// the series premise, for a viewer who has not seen the earlier episodes
const premise = () => {
  out.save();
  out.fillStyle = "rgba(20,22,28,.8)"; out.fillRect(0, 200, 1080, 150);
  out.fillStyle = "#fbf3df"; out.textAlign = "center"; out.font = `800 50px ${UI_FONT}`;
  out.fillText("Ở lớp, tôi là thằng Còi.", 540, 262);
  out.fillText("Trong game, tôi là Vô Đối, top server.", 540, 325);
  out.restore();
};

const SCENES = [
  // frame 0: HotGirl asks Tuấn in front of the gate
  { shots: ["mo"], draw(ts) {
    push(0, 1.15 + 0.04 * ts, 0, 700, 1300, () => three(ts));
    tag("ANH LÀ VÔ ĐỐI?", 420, 600, 0.04, 1, 66);
    premise();
  } },
  // who is who, labelled over their heads
  { shots: ["ai"], draw(ts) {
    push(0, 1.0 + 0.02 * ts, 0, 540, 1350, () => three(ts));
    tag("TUẤN", 450, 840, -0.03, pop(0.6, ts), 52);
    tag("TÔI = VÔ ĐỐI THẬT", 40, 640, -0.05, pop(2.6, ts), 54);
    ring(250, 1080, 110, Math.min(1, Math.max(0, (ts - 2.6) / 0.5)));
    premise();
  } },
  // the classmate points: Tuấn is KingDance, the loser
  { shots: ["lop"], draw(ts, i, u, line) {
    push(0, 1.05 + 0.03 * ts, 0, 540, 1350, () => {
      gate(ts);
      face("pg-ban-dung", 170, 1700, 720, 1);
      face("pg-tuan-cho", 520, 1710, 800, 1);
      face("pg-gai-dung", 880, 1700, 780, -1);
    });
    if (line === 0) tag("NÓ THUA CHUNG KẾT!", 80, 640, -0.05, pop(0.2, ts), 58);
    else tag("CẢ LỚP ĐỨNG XEM", 440, 640, 0.04, pop(firstLine("lop") + 0.2, u), 56);
    premise();
  } },
  // Tuấn, close: take the name or give Minh away
  { shots: ["chon"], draw(ts, i, u, line) {
    push(0, 1.45 + 0.05 * ts, 0, 470, 1250, () => three(ts));
    if (line === 0) tag("NHẬN: ĐƯỢC NỂ", 90, 620, -0.05, pop(0.2, ts), 60);
    else tag("CHỐI: PHẢI KHAI TÔI", 120, 760, 0.04, pop(firstLine("chon") + 0.2, u), 58);
    premise();
  } },
  // Tuấn nearly nods, then remembers Minh in the alley
  { shots: ["nho"], draw(ts, i, u, line) {
    if (line === 0) {
      push(0, 1.5 + 0.05 * ts, 0, 470, 1250, () => three(ts));
      tag("SUÝT GẬT ĐẦU", 90, 760, -0.04, pop(0.3, ts), 60);
    } else {
      push(0, 1.05 + 0.03 * u, 0, 540, 1350, () => alley(ts));
      tag("KHÔNG CẦN CHỨNG TỎ", 120, 640, -0.04, pop(firstLine("nho") + 0.3, u), 58);
    }
    premise();
  } },
  // Tuấn says no, and keeps the secret
  { shots: ["tra"], draw(ts) {
    push(0, 1.3 + 0.04 * ts, 0, 560, 1300, () => three(ts));
    tag("KHÔNG PHẢI ANH", 90, 640, -0.04, pop(0.2, ts), 64);
    tag("VÔ ĐỐI LÀ BẠN ANH", 380, 780, 0.04, pop(1.6, ts), 56);
    premise();
  } },
  // her question; she glances at Minh, as if she has seen him before; freeze
  { shots: ["kết"], draw(ts, i, u, line) {
    const said = durOf("kết");
    if (line === 0) {
      push(0, 1.15 + 0.03 * ts, 0, 700, 1300, () => three(ts));
      tag("BẠN ANH LÀ AI?", 440, 620, 0.04, pop(0.2, ts), 64);
    } else {
      push(0, 1.12 + 0.03 * Math.min(u, said), 0, 540, 1300, () => {
        gate(ts);
        face("pg-coi-dung", 260, 1700, 740, 1);
        face("pg-gai-dung", 800, 1700, 780, -1);
      });
      tag("GẶP Ở ĐÂU RỒI?", 480, 760, 0.04, pop(firstLine("kết") + 1.4, u), 62);
    }
    if (u > said + 0.3) dim(0.25);
    premise();
    tag("TẬP 27 · NGỒI CẠNH", 180, 1590, -0.03, pop(said + 0.8, u), 60);
  } },
];

start({ plates: PLATES, cuts: CUTS, scenes: SCENES, card: ["Tập 26 · Lv 70", "VÔ ĐỐI", ""] });
