// The scenes of Vô Đối, episode 8 (Lv 40), "Cuộc hẹn". The engine is giay/may.js; the layers are listed in anh.js.
// Game scenes are flat (no paper grain) and draw the chat, the HUD and the badge by code; real life is grey paper.
// Minh walks past Tuấn to PC 9 and finds that Mây_Trắng is the boy in glasses, who calls him Vô Đối out loud.
const BPM = 128; // keep in step with PIECES.dance.bpm in giay/nhac.js: the HUD follows the music's beat grid
const NICK = "x_VôĐối_x";
const PLATES = ["pl-san-khau", "pl-quan-net"];
const CUTS = ["pg-dau-vui", "pg-dau-ngau", "pg-than-dung", "pg-than-a", "pg-than-b", "pg-than-c", "pg-may-trang", "pc-crt",
  "pg-tuan-canh", "pg-tuan-dung", "pg-coi-di", "pg-coi-dung", "pg-ban-may"];
// which way the generated pieces face, found by looking at them: 1 means the piece faces left as generated
const LEFT = { "tuan-canh": 1, "tuan-dung": 0, "coi-di": 0, "coi-dung": 0, "ban-may": 1 };
// where each body's neck is, for pasting the shared head (measured in episode 1)
const HEAD = { "pg-than-dung": [0.501, 0.435, 1.034], "pg-than-a": [0.472, 0.444, 0.935], "pg-than-b": [0.498, 0.446, 0.675], "pg-than-c": [0.47, 0.449, 0.983] };
const POSES = ["pg-than-a", "pg-than-b", "pg-than-c", "pg-than-b"];
// the black screen inside pc-crt's visible box: [left, top, width, height] as fractions, measured on the image (episode 1)
const SCREEN = [0.108, 0.138, 0.79, 0.642];

// pieces are sized by height: the poses are of different widths, and sized by width the arms-out pose came out small
const wide = (name, height) => (height * L[name].w) / L[name].h;
const me = (body, mood, x, y, height, opts) => avatar(body, `pg-dau-${mood}`, x, y, wide(body, height), HEAD[body], opts);
const bob = (t, speed = 3, h = 8) => h * Math.sin(t * speed);
function spot(x, color, t, alpha = 0.18) {
  out.save(); out.globalAlpha = alpha; out.fillStyle = color; out.globalCompositeOperation = "lighter";
  const sway = 120 * Math.sin(t * 1.3 + x);
  out.beginPath(); out.moveTo(x - 40, 0); out.lineTo(x + 40, 0); out.lineTo(540 + sway + 260, 1300); out.lineTo(540 + sway - 260, 1300); out.closePath(); out.fill();
  out.restore();
}
// the dance starts on the first bar line after the scene begins, so its taps land on the music
const barAfter = (t) => (Math.ceil(beats(t, BPM) / 4) * 4 * 60) / BPM;
// a slow push in on (cx, cy): scale k0 at t = 0, growing by `rate` a second
function push(t, k0, rate, cx, cy, fn) {
  const k = k0 + rate * t;
  out.save(); out.translate(cx, cy); out.scale(k, k); out.translate(-cx, -cy); fn(); out.restore();
}
// a real-life piece facing `dir` (1 right, -1 left)
const face = (name, x, y, height, dir, opts = {}) => P(name, x, y, wide(name, height), { ...opts, flip: (LEFT[name.slice(3)] === 1) === (dir > 0) ? 1 : 0 });
const durOf = (label) => window.CUT.find((c) => c.label === label).lines.reduce((sum, l) => sum + l.dur, 0);
// drawn enlarged: the plate came back on a sheet of paper with a pale border
const cafe = (ts) => {
  out.save(); out.translate(540, 960); out.scale(1.14, 1.14); out.translate(-540, -960); plate("pl-quan-net", ts, 9); out.restore();
  out.save(); out.fillStyle = "#16181c"; out.fillRect(0, 1500, 1080, 420); out.restore();
};
// two PCs in a row along the wall, both boys facing left: Tuấn's back is right beside Minh's screen
const TUAN_PC = [290, 1640, 560], MINH_PC = [800, 1640, 580];
const twoPCs = (tuan, ty = 0) => {
  face(tuan, TUAN_PC[0], TUAN_PC[1] + ty, TUAN_PC[2], -1);
  face("pg-coi-may", MINH_PC[0], MINH_PC[1], MINH_PC[2], -1);
};
// the net cafe monitor, close, with fn drawing the screen's contents into the clipped box (sx, sy, sw, sh)
function monitor(ts, fn) {
  const k = 1 + 0.02 * ts;
  out.save(); out.translate(540, 900); out.scale(k, k); out.translate(-540, -900);
  cafe(ts);
  const w = 900, h = tall("pc-crt", w), x0 = 540 - w / 2, top = 1350 - h;
  P("pc-crt", 540, 1350, w);
  const [sx, sy, sw, sh] = [x0 + SCREEN[0] * w, top + SCREEN[1] * h, SCREEN[2] * w, SCREEN[3] * h];
  out.save(); out.beginPath(); out.rect(sx, sy, sw, sh); out.clip();
  const g = out.createLinearGradient(sx, sy, sx, sy + sh); g.addColorStop(0, "#3a137a"); g.addColorStop(1, "#0d3a6b");
  out.fillStyle = g; out.fillRect(sx, sy, sw, sh);
  fn(sx, sy, sw, sh);
  out.restore();
  out.restore();
}

const MAY = "Mây_Trắng";
// a whisper window on Minh's screen: the sender's name, then each line popping in at its time
function whisper(sx, sy, sw, sh, ts, lines) {
  out.fillStyle = "rgba(235,244,255,.96)"; out.strokeStyle = "#8fc3ff"; out.lineWidth = 5;
  out.beginPath(); out.roundRect(sx + sw * 0.06, sy + sh * 0.12, sw * 0.88, sh * 0.76, 24); out.fill(); out.stroke();
  out.fillStyle = "#3a6fb0"; out.font = `800 46px ${UI_FONT}`; out.textAlign = "left"; out.fillText(`☁ ${MAY}`, sx + sw * 0.12, sy + sh * 0.27);
  lines.forEach(([at, text], n) => {
    if (ts < at) return;
    out.save(); out.globalAlpha = Math.min(1, (ts - at) / 0.2);
    out.fillStyle = "#24324a"; out.font = `600 44px ${UI_FONT}`; out.fillText(text, sx + sw * 0.12, sy + sh * (0.43 + 0.14 * n));
    out.restore();
  });
}
const hearts = (t, x, y) => { for (let n = 0; n < 5; n++) { const p = (t * 0.6 + n / 5) % 1; glowText("♥", x + 60 * Math.sin(n * 2.1 + t), y - 260 * p, 40 + 20 * (1 - p), NEON.pink, { k: 1 - p * 0.5 }); } };


// the room in these scenes: Tuấn by the door on the left, PC 9 and the boy in glasses on the right, facing left
const BOY = [760, 1640, 560];
const boy = () => face("pg-ban-may", BOY[0], BOY[1], BOY[2], -1);

const SCENES = [
  // Saturday: Tuấn still on watch by the door
  { shots: ["mo"], draw(ts) {
    push(0, 1.05 + 0.02 * ts, 0, 400, 1300, () => {
      cafe(ts);
      face("pg-tuan-canh", 320, 1660, 640, 1);
    });
    tag("THỨ BẢY", 90, 740, -0.04, pop(0.2, ts), 60);
  } },
  // last night's whisper: PC 9, grey shirt
  { shots: ["dan"], draw(ts) {
    monitor(ts, (sx, sy, sw, sh) => whisper(sx, sy, sw, sh, ts, [[0.3, "mai mình ngồi máy số 9"], [1.2, "áo xám nhé ^^"]]));
    tag("TỐI THỨ SÁU", 90, 420, -0.04, pop(0.2, ts), 54);
  } },
  // Minh walks past Tuấn, heart pounding
  { shots: ["di"], draw(ts) {
    const len = window.STARTS.find((s) => s[0] === "di")[2];
    cafe(ts);
    face("pg-tuan-canh", 240, 1660, 620, 1);
    P("pg-coi-di", -120 + 900 * (ts / len), 1660 + hop(ts, 6, 10), wide("pg-coi-di", 700));
    tag("THÌNH THỊCH", 520, 900, 0.05, pop(0.6, ts) * (1 + 0.08 * Math.abs(Math.sin(ts * 9))), 56);
  } },
  // PC 9, a grey shirt
  { shots: ["may9", "trai"], draw(ts, i, u) {
    push(0, 1.05 + 0.05 * ts, 0, 600, 1300, () => {
      cafe(ts);
      boy();
      face("pg-coi-dung", 380, 1660, 700, 1);
    });
    tag("MÁY 9", 640, 820, 0.05, pop(0.4, ts), 60);
    if (i === 1) tag("?!", 380, 780, -0.08, pop(0.3, u), 90);
  } },
  // three nights of dancing as a pair, a rose given: the memory drains of colour
  { shots: ["hoa"], flat: true, draw(ts) {
    const now = window.NOW, from = barAfter(now - ts), b = beats(now, BPM) - beats(from, BPM);
    plate("pl-san-khau", ts, 7);
    const pose = b < 0 ? "pg-than-dung" : POSES[Math.floor(b) % 4];
    me(pose, "vui", 340, 1300 - (b < 0 ? 0 : 22 * Math.abs(Math.sin(Math.PI * b))), 560);
    P("pg-may-trang", 760, 1300 - (b < 0 ? 0 : 18 * Math.abs(Math.sin(Math.PI * b))), wide("pg-may-trang", 580), { shadow: 0 });
    hearts(ts, 550, 900);
    glowText("🌹", 560, 1060 + 20 * Math.sin(ts * 3), 90, NEON.pink, { k: pop(1.0, ts) });
    // the memory turns grey as it sinks in
    const g = Math.min(1, Math.max(0, (ts - 2.2) / 2.5));
    if (g > 0) { out.save(); out.globalCompositeOperation = "saturation"; out.globalAlpha = g; out.fillStyle = "#808080"; out.fillRect(0, 0, 1080, 1920); out.restore(); }
    tag("3 ĐÊM", 90, 470, -0.04, 1, 56);
    if (ts > 3.6) tag("...", 470, 560, 0.04, pop(3.6, ts), 90);
  } },
  // the boy, delighted, says it out loud
  { shots: ["ban", "suyt"], draw(ts, i, u) {
    push(0, 1.15 + 0.03 * ts, 0, 580, 1250, () => {
      cafe(ts);
      boy();
      face("pg-coi-dung", 380, 1660, 700, 1);
    });
    if (i === 0) tag("VÔ ĐỐI!", 560, 820, 0.06, pop(0.5, ts), 72);
    else tag("SUỴT!", 300, 760, -0.06, pop(0.1, u), 72);
  } },
  // the whole cafe heard; Tuấn is on his feet, looking straight at them
  { shots: ["kết"], draw(ts, i, u) {
    const said = durOf("kết"), t = Math.min(u, said + 0.3);
    push(0, 1 + 0.12 * sm(0, 1, Math.min(1, t / 3)), 0, 420, 1300, () => {
      cafe(ts);
      boy();
      face("pg-coi-dung", 500, 1660, 660, 1);
      face("pg-tuan-dung", 170 + 60 * sm(0, 1, Math.min(1, t / 1.5)), 1680, 780, 1);
    });
    if (u > said + 0.3) { out.save(); out.fillStyle = "rgba(20,22,28,.25)"; out.fillRect(0, 0, 1080, 1920); out.restore(); }
    tag("TẬP 9 · AI LÀ VÔ ĐỐI?", 140, 1590, -0.03, pop(said + 0.8, u), 58);
  } },
];

start({ plates: PLATES, cuts: CUTS, scenes: SCENES, card: ["Tập 8 · Lv 40", "VÔ ĐỐI", ""] });
