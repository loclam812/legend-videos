// The scenes of "Đồ vật tuổi thơ", episode 1: the virtual pet. The engine is giay/may.js; the layers are listed in
// anh.js. The toy in front of the dimmed classroom; its screen, the pixel pet and the button presses are drawn by code.
// The first tag is on screen from frame 0.
const PLATES = ["pl-lop-hoc", "pl-nha-tuan"];
const CUTS = ["pc-thu-ao", "pg-coi-ngoi"];
// which way the generated pieces face, found by looking at them: 1 means the piece faces left as generated
const LEFT = { "coi-ngoi": 1 };
// the toy's screen and its three buttons, as fractions of pc-thu-ao's box, measured on the image; the toy fills about
// half of the picture and its key ring came back at the bottom; the engine crops a cut-out to what it keeps,
// so these are fractions of the toy and its ring, not of the whole picture
const SCREEN = [0.255, 0.207, 0.495, 0.279];
const BUTTONS = [[0.3125, 0.571], [0.502, 0.571], [0.692, 0.571]];
const BUTTON_R = 0.056;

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

// 8x8 pixel sprites, one string per row, "#" lit
const SPRITES = {
  chick: ["..####..", ".#....#.", "#.#..#.#", "#......#", "#..##..#", ".#....#.", "..####..", ".#....#."],
  blink: ["..####..", ".#....#.", "#......#", "#.##.##.", "#..##..#", ".#....#.", "..####..", ".#....#."],
  sick: ["..####..", ".#....#.", "#.x..x.#", "#......#", "#.####.#", ".#....#.", "..####..", ".#....#."],
  skull: ["..####..", ".######.", "##.##.##", "##.##.##", ".######.", "..#..#..", "..####..", "........"],
  egg: ["...##...", "..####..", ".######.", ".######.", "########", "########", ".######.", "..####.."],
  crack: ["...##...", "..####..", ".#.##.#.", ".##..##.", "########", "########", ".######.", "..####.."],
  bow: ["#.####.#", "##....##", "#.#..#.#", "#......#", "#..##..#", ".#....#.", "..####..", ".#....#."],
  rice: ["........", "........", "..####..", ".######.", "########", ".######.", "..####..", "........"],
  poop: ["........", "...#....", "..###...", ".#####..", "#######.", "........", "........", "........"],
  heart: ["........", ".##.##..", "#######.", "#######.", ".#####..", "..###...", "...#....", "........"],
};
function sprite(name, x, y, cell) {
  SPRITES[name].forEach((row, r) => [...row].forEach((c, k) => { if (c !== ".") out.fillRect(x + k * cell, y + r * cell, cell - 1, cell - 1); }));
}
// the toy with its bottom centre at (x, y), width w, turned by rot about its key ring; screen(sx, sy, sw, sh) draws the LCD
function toy(x, y, w, screen, rot = 0, press = -1) {
  const h = (w * L["pc-thu-ao"].h) / L["pc-thu-ao"].w, x0 = x - w / 2, top = y - h;
  out.save(); out.translate(x, top); out.rotate(rot); out.translate(-x, -top);
  P("pc-thu-ao", x, y, w);
  const [sx, sy, sw, sh] = [x0 + SCREEN[0] * w, top + SCREEN[1] * h, SCREEN[2] * w, SCREEN[3] * h];
  out.save(); out.beginPath(); out.rect(sx, sy, sw, sh); out.clip();
  out.fillStyle = "#b9c4a0"; out.fillRect(sx, sy, sw, sh);
  out.fillStyle = "#2d3a26"; screen(sx, sy, sw, sh);
  out.restore();
  if (press >= 0) {
    const [bx, by] = BUTTONS[press];
    out.save(); out.strokeStyle = "#f6c453"; out.lineWidth = 8; out.beginPath(); out.arc(x0 + bx * w, top + by * h, BUTTON_R * w * 1.6, 0, Math.PI * 2); out.stroke(); out.restore();
  }
  out.restore();
}
// one sprite in the middle of the screen, a small icon at its side
const pet = (name, icon = null, bob = 0) => (sx, sy, sw, sh) => {
  const cell = Math.floor(Math.min(sw, sh) / 12);
  sprite(name, sx + sw / 2 - 4 * cell - (icon ? cell * 2 : 0), sy + sh / 2 - 4 * cell + bob, cell);
  if (icon) sprite(icon, sx + sw / 2 + 3 * cell, sy + sh / 2 - 1 * cell, Math.floor(cell * 0.6));
};
const blinking = (ts) => (Math.floor(ts * 1.5) % 4 === 3 ? "blink" : "chick");
const backdrop = (ts) => { room(ts); dim(0.45); };
const home = (ts, a) => {
  out.save(); out.translate(540, 960); out.scale(1.14, 1.14); out.translate(-540, -960); plate("pl-nha-tuan", ts, 9); out.restore();
  dim(a);
};
// beeping: rings going out from (x, y) twice a second
const beeps = (x, y, ts) => { for (let n = 0; n < 2; n++) { const k = ((ts * 2 + n * 0.5) % 1); out.save(); out.globalAlpha = 1 - k; out.strokeStyle = "#f6c453"; out.lineWidth = 8; out.beginPath(); out.arc(x, y, 180 + 220 * k, 0, Math.PI * 2); out.stroke(); out.restore(); } };

const SCENES = [
  // frame 0: the toy, the question
  { shots: ["mo"], draw(ts) {
    backdrop(ts);
    toy(540, 1560 + 6 * Math.sin(ts * 2), 560, pet(blinking(ts), null, Math.floor(ts * 2) % 2 ? 0 : 2));
    tag("CÁI NÀY LÀ GÌ?", 120, 380, -0.05, 1, 70);
  } },
  // its name: swinging from the schoolbag
  { shots: ["ten"], draw(ts) {
    backdrop(ts);
    toy(540, 1500, 480, pet(blinking(ts)), 0.12 * Math.sin(ts * 2.6) * Math.exp(-ts * 0.3));
    tag("MÁY NUÔI THÚ ẢO", 120, 380, -0.04, pop(0.4, ts), 66);
  } },
  // the three buttons: feed, clean, play; then sick
  { shots: ["nut"], draw(ts, i, u, line) {
    backdrop(ts);
    if (line === 0) {
      const step = Math.min(2, Math.floor(Math.max(0, u - 0.6) / 0.9));
      const icon = ["rice", "poop", "heart"][step];
      toy(540, 1640, 640, pet(blinking(ts), icon), 0, step);
      tag(["CHO ĂN", "DỌN PHÂN", "CHƠI"][step], 120, 380, -0.04, 1, 66);
    } else {
      toy(540, 1640, 640, pet("sick", "poop"));
      tag("QUÊN 1 BUỔI = ỐM", 120, 380, -0.04, pop(firstLine("nut") + 0.2, u), 62);
    }
  } },
  // midnight: it beeps for food and wakes the house
  { shots: ["dem"], draw(ts) {
    home(ts, 0.65);
    beeps(540, 1050, ts);
    toy(540, 1560, 560, pet(blinking(ts), Math.floor(ts * 2) % 2 ? "rice" : null));
    tag("NỬA ĐÊM: TÍT TÍT", 120, 380, -0.04, pop(0.3, ts), 64);
  } },
  // banned in class: left with mum, with instructions
  { shots: ["me"], draw(ts, i, u, line) {
    home(ts, 0.3);
    toy(540, 1560, 520, pet(blinking(ts)));
    if (line === 0) tag("12 GIỜ CHO NÓ ĂN NHÉ MẸ!", 60, 380, -0.04, pop(0.8, ts), 54);
    else tag("MẸ GẬT ĐẦU", 300, 380, 0.04, pop(0.2, u), 64);
  } },
  // mum forgets: it starves at home during maths
  { shots: ["lop"], draw(ts) {
    const said = durOf("lop");
    push(0, 1.05 + 0.03 * ts, 0, 540, 1400, () => {
      room(ts);
      face("pg-coi-ngoi", 380, 1720, 640, 1);
    });
    toy(800, 1520, 220, pet(ts > said * 0.5 ? "skull" : "sick"), -0.1);
    tag("CHẾT ĐÓI GIỜ TOÁN", 90, 560, -0.05, pop(said * 0.5, ts), 60);
  } },
  // a pen tip in the reset hole: a new egg hatches, a different pet
  { shots: ["reset"], draw(ts, i, u, line) {
    backdrop(ts);
    const hatch = firstLine("reset") * 0.8;
    const name = ts < hatch * 0.5 ? "egg" : ts < hatch ? "crack" : "bow";
    toy(540, 1640, 640, pet(name));
    if (line === 1) tag("KHÔNG CÒN LÀ CON CŨ", 90, 380, -0.04, pop(firstLine("reset") + 0.2, u), 58);
    else tag("RESET", 120, 380, -0.05, pop(0.3, ts), 70);
  } },
  // the question back to the viewer
  { shots: ["kết"], draw(ts, i, u) {
    const said = durOf("kết");
    backdrop(ts);
    toy(540, 1560, 560, pet(Math.floor(ts * 1.5) % 4 === 3 ? "blink" : "bow"));
    tag("CON BẠN TÊN GÌ?", 140, 1590, -0.03, pop(said * 0.4, u), 62);
  } },
];

start({ plates: PLATES, cuts: CUTS, scenes: SCENES, card: ["Đồ vật tuổi thơ", "THÚ ẢO", ""] });
