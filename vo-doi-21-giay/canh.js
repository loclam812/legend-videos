// The scenes of Vô Đối, episode 21 (Lv 65), "Mũi tên cuối". The engine is giay/may.js; the layers are listed in anh.js.
// Real life is grey paper; the game is flat. The two PCs of episode 19, round five on the stage, a sepia flash of the
// pass, the bills and Tuấn, then Minh's keyboard close with his hand (drawn by code: the model does not draw hands): the
// finger stops over the space bar, lifts off it, and the picture freezes. The first tag is on screen from frame 0.
const BPM = 128; // keep in step with PIECES.dance.bpm in giay/nhac.js: the HUD follows the music's beat grid
const NICK = "x_VôĐối_x";
const HOT = "HotGirl_9x";
const PLATES = ["pl-quan-net", "pl-benh-vien", "pl-san-khau"];
const CUTS = ["pg-dau-vui", "pg-dau-ngau", "pg-than-dung", "pg-than-a", "pg-than-b", "pg-than-c", "pg-king", "pg-king-a", "pg-king-b", "pg-king-c", "pg-tuan-choi", "pg-tuan-mat-cang", "pg-coi-mat-cang", "pg-gai-may", "pg-ban-may",
  "pg-tuan-canh", "pg-coi-may-nghi"];
// which way the generated pieces face, found by looking at them: 1 means the piece faces left as generated
const LEFT = { "tuan-choi": 0, "tuan-mat-cang": 1, "coi-mat-cang": 1, "gai-may": 1, "ban-may": 1, "tuan-canh": 1, "coi-may-nghi": 1 };
// where each body's neck is, for pasting the shared head (measured in episode 1)
const HEAD = { "pg-than-dung": [0.501, 0.435, 1.034], "pg-than-a": [0.472, 0.444, 0.935], "pg-than-b": [0.498, 0.446, 0.675], "pg-than-c": [0.47, 0.449, 0.983] };
const POSES = ["pg-than-a", "pg-than-b", "pg-than-a", "pg-than-b"];
const KING = ["pg-king-b", "pg-king-a", "pg-king-b", "pg-king-c"];

const wide = (name, height) => (height * L[name].w) / L[name].h;
const me = (body, mood, x, y, height, opts) => avatar(body, `pg-dau-${mood}`, x, y, wide(body, height), HEAD[body], opts);
function push(t, k0, rate, cx, cy, fn) {
  const k = k0 + rate * t;
  out.save(); out.translate(cx, cy); out.scale(k, k); out.translate(-cx, -cy); fn(); out.restore();
}
// a real-life piece facing `dir` (1 right, -1 left)
const face = (name, x, y, height, dir, opts = {}) => P(name, x, y, wide(name, height), { ...opts, flip: (LEFT[name.slice(3)] === 1) === (dir > 0) ? 1 : 0 });
// KingDance at beat `b`: a new pose on every beat, standing with his arms crossed only before the music starts
const king = (b, x, y, height, opts = {}) => { const n = b < 0 ? "pg-king" : KING[Math.floor(b) % 4]; P(n, x, y - (b < 0 ? 0 : 0.04 * height * Math.abs(Math.sin(Math.PI * b))), wide(n, height), { shadow: 0, ...opts }); };
const durOf = (label) => window.CUT.find((c) => c.label === label).lines.reduce((sum, l) => sum + l.dur, 0);
const firstLine = (label) => window.CUT.find((c) => c.label === label).lines[0].dur;
const dim = (a) => { out.save(); out.fillStyle = `rgba(20,22,28,${a})`; out.fillRect(0, 0, 1080, 1920); out.restore(); };
// drawn enlarged: the plate came back on a sheet of paper with a pale border
const cafe = (ts) => {
  out.save(); out.translate(540, 960); out.scale(1.14, 1.14); out.translate(-540, -960); plate("pl-quan-net", ts, 9); out.restore();
  out.save(); out.fillStyle = "#16181c"; out.fillRect(0, 1500, 1080, 420); out.restore();
};
// the two PCs of episode 19: Tuấn on his stool turned round towards Minh, Minh at his PC looking at the keys
const row = (ts) => {
  cafe(ts);
  face("pg-tuan-canh", 320, 1660, 640, 1);
  face("pg-coi-may-nghi", 800, 1640, 580, -1);
};
// both boys playing, their PCs back to back, so both faces show
const play = (ts) => {
  cafe(ts);
  face("pg-tuan-choi", 270, 1650, 640, 1);
  face("pg-coi-may-nghi", 830, 1640, 580, -1);
};
// a face close up, the cafe out of focus behind it: Tuấn looks right and Minh left, as they sit in play()
function close(name, ts, height = 1250) {
  out.save(); out.filter = "blur(14px) brightness(0.8)"; out.translate(540, 960); out.scale(1.5, 1.5); out.translate(-540, -960); plate("pl-quan-net", ts, 9); out.restore();
  push(ts, 1, 0.03, 540, 1200, () => face(name, name.startsWith("pg-tuan") ? 520 : 560, 1930, height, name.startsWith("pg-tuan") ? 1 : -1));
}
function spot(x, color, t, alpha = 0.18) {
  out.save(); out.globalAlpha = alpha; out.fillStyle = color; out.globalCompositeOperation = "lighter";
  const sway = 120 * Math.sin(t * 1.3 + x);
  out.beginPath(); out.moveTo(x - 40, 0); out.lineTo(x + 40, 0); out.lineTo(540 + sway + 260, 1300); out.lineTo(540 + sway - 260, 1300); out.closePath(); out.fill();
  out.restore();
}
// the dance starts on the first bar line after the scene begins, so its taps land on the music
const barAfter = (t) => (Math.ceil(beats(t, BPM) / 4) * 4 * 60) / BPM;
const scores = (rows) => rows.forEach(([who, f, c, y]) => {
  out.save(); out.fillStyle = "rgba(10,8,30,.75)"; out.fillRect(60, y, 960, 44); out.fillStyle = c; out.fillRect(60, y, 960 * f, 44); out.restore();
  glowText(who, 80, y + 32, 30, NEON.white, { align: "left" });
});
// the final on the stage: Vô Đối on the left, KingDance on the right, both dancing on the beat
function stage(ts, b) {
  plate("pl-san-khau", ts, 7);
  spot(250, NEON.cyan, ts, 0.25); spot(830, NEON.gold, ts, 0.25);
  const up = (phase, h) => (b < 0 ? 0 : h * Math.abs(Math.sin(Math.PI * (b + phase))));
  me(b < 0 ? "pg-than-dung" : POSES[Math.floor(b) % 4], "ngau", 300, 1300 - up(0, 24), 560);
  king(b, 790, 1300, 600);
  badge(65, NICK, 300, 640, 1.0);
  badge(20, "KingDance", 790, 640, 1.0);
}
// one dancer alone on the stage, large
function solo(ts, b, mine, level) {
  plate("pl-san-khau", ts, 7);
  spot(250, mine ? NEON.cyan : NEON.gold, ts, 0.25); spot(830, mine ? NEON.cyan : NEON.gold, ts, 0.25);
  if (mine) me(b < 0 ? "pg-than-dung" : POSES[Math.floor(b) % 4], "ngau", 540, 1330 - (b < 0 ? 0 : 32 * Math.abs(Math.sin(Math.PI * b))), 800);
  else king(b, 540, 1330, 800);
  badge(mine ? level : 20, mine ? NICK : "KingDance", 540, 440, 1.1);
}
// the last arrow alone: one tile, the track, the pink hit zone and the gold marker at `p` (0 to 1)
function lastArrow(p, y = 760) {
  out.save();
  out.fillStyle = "rgba(18,10,42,.86)"; out.strokeStyle = NEON.cyan; out.lineWidth = 4;
  out.beginPath(); out.roundRect(60, y - 150, 960, 300, 28); out.fill(); out.stroke();
  out.fillStyle = NEON.cyan; out.shadowColor = NEON.cyan; out.shadowBlur = 24;
  out.beginPath(); out.roundRect(160, y - 120, 120, 120, 20); out.fill();
  out.shadowBlur = 0; out.fillStyle = NEON.ink;
  out.beginPath(); out.moveTo(220, y - 100); out.lineTo(256, y - 60); out.lineTo(232, y - 60); out.lineTo(232, y - 22); out.lineTo(208, y - 22); out.lineTo(208, y - 60); out.lineTo(184, y - 60); out.closePath(); out.fill();
  const tx = 120, tw = 840, ty = y + 80, zone = 0.75;
  out.fillStyle = "rgba(255,255,255,.14)"; out.beginPath(); out.roundRect(tx, ty - 10, tw, 20, 10); out.fill();
  out.fillStyle = NEON.pink; out.shadowColor = NEON.pink; out.shadowBlur = 18; out.fillRect(tx + tw * zone - 16, ty - 26, 32, 52);
  out.fillStyle = NEON.gold; out.shadowColor = NEON.gold; out.beginPath(); out.arc(tx + tw * p, ty, 20, 0, 7); out.fill();
  out.restore();
}
// Minh's keyboard, close, seen as he sees it: his right hand rests on the keys from the bottom of the frame, the thumb on
// the space bar (lift 0) or raised off it (lift 1), trembling by `shiver`; the last arrow is on the screen beyond the
// keyboard (marker at `p`). Redrawn on 2026-12-24: the user saw that the hand came in from the screen's side, then that
// the space bar is pressed with the thumb, not the index finger.
const SPACE_TOP = 1160;
function keyboard(lift, shiver, p, pressed = false) {
  out.save();
  out.fillStyle = "#1b1d22"; out.fillRect(0, 0, 1080, 1920);
  lastArrow(p, 520);
  out.fillStyle = "#d9d2bf"; out.strokeStyle = "#2a2c31"; out.lineWidth = 6;
  out.beginPath(); out.roundRect(30, 760, 1020, 580, 30); out.fill(); out.stroke();
  for (let r = 0; r < 3; r++) for (let c = 0; c < 9; c++) {
    out.fillStyle = "#ece6d4"; out.beginPath(); out.roundRect(48 + c * 108 + (r % 2) * 26, 800 + r * 118, 92, 96, 12); out.fill(); out.stroke();
  }
  const sink = pressed ? 8 : 0;
  out.fillStyle = pressed ? "#cfc7b2" : "#ece6d4"; out.beginPath(); out.roundRect(230, SPACE_TOP + sink, 620, 110, 16); out.fill(); out.stroke();
  out.fillStyle = "#6b6f78"; out.font = `800 34px ${UI_FONT}`; out.textAlign = "center"; out.fillText("SPACE", 350, SPACE_TOP + sink + 68);
  // a finger lying along its own axis: tip at the top, open at the base, where it runs into the back of the hand
  const finger = (x, y, deg, length, w, nail = true) => {
    out.save(); out.translate(x, y); out.rotate((deg * Math.PI) / 180);
    out.beginPath(); out.moveTo(-w / 2 - 4, 0); out.lineTo(-w / 2, -length + w / 2); out.arc(0, -length + w / 2, w / 2, Math.PI, 0); out.lineTo(w / 2 + 4, 0); out.fill(); out.stroke();
    if (nail) {
      out.save(); out.fillStyle = "#f3e2d6"; out.lineWidth = 4; out.beginPath(); out.roundRect(-w * 0.29, -length + 13, w * 0.58, w * 0.72, w * 0.26); out.fill(); out.stroke(); out.restore();
      out.save(); out.lineWidth = 4; out.beginPath(); out.moveTo(-w * 0.25, -length * 0.52); out.quadraticCurveTo(0, -length * 0.52 + 10, w * 0.25, -length * 0.52); out.stroke(); out.restore();
    }
    out.restore();
  };
  const thumb = [-40 - 17 * lift, 350 + 22 * lift, 104 + 6 * lift];
  out.translate(shiver, 0);
  // shadows first; the thumb's falls away from it as it leaves the key
  out.save(); out.globalAlpha = 0.25; out.fillStyle = "#000"; out.strokeStyle = "rgba(0,0,0,0)";
  finger(738 + 26 * lift, 1512 + 44 * lift, ...thumb, false);
  [[672, 1420, -7, 400], [756, 1395, -1, 440], [840, 1405, 5, 415], [916, 1440, 12, 350]].forEach(([x, y, deg, length]) => finger(x + 14, y + 14, deg, length, 84, false));
  out.restore();
  out.fillStyle = "#e4cbb9";
  out.beginPath(); out.moveTo(650, 2000); out.bezierCurveTo(668, 1800, 612, 1640, 628, 1420); out.bezierCurveTo(660, 1360, 900, 1350, 962, 1430); out.bezierCurveTo(1000, 1620, 948, 1800, 966, 2000); out.closePath(); out.fill(); out.stroke();
  [[672, 1420, -7, 400], [756, 1395, -1, 440], [840, 1405, 5, 415], [916, 1440, 12, 350]].forEach(([x, y, deg, length]) => finger(x, y, deg, length, 84));
  finger(738, 1512, ...thumb);
  // the skin over the fingers' and the thumb's bases, so no line shows where they meet the hand
  out.beginPath(); out.moveTo(650, 1560); out.bezierCurveTo(668, 1440, 920, 1430, 945, 1500); out.lineTo(945, 1700); out.lineTo(660, 1700); out.closePath(); out.fill();
  out.restore();
}
// what comes back to him: the pass of episode 17 and the bills of episode 18, drawn as before, on dark paper
function pass(x, y) {
  out.save(); out.translate(x, y); out.rotate(0.08); out.scale(1.6, 1.6);
  out.fillStyle = "#ece8dd"; out.strokeStyle = "#2a2c31"; out.lineWidth = 5;
  out.beginPath(); out.roundRect(-210, -150, 420, 300, 18); out.fill(); out.stroke();
  out.fillStyle = "#5d6f86"; out.fillRect(-210, -150, 420, 64);
  out.fillStyle = "#ece8dd"; out.font = `900 34px ${UI_FONT}`; out.textAlign = "center"; out.fillText("BỆNH VIỆN", 0, -106);
  out.fillStyle = "#2a2c31"; out.font = `900 30px ${UI_FONT}`; out.fillText("THẺ NGƯỜI NHÀ", 0, -42);
  out.fillText("BỆNH NHÂN", 0, -6);
  out.font = `700 26px ${UI_FONT}`; out.fillText("Khoa Nội · Giường 12", 0, 40);
  out.restore();
}
function bill(x, y, rot) {
  out.save(); out.translate(x, y); out.rotate(rot); out.scale(2.2, 2.2);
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
function sepia(fn) {
  out.save(); out.filter = "sepia(0.75) contrast(0.9) brightness(0.85)"; fn(); out.restore();
  const g = out.createRadialGradient(540, 960, 400, 540, 960, 1150); g.addColorStop(0, "rgba(20,14,8,0)"); g.addColorStop(1, "rgba(20,14,8,.6)");
  out.save(); out.fillStyle = g; out.fillRect(0, 0, 1080, 1920); out.restore();
}
const ZONE = 0.75;

const SCENES = [
  // frame 0: the score, the prize and the two faces close; then Tuấn turned round on his stool; then Minh
  { shots: ["mo"], draw(ts, i, u, line) {
    const lines = window.CUT.find((c) => c.label === "mo").lines;
    if (line === 0) {
      plate("pl-san-khau", ts, 7);
      dim(0.35);
      push(0, 1 + 0.03 * ts, 0, 540, 1000, () => {
        P("pg-king", 800, 1980, wide("pg-king", 1250), { shadow: 0 });
        me("pg-than-dung", "ngau", 270, 1980, 1180);
      });
      glowText("2 - 2", 540, 400, 240, NEON.pink);
      glowText("5.000.000đ", 540, 560, 100, NEON.gold);
    } else if (line === 1) {
      view(300, 1300, 1.5 + 0.04 * ts, () => play(ts));
      tag("ĐÁNH HẾT SỨC", 90, 560, -0.05, pop(lines[0].dur + 0.1, u), 64);
    } else {
      view(830, 1300, 1.45 + 0.04 * ts, () => play(ts));
      tag("MÀY CŨNG THẾ", 380, 560, 0.04, pop(lines[0].dur + lines[1].dur + 0.3, u), 62);
    }
  } },
  // round five: Vô Đối just ahead; the one arrow left, filling the screen; Tuấn at his own
  { shots: ["h5"], flat: true, draw(ts) {
    const now = window.NOW, said = durOf("h5"), arrow = said * 0.45, tuan = said + 1.1;
    if (ts > tuan) { close("pg-tuan-mat-cang", ts - tuan); return; }
    if (ts > arrow) {
      plate("pl-san-khau", ts, 7); dim(0.6);
      push(ts - arrow, 1, 0.04, 540, 800, () => lastArrow(0.1 + 0.3 * Math.min(1, (ts - arrow) / (tuan - arrow)), 800));
      glowText("CÒN 1 MŨI TÊN", 540, 500, 100, NEON.gold, { k: pop(arrow, ts) });
      return;
    }
    solo(ts, beats(now, BPM), true, 65); // the shot is over before the next bar line, so he is already dancing
    glowText("HIỆP 5 · 2 - 2", 540, 290, 60, NEON.white);
    const p = Math.min(1, ts / arrow);
    scores([[NICK, 0.8 + 0.12 * p, NEON.cyan, 100], ["KingDance", 0.8 + 0.09 * p, NEON.gold, 160]]);
  } },
  // the whole server holding its breath: HotGirl at her PC, the boy in glasses at his, then the room chat flooding
  { shots: ["chat"], flat: true, draw(ts) {
    const now = window.NOW, b = beats(now, BPM) - beats(barAfter(now - ts), BPM), each = 0.95;
    if (ts < 2 * each) {
      const second = ts > each;
      out.save(); out.fillStyle = second ? "#23262d" : "#2c2630"; out.fillRect(0, 0, 1080, 1920); out.restore();
      push(ts % each, 1.05, 0.05, 700, 1000, () => face(second ? "pg-ban-may" : "pg-gai-may", 500, 1560, 1050, -1));
      badge(second ? 9 : 41, second ? "Mây_Trắng" : HOT, 540, 330, 1.2);
      return;
    }
    stage(ts, b);
    dim(0.35);
    const t = ts - 2 * each;
    glowText(`Đang xem: ${Math.floor(1450 + 140 * t).toLocaleString("vi-VN")}`, 540, 300, 60, NEON.gold);
    chat([[0, "Sói_Ca", "VÔ ĐỐI 1 MŨI NỮA!!!"], [0.25, "Mèo_Mun", "King cố lên!!!"], [0.5, HOT, "anh ơi!!!"], [0.75, "Rồng_Đỏ", "đừng hụt nhé"], [1.0, "Bé_Bông", "tim tôi =(("]], t, 40, 420, 1000, 5);
  } },
  // what he knows comes back in sepia: the pass and the bills, then Tuấn's own words
  { shots: ["nho"], draw(ts, i, u, line, v) {
    const first = firstLine("nho"), k = line === 0 ? (v < first / 2 ? 0 : 1) : 2;
    sepia(() => {
      out.save(); out.fillStyle = "#2b2d31"; out.fillRect(0, 0, 1080, 1920); out.restore();
      if (k === 0) { push(0, 1.14, 0, 540, 960, () => plate("pl-benh-vien", ts, 7)); pass(560, 620); }
      else if (k === 1) { bill(470, 820, -0.12); bill(610, 900, 0.1); bill(540, 990, -0.03); }
      else push(0, 1.5, 0, 330, 1300, () => row(ts));
    });
    tag(["GIƯỜNG 12", "5 TRIỆU", "KHÔNG ĐƯỢC NHƯỜNG"][k], 90, k === 2 ? 420 : 1180, -0.04, pop([0.1, first / 2 + 0.1, first + 0.1][k], u), 60);
  } },
  // the keyboard, close, in one scene so no sheet of paper slides between: the finger waits on the space bar; Minh's face;
  // the finger again, close; then it lifts off the key, his face as he decides, and the picture freezes just short of the zone
  { shots: ["dung", "kết"], draw(ts, i, u) {
    const shake = 3 * Math.sin(ts * 40);
    if (i === 0) {
      const first = firstLine("dung"), p = 0.5 + 0.14 * Math.min(1, ts / (durOf("dung") + 0.6));
      if (u < first) keyboard(0, shake, p);
      else if (u < first + 1.0) close("pg-coi-mat-cang", u - first);
      else view(560, 1230, 1.6, () => keyboard(0, shake, p));
      return;
    }
    const said = durOf("kết"), first = firstLine("kết");
    if (u > first && u < said + 0.5) { close("pg-coi-mat-cang", u - first + 1, 1400); return; }
    keyboard(sm(0, 1, Math.min(1, u / 1.1)), u < said ? 2 * Math.sin(u * 40) : 0, 0.64 + 0.08 * Math.min(1, u / said));
    if (u > said) { out.save(); out.globalAlpha = Math.min(0.35, (u - said) * 0.6); out.fillStyle = "#e8e8ea"; out.fillRect(0, 0, 1080, 1920); out.restore(); }
    if (u > said + 0.3) dim(0.25);
    tag("TẬP 22 · QUYẾT ĐỊNH", 160, 1590, -0.03, pop(said + 0.8, u), 58);
  } },
];

start({ plates: PLATES, cuts: CUTS, scenes: SCENES, card: ["Tập 21 · Lv 65", "VÔ ĐỐI", ""] });
