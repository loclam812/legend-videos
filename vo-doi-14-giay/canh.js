// The scenes of Vô Đối, episode 14 (Lv 53), "Ngõ sau". The engine is giay/may.js; the layers are listed in anh.js.
// The alley behind the cafe at night, in grey paper: Tuấn by the wall on the left facing right, Minh on the right
// facing him. One flat game shot: KingDance alone in the lobby under a banner for the coming server cup.
// The first tag is on screen from frame 0: it does not pop in.
const PLATES = ["pl-ngo", "pl-sanh"];
const CUTS = ["pg-tuan-cho", "pg-coi-dung", "pg-king"];
// which way the generated pieces face, found by looking at them: 1 means the piece faces left as generated
const LEFT = { "tuan-cho": 1, "coi-dung": 1 };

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
const alley = (ts) => {
  out.save(); out.translate(540, 960); out.scale(1.14, 1.14); out.translate(-540, -960); plate("pl-ngo", ts, 9); out.restore();
  out.save(); out.fillStyle = "#16181c"; out.fillRect(0, 1500, 1080, 420); out.restore();
  face("pg-tuan-cho", 300, 1700, 800, 1);
  face("pg-coi-dung", 780, 1700, 720, -1);
};
const onTuan = (ts, k = 1.4) => push(0, k + 0.05 * ts, 0, 300, 1250, () => alley(ts));
const onMinh = (ts, k = 1.4) => push(0, k + 0.05 * ts, 0, 780, 1250, () => alley(ts));

const SCENES = [
  { shots: ["mo"], draw(ts) {
    push(0, 1.06 + 0.02 * ts, 0, 540, 1350, () => alley(ts));
    tag("MÀY LÀ VÔ ĐỐI.", 110, 600, -0.05, 1, 72);
  } },
  { shots: ["dam"], draw(ts, i, u, line) {
    onMinh(ts);
    if (line >= 1) tag("NÓ KHÔNG ĐÁNH", 90, 620, -0.04, pop(firstLine("dam") + 0.2, u), 62);
  } },
  // why he kept his account: Minh asks, Tuấn answers
  { shots: ["hoi"], draw(ts, i, u, line) {
    if (line === 0) {
      onMinh(ts);
      tag("SAO KHÔNG XÓA NICK?", 90, 620, -0.04, pop(0.2, ts), 58);
    } else {
      onTuan(ts, 1.45);
      tag("KÈO KHÔNG TÍNH", 380, 620, 0.04, pop(firstLine("hoi") + 0.4, u), 62);
    }
  } },
  { shots: ["day"], draw(ts) {
    onTuan(ts, 1.5);
    tag("DẠY TAO NHẢY.", 380, 620, 0.04, pop(0.2, ts), 72);
  } },
  { shots: ["doa"], draw(ts) {
    onTuan(ts, 1.45);
    tag("CẢ TRƯỜNG SẼ BIẾT", 330, 620, 0.04, pop(0.4, ts), 62);
  } },
  // KingDance alone in the lobby; the banner for the coming cup hangs over him
  { shots: ["giai"], flat: true, draw(ts) {
    plate("pl-sanh", ts, 4);
    P("pg-king", 540, 1320 - 8 * Math.sin(ts * 2), wide("pg-king", 640), { shadow: 0 });
    badge(20, "KingDance", 540, 640, 1.2);
    out.save(); out.fillStyle = "rgba(10,8,30,.8)"; out.strokeStyle = NEON.gold; out.lineWidth = 5;
    out.beginPath(); out.roundRect(120, 200, 840, 230, 26); out.fill(); out.stroke(); out.restore();
    glowText("SẮP DIỄN RA", 540, 280, 46, NEON.cyan, { k: pop(0.3, ts) });
    glowText("GIẢI ĐẤU SERVER", 540, 380, 74, NEON.gold, { k: pop(0.6, ts) });
  } },
  // the alley again: Minh sets the terms
  { shots: ["kết"], draw(ts, i, u) {
    const said = durOf("kết");
    push(0, 1.05 + 0.05 * Math.min(ts, said), 0, 640, 1350, () => alley(ts));
    tag("TỐI MAI · 10 GIỜ · MÁY 9", 120, 640, -0.04, pop(0.3, ts), 58);
    if (u > said + 0.3) dim(0.25);
    tag("TẬP 15 · THẦY TRÒ", 180, 1590, -0.03, pop(said + 0.8, u), 60);
  } },
];

start({ plates: PLATES, cuts: CUTS, scenes: SCENES, card: ["Tập 14 · Lv 53", "VÔ ĐỐI", ""] });
