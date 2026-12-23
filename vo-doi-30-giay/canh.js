// The scenes of Vô Đối, episode 30 (Lv 80), "Top 1". The engine is giay/may.js; the layers are listed in anh.js.
// Real life is grey paper, the game is flat. The match is the final's stage of episode 20 with the HUD; the peak repeats
// the first shot of episode 1. The shutter coming down on the four friends and chú Ba's notice are drawn by code. Tuấn
// smiles throughout, except in the sepia classroom of episode 1; the camera (view in may.js) cuts to faces. The last
// frame, the four at the closed shutter, is the first frame of episode 31: change FOUR in both canh.js files.
const BPM = 128; // keep in step with PIECES.dance.bpm in giay/nhac.js: the HUD follows the music's beat grid
const NICK = "x_VôĐối_x";
const PLATES = ["pl-quan-net", "pl-san-khau", "pl-lop-hoc"];
const CUTS = ["pg-dau-vui", "pg-dau-ngau", "pg-than-dung", "pg-than-a", "pg-than-b", "pg-than-c", "pg-than-sao", "pg-king",
  "pg-tuan-may", "pg-tuan-vui", "pg-tuan-mat-cuoi", "pg-tuan-dung", "pg-coi-may-cuoi", "pg-coi-mat", "pg-coi-so", "pg-chu-ba", "pg-bon-ban"];
// which way the generated pieces face, found by looking at them: 1 means the piece faces left as generated
const LEFT = { "tuan-may": 0, "tuan-vui": 1, "tuan-mat-cuoi": 1, "tuan-dung": 0, "coi-may-cuoi": 1, "coi-mat": 1, "coi-so": 1, "chu-ba": 1 };
// where each body's neck is, for pasting the shared head (measured in episode 1)
const HEAD = { "pg-than-dung": [0.501, 0.435, 1.034], "pg-than-a": [0.472, 0.444, 0.935], "pg-than-b": [0.498, 0.446, 0.675], "pg-than-c": [0.47, 0.449, 0.983], "pg-than-sao": [0.494, 0.42, 0.79] };
const POSES = ["pg-than-a", "pg-than-b", "pg-than-c", "pg-than-b"];

const wide = (name, height) => (height * L[name].w) / L[name].h;
const me = (body, mood, x, y, height, opts) => avatar(body, `pg-dau-${mood}`, x, y, wide(body, height), HEAD[body], opts);
function push(t, k0, rate, cx, cy, fn) {
  const k = k0 + rate * t;
  out.save(); out.translate(cx, cy); out.scale(k, k); out.translate(-cx, -cy); fn(); out.restore();
}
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
// the two of them at two PCs, back to back, both smiling
const row = (ts) => {
  cafe(ts);
  face("pg-tuan-may", 275, 1660, 580, 1);
  face("pg-coi-may-cuoi", 815, 1660, 560, -1);
};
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
  P("pg-king", 790, 1300 - up(0.3, 22), wide("pg-king", 600), { shadow: 0, rot: b < 0 ? 0 : 0.05 * Math.sin(ts * 2.7) });
  badge(79, NICK, 300, 640, 1.0);
  badge(20, "KingDance", 790, 640, 1.0);
}
// chú Ba's handwritten notice, centred at (x, y), `w` wide
function notice(x, y, w) {
  const h = w * 0.74, u = w / 100;
  out.save(); out.translate(x, y); out.rotate(-0.025);
  out.shadowColor = "rgba(0,0,0,.45)"; out.shadowBlur = 3 * u; out.shadowOffsetY = u;
  out.fillStyle = "#f6efdc"; out.fillRect(-w / 2, -h / 2, w, h);
  out.shadowColor = "transparent";
  out.fillStyle = "rgba(200,190,150,.85)";
  for (const s of [-1, 1]) { out.save(); out.translate(s * w * 0.44, -h * 0.46); out.rotate(s * 0.7); out.fillRect(-7 * u, -2.5 * u, 14 * u, 5 * u); out.restore(); }
  out.textAlign = "center"; out.fillStyle = "#23262d";
  out.font = `800 ${11 * u}px ${UI_FONT}`; out.fillText("THÔNG BÁO", 0, -h * 0.22);
  out.fillStyle = "#a32626"; out.font = `800 ${10.5 * u}px ${UI_FONT}`; out.fillText("HẾT HÈ NÀY", 0, h * 0.06);
  out.fillText("QUÁN NGHỈ HẲN", 0, h * 0.3);
  out.restore();
}
// the series premise, for a viewer who has not seen the earlier episodes
const premise = () => {
  out.save();
  out.fillStyle = "rgba(20,22,28,.8)"; out.fillRect(0, 200, 1080, 150);
  out.fillStyle = "#fbf3df"; out.textAlign = "center"; out.font = `800 50px ${UI_FONT}`;
  out.fillText("Ở lớp, tôi là thằng Còi.", 540, 262);
  out.fillText("Trong game, tôi là Vô Đối, top server.", 540, 325);
  out.restore();
};

const FANS = ["Ngọc_Trinh_9x", "boy_lanh_lung", "Sói_Ca", "Mèo_Mun", "Bé_Heo", "Kute_Gái"];
const CHEERS = ["VÔ ĐỐI!!!", "thần tượng ơi", "a ơi kb đi", "top 1 server nè", "đỉnh quá trời", "cho xin chữ ký"];

// the cafe's roller shutter coming down over the frame to `y`, chú Ba's notice taped on it, a line of light under it
function shutter(y) {
  if (y <= 0) return;
  out.save();
  out.beginPath(); out.rect(0, 0, 1080, y); out.clip();
  for (let k = 0; k * 58 < y + 58; k++) {
    const top = y - (k + 1) * 58;
    out.fillStyle = k % 2 ? "#4d535d" : "#474d57"; out.fillRect(0, top, 1080, 58);
    out.fillStyle = "rgba(0,0,0,.35)"; out.fillRect(0, top + 50, 1080, 8);
    out.fillStyle = "rgba(255,255,255,.08)"; out.fillRect(0, top, 1080, 5);
  }
  notice(540, y - 775, 470);
  out.restore();
  out.fillStyle = "#23262c"; out.fillRect(0, y - 26, 1080, 30);
}

// the four friends from behind, at chú Ba's closed shutter
const FOUR = { x: 540, y: 1740, w: 900 };
const outside = (ts, y = 1500) => { cafe(ts); shutter(y); dim(0.18); };

const SCENES = [
  // frame 0: Tuấn's grin, then the two PCs
  { shots: ["mo"], draw(ts) {
    if (ts < 1.35) closeUp("pg-tuan-mat-cuoi", ts, 1, () => cafe(ts));
    else {
      view(540, 1250, 1.0 + 0.04 * (ts - 1.35), () => row(ts));
      tag("THẮNG = TOP 1 SERVER", 130, 600, -0.04, pop(1.45, ts), 62);
    }
    premise();
  } },
  // who he was to Minh, in episode 1; who he is tonight
  { shots: ["ai"], draw(ts) {
    const now = durOf("ai") * 0.4;
    if (ts < now) {
      out.save(); out.filter = "sepia(0.8) contrast(0.9) brightness(0.85)";
      view(540, 1200, 1.08 + 0.03 * ts, () => { plate("pl-lop-hoc", ts, 5); face("pg-tuan-dung", 300, 1700, 860, 1); face("pg-coi-so", 800, 1710, 620, -1); });
      out.restore();
    } else view(430 + 60 * (ts - now), 1200, 1.5 - 0.12 * (ts - now), () => row(ts));
    premise();
  } },
  // he listens; then the match, on the beat: KingDance hits PERFECT as often as Vô Đối
  { shots: ["nhay", "thang"], flat: true, draw(ts, i, u) {
    const LISTEN = 1.5;
    if (i === 0 && ts < LISTEN) {
      const bob = 9 * Math.abs(Math.sin(Math.PI * beats(window.NOW, BPM)));
      view(270, 1180, 1.75 + 0.04 * ts, () => { soft(6, () => cafe(ts)); face("pg-tuan-may", 275, 1660 + bob, 580, 1); });
      premise();
      return;
    }
    const now = window.NOW, from = barAfter(now - ts + LISTEN), b = beats(now, BPM) - beats(from, BPM);
    if (i === 0) {
      // four beats on each dancer, then both
      const [x, k] = b >= 0 && b < 4 ? [720, 1.5] : b >= 4 && b < 6 ? [360, 1.5] : [540, 1];
      view(x, 1000, k, () => stage(ts, b));
      const { since } = hud(now, BPM, from);
      if (k === 1 && b >= 0 && since < 0.9) {
        const p = pop(0, since, 0.3) * (since > 0.6 ? 1 - (since - 0.6) / 0.3 : 1);
        glowText("PERFECT", 300, 540, 62, NEON.cyan, { k: p });
        glowText("PERFECT", 790, 540, 62, NEON.gold, { k: p });
      }
      const f = Math.min(1, ts / 6.5);
      if (k === 1) { out.save(); out.translate(0, 280); scores([[NICK, 0.1 + 0.8 * f, NEON.cyan, 90], ["KingDance", 0.1 + 0.79 * f, NEON.gold, 145]]); out.restore(); }
    } else {
      stage(ts, b);
      dim(0.35);
      glowText("HƠN 1 MŨI TÊN", 540, 900, 110, NEON.cyan, { k: pop(0.3, u) });
    }
    premise();
  } },
  // the peak: the first shot of episode 1
  { shots: ["dinh"], flat: true, draw(ts) {
    push(ts, 1.06, -0.012, 540, 1000, () => {
      plate("pl-san-khau", ts, 5);
      spot(200, NEON.pink, ts, 0.3); spot(540, NEON.gold, ts + 1, 0.3); spot(880, NEON.cyan, ts, 0.3);
      me("pg-than-sao", "ngau", 540, 1290 + 10 * Math.sin(ts * 5), 640);
      badge(80, NICK, 540, 610);
    });
    confetti(ts, [NEON.pink, NEON.cyan, NEON.gold, NEON.white]);
    chat(Array.from({ length: 16 }, (_, k) => [k * 0.32 - 1, FANS[k % FANS.length], CHEERS[k % CHEERS.length]]), ts, 40, 370, 1000, 2);
    glowText("TOP 1 SERVER", 540, 1530, 96, NEON.gold, { k: pop(0.4, ts) });
    premise();
  } },
  // his own name, from a smiling Tuấn; Minh's face as he hears it; the two of them
  { shots: ["ten"], draw(ts, i, u, line, v) {
    if (line === 0) closeUp("pg-tuan-mat-cuoi", v, 1, () => cafe(ts));
    else if (u < durOf("ten") - 0.1) closeUp("pg-coi-mat", v, -1, () => cafe(ts));
    else view(540, 1200, 1.08, () => { cafe(ts); face("pg-coi-may-cuoi", 740, 1660, 600, -1); face("pg-tuan-vui", 250, 1730, 860, 1); });
    premise();
  } },
  // three are enough: along their backs, then the four of them
  { shots: ["nghia"], draw(ts) {
    const wideAt = durOf("nghia") * 0.55, four = () => { cafe(ts); P("pg-bon-ban", 540, 1690, 1000); };
    if (ts < wideAt) view(300 + 420 * (ts / wideAt), 1100, 1.8, four);
    else {
      view(540, 1200, 1.12 - 0.04 * (ts - wideAt), four);
      tag("BA ĐỨA LÀ ĐỦ", 240, 540, -0.03, pop(wideAt + 0.2, ts), 72);
    }
    premise();
  } },
  // chú Ba closes; outside, the shutter falls behind them, Tuấn's promise, and the picture episode 31 opens on
  { shots: ["kết"], draw(ts, i, u, line, v) {
    const said = durOf("kết"), FALL = 1.0;
    if (line === 0) view(540, 1200, 1.12 + 0.03 * ts, () => { cafe(ts); dim(0.15); face("pg-chu-ba", 540, 1740, 860, -1); });
    else if (line === 1 && v > FALL) closeUp("pg-tuan-mat-cuoi", v - FALL, 1, () => outside(ts));
    else {
      const t = line === 1 ? 0 : v, k = 1 + 0.12 * (1 - sm(0, 3, t));
      view(540, 900, line === 1 ? 1 : k, () => { outside(ts, line === 1 ? 1500 * sm(0, FALL * 0.7, v) : 1500); P("pg-bon-ban", FOUR.x, FOUR.y, FOUR.w); });
    }
    premise();
    tag("TẬP 31 · SERVER TRỐNG", 130, 1590, -0.03, pop(said + 1.6, u), 58);
  } },
];

start({ plates: PLATES, cuts: CUTS, scenes: SCENES, card: ["Tập 30 · Lv 80", "VÔ ĐỐI", ""] });
