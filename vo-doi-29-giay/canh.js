// The scenes of Vô Đối, episode 29 (Lv 79), "Một trăm người". The engine is giay/may.js; the layers are listed in anh.js.
// Real life is grey paper: chú Ba's cafe packed with players, and Minh at its counter with a PC and the cash box; the
// matches are flat, over the lobby, their panels drawn by code. The premise strip of episode 26 stays at the top; the
// first tag does not pop in.
const NICK = "x_VôĐối_x";
const PLATES = ["pl-quan-net", "pl-quan-dong", "pl-sanh"];
const CUTS = ["pg-coi-quay", "pg-ban-dung", "pg-chu-ba", "pg-tuan-cho"];
// which way the generated pieces face, found by looking at them: 1 means the piece faces left as generated
const LEFT = { "coi-quay": 1, "ban-dung": 0, "chu-ba": 1, "tuan-cho": 1 };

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
const cafe = (ts) => {
  out.save(); out.translate(540, 960); out.scale(1.14, 1.14); out.translate(-540, -960); plate("pl-quan-net", ts, 9); out.restore();
  out.save(); out.fillStyle = "#16181c"; out.fillRect(0, 1500, 1080, 420); out.restore();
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

// the same cafe on the Saturday night, packed
const crowd = (ts) => {
  out.save(); out.translate(540, 960); out.scale(1.14, 1.14); out.translate(-540, -960); plate("pl-quan-dong", ts, 9); out.restore();
};
// the counter in front of the crowd, Minh behind it
const counter = (ts, x = 640) => { crowd(ts); dim(0.35); face("pg-coi-quay", x, 1690, 760, -1); };
// a match panel over the lobby: the two nicks, the score popping in from `at`
function match(ts, rival, level, at, result) {
  out.save(); out.fillStyle = "rgba(10,8,30,.86)"; out.strokeStyle = NEON.gold; out.lineWidth = 5;
  out.beginPath(); out.roundRect(60, 500, 960, 620, 26); out.fill(); out.stroke(); out.restore();
  badge(79, NICK, 540, 610, 1.35);
  glowText("VS", 540, 725, 70, NEON.pink);
  badge(level, rival, 540, 840, 1.35);
  glowText(result, 540, 1000, 72, NEON.gold, { k: pop(at, ts) });
}

const SCENES = [
  // frame 0: a stranger in the packed cafe calls Vô Đối out
  { shots: ["mo"], draw(ts) {
    push(0, 1.06 + 0.04 * ts, 0, 400, 1200, () => { crowd(ts); face("pg-ban-dung", 300, 1750, 860, 1); });
    tag("VÔ ĐỐI ĐÂU?", 420, 520, 0.04, 1, 74);
    premise();
  } },
  // who is who, and no seat left
  { shots: ["ai"], draw(ts) {
    push(0, 1.15 + 0.03 * ts, 0, 540, 1000, () => crowd(ts));
    tag("100 NGƯỜI TÌM TÔI", 80, 460, -0.04, pop(0.4, ts), 62);
    tag("20 MÁY: KÍN CHỖ", 380, 620, 0.04, pop(3.6, ts), 60);
    premise();
  } },
  // chú Ba sends him to the counter; the PC on it
  { shots: ["quay"], draw(ts, i, u, line) {
    if (line === 0) {
      push(0, 1.08 + 0.03 * ts, 0, 540, 1300, () => { crowd(ts); dim(0.2); face("pg-chu-ba", 540, 1720, 860, 1); });
      tag("RA QUẦY GIÙM CHÚ!", 90, 560, -0.04, pop(0.2, ts), 62);
    } else {
      push(0, 1.12 + 0.05 * (u - firstLine("quay")), 0, 560, 1300, () => counter(ts));
      tag("Ở QUẦY CÓ MÁY", 90, 620, -0.04, pop(firstLine("quay") + 0.3, u), 66);
    }
    premise();
  } },
  // change, win, change, win: the count of wins climbs
  { shots: ["danh"], draw(ts) {
    push(0, 1.1 + 0.02 * ts, 0, 600, 1300, () => counter(ts));
    const wins = Math.min(29, 1 + Math.floor(Math.max(0, ts - 0.6) * 7));
    tag("THỐI TIỀN", 90, 560, -0.05, pop(0.2, ts), 60);
    tag(`THẮNG ${wins} TRẬN`, 420, 700, 0.04, pop(1.2, ts), 66);
    premise();
  } },
  // the player who is about to win orders a drink from him; then loses to him
  { shots: ["khach"], draw(ts, i, u, line) {
    const first = firstLine("khach"), won = durOf("khach") - 0.9;
    if (line === 0 || u < won) {
      push(0, 1.05 + 0.02 * ts, 0, 540, 1300, () => { counter(ts, 760); face("pg-ban-dung", 190, 1750, 820, 1); });
      if (line === 0) tag("SẮP THẮNG VÔ ĐỐI RỒI!", 80, 600, -0.04, pop(1.4, ts), 60);
      else tag("NƯỚC CỦA ANH ĐÂY", 380, 600, 0.04, pop(first + 0.2, u), 58);
    } else {
      plate("pl-sanh", ts, 4);
      match(u - won, "Rồng_Đen", 61, 0.3, "VÔ ĐỐI THẮNG");
    }
    premise();
  } },
  // what being overlooked is worth tonight
  { shots: ["nghia"], draw(ts) {
    push(0, 1.35 + 0.04 * ts, 0, 700, 1200, () => counter(ts));
    tag("CHẲNG AI ĐỂ Ý TÔI", 80, 560, -0.04, pop(1, ts), 60);
    tag("MAY THẬT", 520, 700, 0.04, pop(durOf("nghia") - 0.8, ts), 68);
    premise();
  } },
  // chú Ba looks at his full cafe
  { shots: ["ba"], draw(ts, i, u, line) {
    push(0, 1.05 + 0.03 * ts, 0, 380, 1250, () => { crowd(ts); dim(0.2); face("pg-chu-ba", 430, 1720, 880, 1); });
    if (line === 0) tag("CHƯA TỐI NÀO ĐÔNG VẬY", 80, 560, -0.04, pop(1, ts), 58);
    else tag("CHÚ CƯỜI", 560, 640, 0.04, pop(firstLine("ba") + 0.1, u), 68);
    premise();
  } },
  // one win from the top, and who asks for the match; then Tuấn, at the emptied cafe
  { shots: ["kết"], draw(ts, i, u, line) {
    const said = durOf("kết");
    if (line === 0) { plate("pl-sanh", ts, 4); out.save(); out.translate(0, 80); match(ts, "KingDance", 20, 1.2, "TRẬN NÀY: TOP 1"); out.restore(); }
    else {
      push(0, 1.12 + 0.03 * Math.min(u - firstLine("kết"), 4), 0, 480, 1300, () => {
        cafe(ts);
        face("pg-tuan-cho", 260, 1720, 820, 1);
        face("pg-coi-quay", 790, 1690, 720, -1);
      });
      tag("KHÁCH VỀ HẾT", 480, 790, 0.04, pop(firstLine("kết") + 0.1, u), 56);
      tag("NHẢY THẬT ĐI", 90, 660, -0.04, pop(said - 0.9, u), 66);
    }
    if (u > said + 0.3) dim(0.25);
    premise();
    tag("TẬP 30 · TOP 1", 270, 1590, -0.03, pop(said + 0.8, u), 62);
  } },
];

start({ plates: PLATES, cuts: CUTS, scenes: SCENES, card: ["Tập 29 · Lv 79", "VÔ ĐỐI", ""] });
