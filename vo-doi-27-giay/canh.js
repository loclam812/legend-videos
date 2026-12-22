// The scenes of Vô Đối, episode 27 (Lv 71), "Ngồi cạnh". The engine is giay/may.js; the layers are listed in anh.js.
// Real life only, in grey paper: the two PCs in a row of episode 16, HotGirl at the left one and Minh on the right, both
// facing left. She stands up facing him from the fifth shot. The whispers on her monitor, the muted speaker and the
// notice on the shutter are drawn by code. The premise strip of episode 26 stays at the top; the first tag does not pop in.
const NICK = "x_VôĐối_x";
const HOT = "HotGirl_9x";
const PLATES = ["pl-quan-net", "pl-ngo"];
const CUTS = ["pg-gai-may", "pg-gai-dung", "pg-coi-may", "pg-coi-may-nghi", "pg-coi-dung", "pg-tuan-cho", "pg-chu-ba", "pc-crt"];
// which way the generated pieces face, found by looking at them: 1 means the piece faces left as generated
const LEFT = { "gai-may": 1, "gai-dung": 1, "coi-may": 1, "coi-may-nghi": 1, "coi-dung": 1, "tuan-cho": 1, "chu-ba": 1 };
// the black screen inside pc-crt's visible box: [left, top, width, height] as fractions, measured on the image (episode 1)
const SCREEN = [0.108, 0.138, 0.79, 0.642];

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
const row = (ts, minh = "pg-coi-may-nghi") => {
  cafe(ts);
  face("pg-gai-may", 290, 1640, 560, -1);
  face(minh, 800, 1640, 580, -1);
};
// she has got up and stands facing him
const stood = (ts, minh = "pg-coi-may-nghi") => {
  cafe(ts);
  face("pg-gai-dung", 270, 1700, 800, 1);
  face(minh, 800, 1640, 580, -1);
};
// Minh's words in the alley of episode 23, in sepia
const alley = (ts) => {
  out.save(); out.filter = "sepia(0.75) contrast(0.9) brightness(0.85)";
  out.save(); out.translate(540, 960); out.scale(1.14, 1.14); out.translate(-540, -960); plate("pl-ngo", ts, 9); out.restore();
  out.save(); out.fillStyle = "#16181c"; out.fillRect(0, 1500, 1080, 420); out.restore();
  face("pg-tuan-cho", 300, 1700, 800, 1);
  face("pg-coi-dung", 780, 1700, 720, -1);
  out.restore();
};
// her monitor, close, with the whisper window to Vô Đối: rows of [at, who, text]
function whisper(ts, rows) {
  const k = 1 + 0.02 * ts;
  out.save(); out.translate(540, 900); out.scale(k, k); out.translate(-540, -900);
  cafe(ts);
  const w = 900, h = tall("pc-crt", w), x0 = 540 - w / 2, top = 1350 - h;
  P("pc-crt", 540, 1350, w);
  const [sx, sy, sw, sh] = [x0 + SCREEN[0] * w, top + SCREEN[1] * h, SCREEN[2] * w, SCREEN[3] * h];
  out.save(); out.beginPath(); out.rect(sx, sy, sw, sh); out.clip();
  const g = out.createLinearGradient(sx, sy, sx, sy + sh); g.addColorStop(0, "#3a137a"); g.addColorStop(1, "#0d3a6b");
  out.fillStyle = g; out.fillRect(sx, sy, sw, sh);
  out.fillStyle = "rgba(255,236,246,.96)"; out.strokeStyle = NEON.pink; out.lineWidth = 5;
  out.beginPath(); out.roundRect(sx + sw * 0.06, sy + sh * 0.1, sw * 0.88, sh * 0.8, 24); out.fill(); out.stroke();
  out.textAlign = "left"; out.fillStyle = "#b0306f"; out.font = `800 46px ${UI_FONT}`;
  out.fillText(`♥ ${NICK}`, sx + sw * 0.12, sy + sh * 0.25);
  rows.forEach(([at, who, text], n) => {
    if (ts < at) return;
    out.save(); out.globalAlpha = Math.min(1, (ts - at) / 0.15);
    const y = sy + sh * (0.48 + 0.23 * n);
    out.fillStyle = who === HOT ? "#b0306f" : "#7a5a00"; out.font = `700 42px ${UI_FONT}`; out.fillText(`${who}:`, sx + sw * 0.12, y);
    out.fillStyle = "#3a2433"; out.font = `800 72px ${UI_FONT}`; out.fillText(text, sx + sw * 0.62, y + 6);
    out.restore();
  });
  out.restore();
  out.restore();
}
// a speaker with a red cross
function muted(x, y, k) {
  if (k <= 0) return;
  out.save(); out.translate(x, y); out.scale(k, k); out.rotate(-0.05);
  out.fillStyle = "#f4ecd8"; out.strokeStyle = "#16181c"; out.lineWidth = 7; out.lineJoin = "round"; out.lineCap = "round";
  out.beginPath(); out.roundRect(-120, -85, 240, 170, 18); out.fill(); out.stroke();
  out.fillStyle = "#3b414c"; out.beginPath();
  out.moveTo(-85, -22); out.lineTo(-48, -22); out.lineTo(0, -58); out.lineTo(0, 58); out.lineTo(-48, 22); out.lineTo(-85, 22); out.closePath(); out.fill(); out.stroke();
  out.strokeStyle = "#c22f2f"; out.lineWidth = 14;
  out.beginPath(); out.moveTo(28, -30); out.lineTo(86, 30); out.moveTo(86, -30); out.lineTo(28, 30); out.stroke();
  out.restore();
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

const SCENES = [
  // frame 0: she asks about the ping of episode 16; Minh freezes
  { shots: ["mo"], draw(ts) {
    push(0, 1.12 + 0.03 * ts, 0, 600, 1350, () => stood(ts, "pg-coi-may"));
    tag("SAO MÁY EM LẠI KÊU?", 90, 620, -0.04, 1, 62);
    premise();
  } },
  // who is who, labelled over their heads
  { shots: ["ai"], draw(ts) {
    push(0, 1.0 + 0.02 * ts, 0, 540, 1350, () => row(ts, "pg-coi-may"));
    tag("ĐANG TÌM VÔ ĐỐI", 60, 860, -0.04, pop(0.3, ts), 52);
    tag("TÔI = VÔ ĐỐI", 600, 720, 0.04, pop(1.8, ts), 56);
    ring(880, 1130, 110, Math.min(1, Math.max(0, (ts - 1.8) / 0.5)));
    premise();
  } },
  // the test: one word on her screen, then the two of them, listening
  { shots: ["thu"], draw(ts, i, u, line) {
    if (line === 0) whisper(ts, [[1.6, HOT, "gg"]]);
    else {
      push(0, 1.15 + 0.05 * (u - firstLine("thu")), 0, 640, 1350, () => row(ts, "pg-coi-may"));
      tag("NGHE XEM CÓ KÊU KHÔNG", 90, 640, -0.04, pop(firstLine("thu") + 0.2, u), 56);
    }
    premise();
  } },
  // silence: he muted it long ago
  { shots: ["im"], draw(ts, i, u, line) {
    if (line === 0) {
      push(0, 1.35 + 0.03 * ts, 0, 820, 1350, () => row(ts));
      tag("IM LẶNG", 90, 620, -0.05, pop(0.2, ts), 64);
      muted(760, 760, pop(1.6, ts));
    } else {
      push(0, 1.2 + 0.02 * ts, 0, 400, 1350, () => row(ts));
      tag("CHẮC CHỊ NHẦM", 90, 640, -0.04, pop(firstLine("im") + 0.1, u), 62);
    }
    premise();
  } },
  // she gets up, he is safe; then his own words in the alley
  { shots: ["chon"], draw(ts, i, u, line, v) {
    if (line === 0) {
      push(0, 1.08 + 0.02 * ts, 0, 540, 1350, () => {
        cafe(ts);
        face("pg-gai-dung", 270 - 60 * sm(0, 1, Math.min(1, ts / 3)), 1700, 800, -1);
        face("pg-coi-may-nghi", 800, 1640, 580, -1);
      });
      tag("NGỒI IM LÀ XONG", 420, 640, 0.04, pop(1.2, ts), 60);
    } else if (v < window.CUT.find((c) => c.label === "chon").lines[1].dur * 0.6) {
      push(0, 1.05 + 0.03 * v, 0, 540, 1350, () => alley(ts));
      tag("CỨ LÀ CHÍNH MÌNH", 120, 640, -0.04, pop(0.5, v), 60);
    } else {
      push(0, 1.5 + 0.03 * v, 0, 860, 1300, () => stood(ts));
      tag("SAO CÒN TRỐN?", 90, 620, -0.04, pop(window.CUT.find((c) => c.label === "chon").lines[1].dur * 0.6 + 0.2, v), 64);
    }
    premise();
  } },
  // two keys; then the answer on her screen
  { shots: ["go"], draw(ts) {
    const cut = firstLine("go") + 0.3;
    if (ts < cut) {
      push(0, 1.55 + 0.05 * ts, 0, 740, 1330, () => stood(ts));
      tag("TÁCH.", 160, 640, -0.05, pop(0.5, ts), 70);
      tag("TÁCH.", 480, 740, 0.05, pop(0.85, ts), 70);
    } else whisper(ts - cut, [[0, HOT, "gg"], [0.25, NICK, "gg"]]);
    premise();
  } },
  // she apologises to the boy, and asks his name
  { shots: ["xin"], draw(ts, i, u, line) {
    const lines = window.CUT.find((c) => c.label === "xin").lines, name = lines[0].dur + lines[1].dur;
    if (line < 2) {
      push(0, 1.12 + 0.02 * ts, 0, 420, 1300, () => stood(ts));
      if (line === 0) tag("CHỊ XIN LỖI", 420, 640, 0.04, pop(lines[0].dur * 0.75, ts), 64);
      else tag("NHÓC TÊN GÌ?", 420, 640, 0.04, pop(lines[0].dur + 0.1, u), 64);
    } else {
      push(0, 1.35 + 0.05 * (u - name), 0, 820, 1300, () => stood(ts));
      tag("MINH", 220, 640, -0.05, pop(name + 0.3, u), 84);
    }
    premise();
  } },
  // the secret kept; then chú Ba at the shutter with the notice, and the notice close
  { shots: ["kết"], draw(ts, i, u, line) {
    const said = durOf("kết"), first = firstLine("kết"), near = sm(0, 1, Math.min(1, Math.max(0, (u - said + 0.4) / 0.9)));
    if (line === 0) {
      push(0, 1.1 + 0.02 * ts, 0, 480, 1300, () => stood(ts));
      tag("KHÔNG NÓI AI ĐÂU", 420, 680, 0.04, pop(0.3, ts), 58);
    } else {
      cafe(ts);
      face("pg-coi-dung", 190, 1700, 700, 1);
      face("pg-chu-ba", 560, 1690, 780, 1);
      if (near > 0) dim(0.45 * near);
      notice(865 - 325 * near, 760 + 190 * near, 300 + 560 * near);
    }
    premise();
    tag("TẬP 28 · MÙA HÈ CUỐI", 150, 1590, -0.03, pop(said + 1.3, u), 58);
  } },
];

start({ plates: PLATES, cuts: CUTS, scenes: SCENES, card: ["Tập 27 · Lv 71", "VÔ ĐỐI", ""] });
