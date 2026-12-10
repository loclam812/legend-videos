// The scenes of Vô Đối, episode 2 (Lv 5), "Lộ diện?". The engine is giay/may.js; the layers are listed in anh.js.
// Game scenes are flat (no paper grain) and draw the chat, the HUD and the badge by code; real life is grey paper.
// Picks up on episode 1's notebook: three seconds to find a lie, Minh tells the truth instead, the class laughs it off,
// the name becomes a mocking nickname Minh secretly likes, and that night, at Lv 5, KingDance sends Vô Đối a friend request and asks which school he goes to.
const BPM = 128; // keep in step with PIECES.dance.bpm in giay/nhac.js: the HUD follows the music's beat grid
const NICK = "x_VôĐối_x";
const PLATES = ["pl-sanh", "pl-san-khau", "pl-lop-hoc"];
const CUTS = ["pg-dau-vui", "pg-dau-ngau", "pg-dau-buon", "pg-than-dung", "pg-than-a", "pg-than-b", "pg-than-c", "pg-king",
  "pg-coi-ngoi", "pg-tuan-dung", "pg-tuan-cuoi", "pg-coi-so", "pg-coi-dung", "pg-ban-cuoi", "pg-coi-cuoi"];
// which way the generated pieces face, found by looking at them: 1 means the piece faces left as generated
const LEFT = { "coi-ngoi": 1, "tuan-dung": 0, "tuan-cuoi": 0, "coi-so": 1, "coi-dung": 0, "ban-cuoi": 0, "coi-cuoi": 1 };
// where each body's own head sits, as [centre x, chin, ear-to-ear width] of its visible box, measured on the generated
// images by keying them as cutOut does (copied from episode 1, same images)
const HEAD = { "pg-than-dung": [0.501, 0.435, 1.034], "pg-than-a": [0.472, 0.444, 0.935], "pg-than-b": [0.498, 0.446, 0.675], "pg-than-c": [0.47, 0.449, 0.983] };
const POSES = ["pg-than-a", "pg-than-b", "pg-than-c", "pg-than-b"];

// pieces are sized by height: the poses are of different widths, and sized by width the arms-out pose came out small
const wide = (name, height) => (height * L[name].w) / L[name].h;
const me = (body, mood, x, y, height, opts) => avatar(body, `pg-dau-${mood}`, x, y, wide(body, height), HEAD[body], opts);
const bob = (t, speed = 3, h = 8) => h * Math.sin(t * speed);
const side = (name, x, y, height, t, { still = 0 } = {}) => P(name, x, y + (still ? 0 : hop(t, (Math.PI * BPM) / 60, 18)), wide(name, height), { shadow: 0 });
// dir 1 walks right, -1 walks left
const walker = (name, x, y, height, t, dir) => P(name, x, y + hop(t, 6, 10), wide(name, height), { flip: (LEFT[name.slice(3)] === 1) === (dir > 0) ? 1 : 0 });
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
// drawn enlarged: the classroom came back on a sheet of paper with a pale border
const room = (ts) => { out.save(); out.translate(540, 960); out.scale(1.12, 1.12); out.translate(-540, -960); plate("pl-lop-hoc", ts, 12); out.restore(); };
// a real-life piece facing `dir` (1 right, -1 left)
const face = (name, x, y, height, dir, opts = {}) => P(name, x, y, wide(name, height), { ...opts, flip: (LEFT[name.slice(3)] === 1) === (dir > 0) ? 1 : 0 });
const lenOf = (label) => window.STARTS.find((s) => s[0] === label)[2];
const durOf = (label) => window.CUT.find((c) => c.label === label).lines.reduce((sum, l) => sum + l.dur, 0);
// Minh's notebook on his desk as [x, y, width] in the layout of the last scenes (Minh at 840, 1230, 500 tall), and
// where Tuấn's hand lifts it to
const DESK = [720, 975, 110];
const HAND = [740, 770];
// the notebook is drawn by code because the nick on its cover must be readable: a grey-blue exercise book with a white
// name label, the nick scrawled on it in ballpoint; squash < 1 lays it flat on a desk
function notebook(x, y, w, { rot = 0, squash = 1 } = {}) {
  const h = w * 1.4, line = Math.max(2, w * 0.012);
  out.save(); out.translate(x, y); out.rotate(rot); out.scale(1, squash);
  out.fillStyle = "rgba(0,0,0,.25)"; out.fillRect(-w / 2 + w * 0.03, -h / 2 + w * 0.04, w, h);
  out.fillStyle = "#8fa3bd"; out.fillRect(-w / 2, -h / 2, w, h);
  out.fillStyle = "#6f829c"; out.fillRect(-w / 2, -h / 2, w * 0.08, h);
  out.strokeStyle = "#2a2f38"; out.lineWidth = line; out.strokeRect(-w / 2, -h / 2, w, h);
  out.fillStyle = "#f4f1e8"; out.textAlign = "center"; out.font = `800 ${w * 0.11}px ${UI_FONT}`; out.fillText("VỞ", w * 0.04, -h * 0.34);
  const lw = w * 0.84, lh = h * 0.3, ly = -h * 0.08;
  out.fillRect(-lw / 2 + w * 0.04, ly - lh / 2, lw, lh); out.strokeRect(-lw / 2 + w * 0.04, ly - lh / 2, lw, lh);
  out.strokeStyle = "#b9bcc4"; out.lineWidth = line * 0.6;
  for (let r = 1; r < 4; r++) { out.beginPath(); out.moveTo(-lw / 2 + w * 0.1, ly - lh / 2 + (r * lh) / 4); out.lineTo(lw / 2 - w * 0.02, ly - lh / 2 + (r * lh) / 4); out.stroke(); }
  out.save(); out.translate(w * 0.04, ly + w * 0.035); out.rotate(-0.09);
  out.fillStyle = "#2343a8"; out.font = `700 ${w * 0.15}px "Marker Felt", "Noteworthy", "Comic Sans MS", sans-serif`; out.fillText(NICK, 0, 0);
  out.restore();
  out.strokeStyle = "#2343a8"; out.lineWidth = line;
  for (const [sx, sy] of [[-0.3, 0.22], [0.32, 0.3], [0.25, -0.3]]) {
    out.beginPath();
    for (let p = 0; p <= 5; p++) { const a = -Math.PI / 2 + (p * 4 * Math.PI) / 5; out[p ? "lineTo" : "moveTo"](sx * w + 0.06 * w * Math.cos(a), sy * h + 0.06 * w * Math.sin(a)); }
    out.stroke();
  }
  out.restore();
}
// a paper label with a red pen line struck through it, s from 0 (none) to 1 (all the way)
function struck(text, x, y, rot, k, size, s) {
  tag(text, x, y, rot, k, size);
  if (k <= 0 || s <= 0) return;
  out.save(); out.translate(x, y); out.rotate(rot); out.scale(k, k);
  out.font = `800 ${size}px "Avenir Next", "Helvetica Neue", Arial, sans-serif`;
  const w = out.measureText(text).width + size * 1.3;
  out.strokeStyle = "#c8402f"; out.lineWidth = size * 0.16; out.lineCap = "round";
  out.beginPath(); out.moveTo(-size * 0.2, size * 0.1); out.lineTo(-size * 0.2 + (w + size * 0.4) * Math.min(1, s), -size * 0.15); out.stroke();
  out.restore();
}
// Tuấn holding up the notebook, standing at x and facing Minh
const TUAN_X = 470;
const tuanWithBook = (t) => {
  face("pg-tuan-dung", TUAN_X, 1300, 700, 1);
  notebook(TUAN_X + 140, 770, DESK[2] * 1.4, { rot: 0 });
};
const CHANT = [[620, 360, 0.05], [80, 420, -0.06], [700, 520, -0.04], [120, 980, 0.06], [640, 1080, -0.03]];
// chalk writing on the board, revealed left to right as s goes from 0 to 1 (the plate's board spans about x 184-706, y 565-918)
function chalk(text, x, y, size, s) {
  if (s <= 0) return;
  out.save();
  out.font = `${size}px "Chalkboard SE", "Chalkboard", "Comic Sans MS", sans-serif`; out.textAlign = "center"; out.textBaseline = "middle";
  const w = out.measureText(text).width;
  out.beginPath(); out.rect(x - w / 2 - 10, y - size, (w + 20) * s, size * 2); out.clip();
  out.fillStyle = "rgba(240,240,232,.88)"; out.shadowColor = "rgba(240,240,232,.4)"; out.shadowBlur = 6; out.fillText(text, x, y);
  out.restore();
}
const LAUGHS = [[120, 380, -0.08], [640, 330, 0.06], [300, 560, 0.04], [700, 620, -0.05], [90, 760, 0.07], [560, 860, -0.03]];

const SCENES = [
  // frame 0 is episode 1's last picture, the notebook; then a close shot of Minh in panic while three lies are tried and struck out
  { shots: ["mo"], draw(ts, i, u, line, v) {
    if (line === 0) {
      push(0, 2.4, 0, DESK[0], DESK[1], () => room(0));
      out.save(); out.fillStyle = "rgba(15,17,22,.4)"; out.fillRect(0, 0, 1080, 1920); out.restore();
      notebook(540, 1000, 470 * (1 + 0.03 * u), { rot: -0.05 });
      tag("TẬP 2 · LV 5", 300, 330, -0.03, 1, 64);
      return;
    }
    push(0, 1.5 + 0.04 * v, 0, 840, 1000, () => {
      room(ts);
      face("pg-coi-so", 840, 1230, 500, -1, { rot: 0.004 * Math.sin(v * 40) });
    });
    [["NHẶT ĐƯỢC?", 0.2], ["CỦA ĐỨA KHÁC?", 0.9], ["TÊN... IDOL?", 1.6]].forEach(([lie, at], n) =>
      struck(lie, 60, 380 + n * 150, -0.03 + 0.03 * n, pop(at, v), 52, (v - at - 0.5) / 0.25));
  } },
  // he stands up; Tuấn waits with the notebook held up
  { shots: ["nghi", "that"], draw(ts, i, u) {
    const k = i === 0 ? 1 + 0.02 * u : 1.12 + 0.03 * u;
    push(0, k, 0, 760, 1000, () => {
      room(ts);
      face("pg-coi-ngoi", 1150, 1230, 500, -1);
      tuanWithBook(ts);
      face("pg-coi-dung", 780, 1290, 620, -1);
    });
    // the truth said aloud: the game badge flashes over the real boy
    if (i === 1) badge(1, NICK, 780, 560, pop(0.3, u) * (u > 2.2 ? Math.max(0, 1 - (u - 2.2) / 0.3) : 1));
  } },
  // the class laughs it off; Tuấn tosses the notebook back on the desk
  { shots: ["cuoi"], draw(ts, i, u) {
    room(ts);
    P("pg-ban-cuoi", 200, 1180 + bob(ts, 14, 5), wide("pg-ban-cuoi", 330));
    face("pg-coi-dung", 780, 1290, 620, -1);
    face("pg-tuan-cuoi", TUAN_X, 1300 + bob(ts, 16, 7), 700, 1);
    const toss = Math.max(0, Math.min(1, (u - durOf("cuoi")) / 0.6));
    if (toss > 0) notebook(TUAN_X + 140 + 300 * toss, 770 + 220 * toss - 260 * Math.sin(Math.PI * toss), DESK[2] * (1.4 - 0.4 * toss), { rot: 3 * toss, squash: 1 - 0.55 * toss });
    LAUGHS.forEach(([x, y, r], n) => tag("HA HA HA", x, y, r, pop(0.2 + 0.25 * n, u), 46));
  } },
  // the best hiding place is the truth: Minh sits back down behind the laughing room
  { shots: ["giau"], draw(ts, i, u, line) {
    push(0, 1 + 0.03 * ts, 0, 840, 1100, () => {
      room(ts);
      face("pg-coi-ngoi", 840, 1230, 500, -1);
      notebook(DESK[0], DESK[1], DESK[2], { rot: -0.1, squash: 0.45 });
      face("pg-tuan-cuoi", 300, 1300 + bob(ts, 16, 4), 640, -1, { alpha: 0.9 });
    });
    if (line === 1) badge(1, NICK, 840, 680, pop(0, u - durOf("giau") * 0.55) * 0.9);
  } },
  // the class takes the name up as a joke: it is chalked on the board and Tuấn points at Minh to start the chant
  { shots: ["bang"], draw(ts, i, u, line, v) {
    push(0, 1 + 0.02 * ts, 0, 540, 900, () => {
      room(ts);
      chalk("VÔ ĐỐI", 445, 700, 120, Math.min(1, ts / 1.2));
      face("pg-coi-ngoi", 900, 1260, 520, -1);
      face("pg-tuan-dung", 330, 1330, 760, 1);
    });
    P("pg-ban-cuoi", 230, 1560 + bob(ts, 14, 5), wide("pg-ban-cuoi", 380));
    CHANT.forEach(([x, y, r], n) => tag("VÔ ĐỐI!", x, y, r, pop(0.15 + 0.3 * n, ts) * (ts < 4 + 0.3 * n ? 1 : Math.max(0, 1 - (ts - 4 - 0.3 * n) / 0.4)), 44));
  } },
  // and he finds he likes it: push in on the small smile
  { shots: ["thich"], draw(ts) {
    // his face, about (950, 790) for the piece at (900, 1260), 520 tall, held on the right third of the frame: any
    // further left and the plate's pale paper border shows at the right edge
    const k = 2 + 0.06 * ts;
    out.save(); out.translate(880, 820); out.scale(k, k); out.translate(-950, -790);
    room(ts);
    chalk("VÔ ĐỐI", 445, 700, 120, 1);
    face("pg-coi-cuoi", 900, 1260, 520, -1);
    out.restore();
  } },
  // that night: the dance, and five level-ups on the beat
  { shots: ["len"], flat: true, draw(ts) {
    const now = window.NOW, from = barAfter(now - ts), b = beats(now, BPM) - beats(from, BPM);
    push(ts, 1, 0.01, 540, 1000, () => {
      plate("pl-san-khau", ts, 7);
      spot(200, NEON.pink, ts, 0.25); spot(540, NEON.gold, ts + 2, 0.2); spot(880, NEON.cyan, ts, 0.25);
      const pose = b < 0 ? "pg-than-dung" : POSES[Math.floor(b) % 4];
      me(pose, "ngau", 540, 1250 - (b < 0 ? 0 : 26 * Math.abs(Math.sin(Math.PI * b))), 720);
    });
    hud(now, BPM, from);
    const level = Math.max(1, Math.min(5, 1 + Math.floor(Math.max(0, b) / 4)));
    badge(level, NICK, 540, 420, 1.3);
    const since = (Math.max(0, b) % 4) * 60 / BPM;
    if (b >= 4 && b < 20 && since < 0.8) glowText("LEVEL UP!", 540, 560, 96, NEON.gold, { k: pop(0, since, 0.25) });
  } },
  // the friend request: a lobby, a popup, the accept button, and a message with the reply box left blinking
  { shots: ["kết"], flat: true, draw(ts, i, u) {
    plate("pl-sanh", ts, 4);
    const said = durOf("kết"), panel = (y, h) => {
      out.save(); out.fillStyle = "rgba(18,10,42,.92)"; out.strokeStyle = NEON.cyan; out.lineWidth = 5;
      out.beginPath(); out.roundRect(90, y, 900, h, 30); out.fill(); out.stroke(); out.restore();
    };
    if (u < said + 0.5) {
      const k = pop(0.3, u);
      if (k > 0) {
        out.save(); out.translate(540, 1000); out.scale(k, k); out.translate(-540, -1000);
        panel(780, 440);
        P("pg-king", 230, 1150, wide("pg-king", 300), { shadow: 0 });
        glowText("KingDance", 640, 860, 58, NEON.gold);
        glowText("muốn kết bạn với bạn", 640, 950, 44, NEON.white);
        const press = u > said ? 1.15 : 1;
        out.save(); out.translate(640, 1080); out.scale(press, press);
        out.fillStyle = u > said ? NEON.gold : NEON.pink; out.beginPath(); out.roundRect(-150, -48, 300, 96, 24); out.fill(); out.restore();
        glowText("ĐỒNG Ý", 640, 1080, 48, "#1a0d2e", { k: press });
        out.restore();
      }
      return;
    }
    const d = u - said - 0.5;
    panel(760, 480);
    glowText("KingDance", 140, 830, 46, NEON.gold, { align: "left" });
    const msg = "m học trường nào?", typed = msg.slice(0, Math.floor(Math.min(1, d / 0.9) * msg.length));
    glowText(typed, 140, 920, 56, NEON.white, { align: "left" });
    out.save(); out.fillStyle = "rgba(255,255,255,.08)"; out.strokeStyle = "rgba(255,255,255,.4)"; out.lineWidth = 3;
    out.beginPath(); out.roundRect(130, 1080, 820, 110, 20); out.fill(); out.stroke(); out.restore();
    glowText(NICK + ":", 160, 1135, 40, NEON.cyan, { align: "left" });
    if (Math.floor(d * 2) % 2 === 0 && d > 1) { out.save(); out.fillStyle = NEON.white; out.fillRect(420, 1105, 6, 60); out.restore(); }
    tag("TẬP 3 · 5 NGHÌN", 230, 1560, -0.03, pop(1.6, d), 64);
  } },
];

start({ plates: PLATES, cuts: CUTS, scenes: SCENES, card: ["Tập 2 · Lv 5", "VÔ ĐỐI", ""] });
