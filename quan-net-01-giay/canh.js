// The scenes of "Chuyện quán net chú Ba", "Ba chữ". The engine is giay/may.js; the layers are listed in
// anh.js. Real life only, in grey paper: the man at PC 1, chú Ba standing by him, and the chat window on PC 1's screen
// drawn by code (as the whisper window of Vô Đối episode 25), and the son's screen in Korea, the same monitor in a dark
// room, showing "Bố đang nhập..." while his father types. The first tag is on screen from frame 0.
const PLATES = ["pl-quan-net"];
const CUTS = ["pg-ong-may", "pg-chu-ba", "pc-crt"];
// which way the generated pieces face, found by looking at them: 1 means the piece faces left as generated
const LEFT = { "ong-may": 1, "chu-ba": 1 };
// the black screen inside pc-crt's visible box: [left, top, width, height] as fractions, measured on the image (Vô Đối episode 1)
const SCREEN = [0.108, 0.138, 0.79, 0.642];
const WORDS = "Bố nhớ con";
const REPLY = ["Con thấy bố gõ ba năm rồi.", "Đêm nào con cũng thức chờ."];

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
// the man alone at PC 1, late
const alone = (ts) => { cafe(ts); face("pg-ong-may", 560, 1640, 640, -1); };
// PC 1's monitor, close, with fn drawing the screen's contents into the clipped box (sx, sy, sw, sh)
function monitor(ts, fn, korea = false) {
  const k = 1 + 0.02 * ts;
  out.save(); out.translate(540, 900); out.scale(k, k); out.translate(-540, -900);
  if (korea) { out.save(); out.fillStyle = "#0e1016"; out.fillRect(0, 0, 1080, 1920); out.restore(); } else cafe(ts);
  const w = 900, h = tall("pc-crt", w), x0 = 540 - w / 2, top = 1350 - h;
  P("pc-crt", 540, 1350, w);
  const [sx, sy, sw, sh] = [x0 + SCREEN[0] * w, top + SCREEN[1] * h, SCREEN[2] * w, SCREEN[3] * h];
  out.save(); out.beginPath(); out.rect(sx, sy, sw, sh); out.clip();
  out.fillStyle = "#2f5f8f"; out.fillRect(sx, sy, sw, sh);
  fn(sx, sy, sw, sh);
  out.restore();
  out.restore();
}
// a plain chat window: rows of sent lines, and the line being typed (`typing`, with a blinking caret at `ts`)
function chat(sx, sy, sw, sh, ts, rows, typing, title = "Trò chuyện: Hiếu (Hàn Quốc)", status = "") {
  const x = sx + sw * 0.06, y = sy + sh * 0.08, w = sw * 0.88, h = sh * 0.84;
  out.fillStyle = "#eef0f3"; out.fillRect(x, y, w, h);
  out.fillStyle = "#3b6ea8"; out.fillRect(x, y, w, 64);
  out.fillStyle = "#fff"; out.font = `800 36px ${UI_FONT}`; out.textAlign = "left"; out.fillText(title, x + 20, y + 44);
  rows.forEach(([who, text, alpha = 1], n) => {
    out.save(); out.globalAlpha = alpha;
    out.fillStyle = who === "bo" ? "#7a2a2a" : "#1f4f7a"; out.font = `800 34px ${UI_FONT}`;
    out.fillText(`${who === "bo" ? "Bố" : "Hiếu"}: ${text}`, x + 24, y + 130 + 60 * n);
    out.restore();
  });
  if (status) { out.fillStyle = "#3b4048"; out.font = `italic 800 48px ${UI_FONT}`; out.fillText(status, x + 40, y + h * 0.5); }
  out.strokeStyle = "#9aa3ad"; out.lineWidth = 3; out.strokeRect(x + 16, y + h - 96, w - 32, 76);
  if (typing !== null) {
    out.fillStyle = "#222"; out.font = `700 42px ${UI_FONT}`;
    out.fillText(typing + (Math.floor(ts * 2.2) % 2 ? "" : "|"), x + 36, y + h - 44);
  }
}
// the three words typed one letter at a time from `at`, slowly, by one finger
const typed = (ts, at, rate = 0.32) => WORDS.slice(0, Math.max(0, Math.floor((ts - at) / rate)));

const SCENES = [
  // frame 0: the man at PC 1, close
  { shots: ["mo"], draw(ts) {
    push(0, 1.35 + 0.04 * ts, 0, 560, 1300, () => alone(ts));
    tag("3 NĂM · 3 CHỮ", 90, 560, -0.05, 1, 66);
  } },
  // eleven at night, PC 1: one finger, one letter at a time
  { shots: ["dem"], draw(ts) {
    monitor(ts, (sx, sy, sw, sh) => chat(sx, sy, sw, sh, ts, [], typed(ts, 0.6)));
    tag("11 GIỜ ĐÊM · MÁY SỐ 1", 90, 380, -0.04, pop(0.2, ts), 56);
    tag("MỘT NGÓN TAY", 120, 1600, -0.04, pop(1.6, ts), 60);
  } },
  // the words deleted; five minutes, then home
  { shots: ["xoa"], draw(ts) {
    const left = Math.max(0, WORDS.length - Math.floor(Math.max(0, ts - 0.4) / 0.12));
    if (ts < 2.4) monitor(ts, (sx, sy, sw, sh) => chat(sx, sy, sw, sh, ts, [], WORDS.slice(0, left)));
    else push(0, 1.05 + 0.03 * ts, 0, 560, 1350, () => alone(ts));
    tag(ts < 2.4 ? "RỒI XOÁ" : "NGỒI ĐÚNG 5 PHÚT", 120, ts < 2.4 ? 1600 : 560, -0.04, ts < 2.4 ? pop(1.2, ts) : pop(2.5, ts), 60);
  } },
  // chú Ba asks; the man answers without looking up
  { shots: ["hoi"], draw(ts, i, u, line) {
    if (line === 0) {
      push(0, 1.05 + 0.03 * ts, 0, 540, 1350, () => {
        cafe(ts);
        face("pg-ong-may", 640, 1640, 620, -1);
        face("pg-chu-ba", 200, 1680, 820, 1);
      });
      tag("CON ĐI LÀM BÊN HÀN", 90, 560, -0.04, pop(1.2, ts), 58);
    } else {
      push(0, 1.4 + 0.04 * u, 0, 600, 1300, () => alone(ts));
      tag("SỢ NÓ PHẢI CHỜ", 300, 600, 0.04, pop(0.4, u), 62);
    }
  } },
  // the turn: what he does not know
  { shots: ["biet"], draw(ts) {
    push(0, 1.5 + 0.06 * ts, 0, 600, 1250, () => alone(ts));
    dim(Math.min(0.55, ts * 0.3));
    tag("ÔNG KHÔNG BIẾT...", 120, 600, -0.04, pop(0.3, ts), 66);
  } },
  // Korea, one in the morning: the son's screen; "Bố đang nhập..." comes and goes
  { shots: ["han"], draw(ts, i, u, line) {
    const typing = line === 0 ? Math.floor(ts * 1.2) % 3 !== 2 : false;
    monitor(ts, (sx, sy, sw, sh) => chat(sx, sy, sw, sh, ts, [], null, "Trò chuyện: Bố (Việt Nam)", typing ? "Bố đang nhập..." : ""), true);
    tag("HÀN QUỐC · 1 GIỜ SÁNG", 90, 380, -0.04, pop(0.2, ts), 56);
    if (line === 1) tag("RỒI TẮT", 120, 1600, -0.04, pop(0.2, u), 64);
  } },
  // tonight he types them and presses Enter
  { shots: ["gui"], draw(ts) {
    const said = durOf("gui"), sent = Math.max(said - 0.1, 0.5 + WORDS.length * 0.22);
    const done = ts >= sent;
    monitor(ts, (sx, sy, sw, sh) => chat(sx, sy, sw, sh, ts, done ? [["bo", WORDS]] : [], done ? "" : typed(ts, 0.3, 0.22)));
    tag("ĐÊM NAY: GỬI", 120, 1600, -0.04, pop(sent + 0.1, ts), 62);
  } },
  // PC 1 pings: the son's answer; the man sits on till morning
  { shots: ["kết"], draw(ts, i, u, line) {
    const said = durOf("kết"), ping = firstLine("kết") * 0.5;
    const a = Math.min(1, Math.max(0, (u - ping) / 0.3)), b = Math.min(1, Math.max(0, (u - ping - 1.6) / 0.3));
    const rows = [["bo", WORDS]];
    if (a > 0) rows.push(["con", REPLY[0], a]);
    if (b > 0) rows.push(["con", REPLY[1], b]);
    if (line < 2) monitor(ts, (sx, sy, sw, sh) => chat(sx, sy, sw, sh, ts, rows, ""));
    else push(0, 1.05 + 0.02 * u, 0, 560, 1350, () => alone(ts));
    if (line < 2) tag("MÁY SỐ 1 KÊU", 120, 1600, -0.04, pop(ping + 0.1, u), 60);
    else tag("NGỒI ĐẾN SÁNG", 120, 780, -0.04, pop(0.3, ts), 62);
    if (u > said + 0.3) dim(0.2);
  } },
];

start({ plates: PLATES, cuts: CUTS, scenes: SCENES, card: ["Chuyện quán net chú Ba", "BA CHỮ", ""] });
