// The scenes of "Đồ vật tuổi thơ": the brick game. The engine is giay/may.js; the layers are listed in anh.js. The
// handheld in front of the dimmed classroom; the blocks, the other games and the fading screen are drawn by code. The
// first tag is on screen from frame 0.
const PLATES = ["pl-lop-hoc"];
const CUTS = ["pc-may-gach", "pg-coi-ngoi"];
// which way the generated pieces face, found by looking at them: 1 means the piece faces left as generated
const LEFT = { "coi-ngoi": 1 };
// the handheld's screen as fractions of pc-may-gach's cropped box (the engine crops a cut-out to what it keeps), measured
// on the image
const SCREEN = [0.12, 0.11, 0.76, 0.395];

const wide = (name, height) => (height * L[name].w) / L[name].h;
function push(t, k0, rate, cx, cy, fn) {
  const k = k0 + rate * t;
  out.save(); out.translate(cx, cy); out.scale(k, k); out.translate(-cx, -cy); fn(); out.restore();
}
const face = (name, x, y, height, dir, opts = {}) => P(name, x, y, wide(name, height), { ...opts, flip: (LEFT[name.slice(3)] === 1) === (dir > 0) ? 1 : 0 });
const durOf = (label) => window.CUT.find((c) => c.label === label).lines.reduce((sum, l) => sum + l.dur, 0);
const firstLine = (label) => window.CUT.find((c) => c.label === label).lines[0].dur;
const dim = (a) => { out.save(); out.fillStyle = `rgba(20,22,28,${a})`; out.fillRect(0, 0, 1080, 1920); out.restore(); };
// drawn enlarged: the plate came back on a sheet of paper with a pale border
const room = (ts) => {
  out.save(); out.translate(540, 960); out.scale(1.14, 1.14); out.translate(-540, -960); plate("pl-lop-hoc", ts, 9); out.restore();
  out.save(); out.fillStyle = "#16181c"; out.fillRect(0, 1500, 1080, 420); out.restore();
};
const backdrop = (ts) => { room(ts); dim(0.45); };

// the handheld with its bottom centre at (x, y), width w; screen(sx, sy, sw, sh) draws the LCD
function handheld(x, y, w, screen, rot = 0) {
  const h = (w * L["pc-may-gach"].h) / L["pc-may-gach"].w, x0 = x - w / 2, top = y - h;
  out.save(); out.translate(x, y - h / 2); out.rotate(rot); out.translate(-x, -(y - h / 2));
  P("pc-may-gach", x, y, w);
  const [sx, sy, sw, sh] = [x0 + SCREEN[0] * w, top + SCREEN[1] * h, SCREEN[2] * w, SCREEN[3] * h];
  out.save(); out.beginPath(); out.rect(sx, sy, sw, sh); out.clip();
  out.fillStyle = "#a9b48e"; out.fillRect(sx, sy, sw, sh);
  screen(sx, sy, sw, sh);
  out.restore();
  out.restore();
}
// a 10 x 20 grid of cells in the screen; ink fades with `power` (1 full, 0 gone)
function grid(sx, sy, sw, sh, cells, power = 1) {
  const c = Math.min(sw * 0.62 / 10, sh / 20), gx = sx + sw * 0.06, gy = sy + (sh - c * 20) / 2;
  out.fillStyle = `rgba(36,44,28,${0.9 * power})`;
  for (const [x, y] of cells) out.fillRect(gx + x * c + 1, gy + y * c + 1, c - 2, c - 2);
  out.strokeStyle = `rgba(36,44,28,${0.6 * power})`; out.lineWidth = 2; out.strokeRect(gx, gy, c * 10, c * 20);
  return { c, gx, gy };
}
const STACK = [];
for (let y = 15; y < 20; y++) for (let x = 0; x < 10; x++) if ((x * 7 + y * 3) % 5 !== 0) STACK.push([x, y]);
// falling blocks: an L piece dropping, `speed` rows a second
function blocks(sx, sy, sw, sh, ts, speed = 3, power = 1, score = 1250) {
  const y = Math.floor(ts * speed) % 14, x = 3 + (Math.floor(ts * speed / 14) % 4);
  const piece = [[x, y], [x, y + 1], [x, y + 2], [x + 1, y + 2]];
  grid(sx, sy, sw, sh, STACK.concat(piece), power);
  out.fillStyle = `rgba(36,44,28,${0.9 * power})`; out.font = `800 ${Math.round(sh * 0.07)}px ${UI_FONT}`; out.textAlign = "left";
  out.fillText("ĐIỂM", sx + sw * 0.72, sy + sh * 0.2); out.fillText(String(score), sx + sw * 0.72, sy + sh * 0.3);
}
// the other three games, as the cheap handhelds drew them in blocks
function racer(sx, sy, sw, sh, ts) {
  const off = Math.floor(ts * 8) % 4, cells = [];
  for (let y = 0; y < 20; y++) if ((y + off) % 4 !== 0) { cells.push([0, y]); cells.push([9, y]); }
  [[4, 16], [3, 17], [4, 17], [5, 17], [4, 18], [3, 19], [5, 19]].forEach((c) => cells.push(c));
  [[6, (off * 2) % 20], [5, (off * 2 + 1) % 20], [6, (off * 2 + 1) % 20], [7, (off * 2 + 1) % 20]].forEach((c) => cells.push(c));
  grid(sx, sy, sw, sh, cells);
}
function tank(sx, sy, sw, sh, ts) {
  const cells = [[4, 15], [3, 16], [4, 16], [5, 16], [3, 17], [5, 17]];
  const shot = 14 - (Math.floor(ts * 10) % 12);
  cells.push([4, shot]);
  [[2, 3], [1, 4], [2, 4], [3, 4], [7, 6], [6, 7], [7, 7], [8, 7]].forEach((c) => cells.push(c));
  grid(sx, sy, sw, sh, cells);
}
function snake(sx, sy, sw, sh, ts) {
  const head = Math.floor(ts * 6) % 8, cells = [];
  for (let k = 0; k < 6; k++) cells.push([1 + head + (k < 3 ? -k : -2), 10 + (k < 3 ? 0 : k - 2)]);
  cells.push([8, 4]);
  grid(sx, sy, sw, sh, cells);
}
const GAMES = [["XẾP GẠCH", blocks], ["ĐUA XE", racer], ["BẮN TĂNG", tank], ["RẮN SĂN MỒI", snake]];

const SCENES = [
  // frame 0: the handheld and the promise on its box
  { shots: ["mo"], draw(ts) {
    backdrop(ts);
    handheld(540, 1560 + 6 * Math.sin(ts * 2), 560, (sx, sy, sw, sh) => blocks(sx, sy, sw, sh, ts));
    tag("9999 TRÒ?", 120, 380, -0.05, 1, 76);
  } },
  // a handful of games; the rest is the same game, faster
  { shots: ["that"], draw(ts, i, u, line) {
    backdrop(ts);
    if (line === 0) {
      const g = Math.min(3, Math.floor(u / (firstLine("that") / 4)));
      handheld(540, 1600, 600, (sx, sy, sw, sh) => GAMES[g][1](sx, sy, sw, sh, ts));
      tag(GAMES[g][0], 120, 380, -0.04, 1, 70);
    } else {
      handheld(540, 1600, 600, (sx, sy, sw, sh) => blocks(sx, sy, sw, sh, ts, 3 + 6 * u, 1, 1250 + Math.floor(u * 400)));
      tag("CÙNG TRÒ, NHANH HƠN", 90, 380, -0.04, pop(0.2, u), 60);
    }
  } },
  // the batteries die as the record is in sight
  { shots: ["pin"], draw(ts) {
    const said = durOf("pin");
    backdrop(ts);
    const power = Math.max(0.08, 1 - Math.max(0, ts - said * 0.35) / (said * 0.6));
    handheld(540, 1600, 600, (sx, sy, sw, sh) => blocks(sx, sy, sw, sh, ts, 4, power, 9980));
    tag("SẮP PHÁ KỶ LỤC...", 90, 380, -0.04, pop(0.4, ts), 62);
  } },
  // whoever owned one ruled the street: the others queued for one life each
  { shots: ["xom"], draw(ts) {
    backdrop(ts);
    handheld(540, 1600, 600, (sx, sy, sw, sh) => blocks(sx, sy, sw, sh, ts, 3, 1, 3400));
    tag("VUA CẢ XÓM", 120, 380, -0.04, pop(0.4, ts), 70);
    tag("XIN CHƠI 1 MẠNG", 300, 520, 0.04, pop(durOf("xom") * 0.55, ts), 58);
  } },
  // under the desk, sound on: beep
  { shots: ["lop"], draw(ts, i, u, line) {
    push(0, 1.05 + 0.03 * ts, 0, 540, 1400, () => {
      room(ts);
      face("pg-coi-ngoi", 380, 1720, 640, 1);
    });
    handheld(760, 1560, 200, (sx, sy, sw, sh) => blocks(sx, sy, sw, sh, ts));
    if (line === 0) tag("QUÊN TẮT TIẾNG", 90, 560, -0.04, pop(0.3, ts), 60);
    else {
      tag("TÍT!", 640, 1120, 0.08, pop(0.1, u), 90);
      ring(760, 1440, 160 + 120 * Math.min(1, u), Math.min(1, u * 2));
    }
  } },
  // confiscated till the end of the year: the batteries leaked
  { shots: ["tich"], draw(ts) {
    const said = durOf("tich");
    backdrop(ts); dim(0.3);
    handheld(540, 1600, 600, () => {});
    tag("TỊCH THU", 120, 380, -0.04, pop(0.2, ts), 70);
    tag("PIN CHẢY NƯỚC", 300, 520, 0.04, pop(said * 0.6, ts), 60);
  } },
  // the question back to the viewer
  { shots: ["kết"], draw(ts, i, u) {
    const said = durOf("kết");
    backdrop(ts);
    handheld(540, 1560, 520, (sx, sy, sw, sh) => blocks(sx, sy, sw, sh, ts));
    tag("KỶ LỤC CỦA BẠN?", 140, 1650, -0.03, pop(said * 0.4, u), 62);
  } },
];

start({ plates: PLATES, cuts: CUTS, scenes: SCENES, card: ["Đồ vật tuổi thơ", "XẾP GẠCH", ""] });
