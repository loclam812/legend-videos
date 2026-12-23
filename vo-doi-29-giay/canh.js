// The scenes of Vô Đối, episode 29 (Lv 79), "Một trăm người". The engine is giay/may.js; the layers are listed in anh.js.
// Real life is grey paper: chú Ba's cafe packed with players, and Minh at its counter with a PC and the cash box; the
// matches are flat, in the lobby. The camera (view in may.js) cuts between the crowd, two people and a face, with the
// backdrop out of focus behind a face, and at most one label is on screen. The premise strip of episode 26 stays.
const BPM = 128; // keep in step with PIECES.dance3.bpm in giay/nhac.js
const NICK = "x_VôĐối_x";
const PLATES = ["pl-quan-net", "pl-quan-dong", "pl-sanh"];
const CUTS = ["pg-coi-quay", "pg-coi-mat", "pg-khach-la", "pg-chu-ba", "pg-chu-ba-mat", "pg-tuan-vui", "pg-tuan-mat-cuoi", "pg-gai-may", "pg-ban-may",
  "pg-dau-vui", "pg-dau-ngau", "pg-than-dung", "pg-than-a", "pg-than-b", "pg-than-c", "pg-king", "pg-khach"];
// which way the generated pieces face, found by looking at them: 1 means the piece faces left as generated
const LEFT = { "coi-quay": 1, "coi-mat": 1, "khach-la": 0, "chu-ba": 1, "chu-ba-mat": 1, "tuan-vui": 1, "tuan-mat-cuoi": 1, "gai-may": 1, "ban-may": 1 };
// where each body's neck is, for pasting the shared head (measured in episode 1)
const HEAD = { "pg-than-dung": [0.501, 0.435, 1.034], "pg-than-a": [0.472, 0.444, 0.935], "pg-than-b": [0.498, 0.446, 0.675], "pg-than-c": [0.47, 0.449, 0.983] };
const POSES = ["pg-than-a", "pg-than-b", "pg-than-c", "pg-than-b"];

const wide = (name, height) => (height * L[name].w) / L[name].h;
// a real-life piece facing `dir` (1 right, -1 left)
const face = (name, x, y, height, dir, opts = {}) => P(name, x, y, wide(name, height), { ...opts, flip: (LEFT[name.slice(3)] === 1) === (dir > 0) ? 1 : 0 });
const durOf = (label) => window.CUT.find((c) => c.label === label).lines.reduce((sum, l) => sum + l.dur, 0);
const firstLine = (label) => window.CUT.find((c) => c.label === label).lines[0].dur;
const lineDur = (label, n) => window.CUT.find((c) => c.label === label).lines[n].dur;
const dim = (a) => { out.save(); out.fillStyle = `rgba(20,22,28,${a})`; out.fillRect(0, 0, 1080, 1920); out.restore(); };
// whatever fn draws, out of focus: the backdrop behind a close-up
const soft = (px, fn) => { out.save(); out.filter = `blur(${px}px)`; fn(); out.restore(); };
// a face filling the frame, looking `dir`, over `back` out of focus
const closeUp = (name, t, dir, back, { x = 540, y = 1960, height = 1440 } = {}) => {
  soft(14, back); dim(0.25);
  view(540, 960 - 6 * t, 1.02 + 0.025 * t, () => face(name, x, y, height, dir));
};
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
const me = (body, mood, x, y, height, opts) => avatar(body, `pg-dau-${mood}`, x, y, wide(body, height), HEAD[body], opts);
// Vô Đối dancing in the lobby on the beat
const dance = (x, y, height, mood = "ngau") => {
  const b = beats(window.NOW, BPM);
  me(POSES[Math.floor(b) % 4], mood, x, y - 24 * Math.abs(Math.sin(Math.PI * b)), height);
};

const SCENES = [
  // frame 0: a stranger's shouting face, then how packed the room is
  { shots: ["mo"], draw(ts) {
    if (ts < 1.05) view(470, 1010, 1.75 + 0.05 * ts, () => { soft(8, () => crowd(ts)); face("pg-khach-la", 430, 1760, 980, 1, { rot: 0.012 * Math.sin(ts * 26) }); });
    else view(540, 1000, 1.0 + 0.03 * (ts - 1.05), () => { crowd(ts); face("pg-khach-la", 300, 1760, 820, 1); });
    premise();
  } },
  // the crowd; the one they look for; the two friends keep playing, and no seat is left
  { shots: ["ai"], draw(ts) {
    const d = durOf("ai"), it = d * 0.5, full = d * 0.68;
    if (ts < it) view(330 + 420 * (ts / it), 1080, 1.6, () => crowd(ts));
    else if (ts < full) closeUp("pg-coi-mat", ts - it, -1, () => crowd(ts));
    else {
      const t = ts - full, girl = t < 0.8;
      view(girl ? 430 : 640, 1230, 1.35 + 0.04 * t, () => { crowd(ts); dim(0.35); face(girl ? "pg-gai-may" : "pg-ban-may", girl ? 500 : 560, 1660, 700, girl ? -1 : 1); });
      tag("20 MÁY: KÍN CHỖ", 230, 520, 0.03, pop(0.1, t), 66);
    }
    premise();
  } },
  // chú Ba, overrun; from the PC on the counter back to the boy behind it
  { shots: ["quay"], draw(ts, i, u, line, v) {
    if (line === 0) view(540, 1150, 1.45 + 0.03 * ts, () => { soft(7, () => crowd(ts)); dim(0.2); face("pg-chu-ba", 540 + 10 * Math.sin(ts * 9), 1760, 940, ts % 1.1 < 0.55 ? 1 : -1); });
    else { const k = sm(0.5, 1.7, v); view(500 + 40 * k, 1180, 2.1 - 1.0 * k, () => counter(ts)); }
    premise();
  } },
  // the change, a win, the change, a win: grey counter against the neon lobby
  { shots: ["danh"], draw(ts) {
    const play = (ts > 0.95 && ts < 1.8) || ts > 2.5;
    if (!play) view(ts < 1 ? 560 : 700, ts < 1 ? 1330 : 1150, ts < 1 ? 2.0 : 1.8, () => counter(ts));
    else {
      const wins = ts < 1.8 ? 1 : Math.min(29, 2 + Math.floor((ts - 2.5) * 18));
      plate("pl-sanh", ts, 4);
      dance(540, 1290, 680);
      glowText(`THẮNG ${wins}`, 540, 500, 130, NEON.gold, { k: pop(ts < 1.8 ? 0.95 : 2.5, ts, 0.3) });
    }
    premise();
  } },
  // the player who is about to win orders a drink from him; then loses to him
  { shots: ["khach"], draw(ts, i, u, line, v) {
    const boast = firstLine("khach") * 0.42, won = firstLine("khach") + lineDur("khach", 1) * 0.62;
    if (u < boast) view(540, 1250, 1.05 + 0.03 * ts, () => { counter(ts, 760); face("pg-khach-la", 230, 1760, 860, 1); });
    else if (line === 0) view(470, 1010, 1.75 + 0.05 * (u - boast), () => { soft(8, () => crowd(ts)); face("pg-khach-la", 430, 1760, 980, 1, { rot: 0.012 * Math.sin(ts * 20) }); });
    else if (u < won) view(790, 1120, 1.9 + 0.04 * v, () => counter(ts));
    else {
      const t = u - won, fall = sm(0.3, 0.9, t);
      plate("pl-sanh", ts, 4);
      dance(320, 1290, 600, "vui");
      P("pg-khach", 800 - 170 * fall, 1290 + 40 * fall, wide("pg-khach", 480), { shadow: 0, rot: 1.35 * fall });
      badge(79, NICK, 320, 600, 1.0); badge(61, "Rồng_Đen", 790, 720, 1.0);
      glowText("VÔ ĐỐI THẮNG", 540, 480, 100, NEON.gold, { k: pop(0.7, t) });
    }
    premise();
  } },
  // his face, then how small he is in the room that is looking for him
  { shots: ["nghia"], draw(ts) {
    const turn = durOf("nghia") * 0.6;
    if (ts < turn) closeUp("pg-coi-mat", ts, -1, () => crowd(ts));
    else { const t = ts - turn; view(540 + 150 * (1 - sm(0, 1.6, t)), 1200, 1.7 - 0.7 * sm(0, 1.6, t), () => { crowd(ts); dim(0.2); face("pg-coi-quay", 700, 1690, 560, -1); }); }
    premise();
  } },
  // chú Ba looks at his full cafe, and smiles
  { shots: ["ba"], draw(ts, i, u, line, v) {
    if (line === 0) view(500 + 40 * ts, 1100, 1.2 - 0.03 * ts, () => { crowd(ts); dim(0.15); face("pg-chu-ba", 300, 1800, 900, 1); });
    else closeUp("pg-chu-ba-mat", v, 1, () => crowd(ts));
    premise();
  } },
  // one win from the top, and who asks for the match: then Tuấn strolls in, and he is smiling
  { shots: ["kết"], draw(ts, i, u, line, v) {
    const first = firstLine("kết"), said = durOf("kết"), grin = lineDur("kết", 1) * 0.5;
    if (line === 0) {
      plate("pl-sanh", ts, 4);
      dance(290, 1300, 560);
      P("pg-king", 790, 1300, wide("pg-king", 600) * pop(first * 0.55, u), { shadow: 0, rot: 0.04 * Math.sin(ts * 5) });
      badge(79, NICK, 290, 690, 1.0);
      if (u > first * 0.55) { badge(20, "KingDance", 790, 690, 1.0); glowText("VS", 540, 900, 110, NEON.pink, { k: pop(first * 0.6, u) }); }
      glowText("TRẬN NÀY: TOP 1", 540, 1640, 84, NEON.gold, { k: pop(0.5, u) });
    } else if (v < grin || u > said + 0.7) {
      const walk = sm(0, 1.1, v);
      view(540, 1200, 1.08, () => {
        cafe(ts);
        face("pg-tuan-vui", -60 + 330 * walk, 1720 - (walk < 1 ? 14 * Math.abs(Math.sin(v * 9)) : 0), 860, 1);
        face("pg-coi-quay", 790, 1690, 720, -1);
      });
    } else closeUp("pg-tuan-mat-cuoi", v - grin, 1, () => cafe(ts));
    premise();
    tag("TẬP 30 · TOP 1", 270, 1590, -0.03, pop(said + 1.0, u), 62);
  } },
];

start({ plates: PLATES, cuts: CUTS, scenes: SCENES, card: ["Tập 29 · Lv 79", "VÔ ĐỐI", ""] });
