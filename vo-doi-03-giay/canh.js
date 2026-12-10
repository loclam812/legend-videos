// The scenes of Vô Đối, episode 3 (Lv 12), "5 nghìn". The engine is giay/may.js; the layers are listed in anh.js.
// Game scenes are flat (no paper grain) and draw the chat, the HUD and the badge by code; real life is grey paper.
// Tuấn takes Minh's week of net money, Minh skips breakfast, chú Ba offers free hours for levelling customers'
// accounts, a week of it, and the best-paying client's slip, drawn by code, names the account: KingDance.
const BPM = 128; // keep in step with PIECES.dance.bpm in giay/nhac.js: the HUD follows the music's beat grid
const NICK = "x_VôĐối_x";
const PLATES = ["pl-san-khau", "pl-quan-net", "pl-lop-hoc", "pl-pho"];
const CUTS = ["pg-dau-vui", "pg-dau-ngau", "pg-dau-buon", "pg-than-dung", "pg-than-a", "pg-than-b", "pg-than-c",
  "pg-coi-di", "pg-tuan-dung", "pg-coi-ngoi", "pg-coi-so", "pg-coi-dung", "pg-chu-ba"];
// which way the generated pieces face, found by looking at them: 1 means the piece faces left as generated
const LEFT = { "coi-di": 0, "coi-ngoi": 1, "tuan-dung": 0, "coi-so": 1, "coi-dung": 0, "chu-ba": 1 };
// where each body's own head sits, as [centre x, chin, ear-to-ear width] of its visible box (copied from episode 1, same images)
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
// both drawn enlarged: the plates came back on a sheet of paper with a pale border
const cafe = (ts) => { out.save(); out.translate(540, 960); out.scale(1.14, 1.14); out.translate(-540, -960); plate("pl-quan-net", ts, 9); out.restore(); };
const street = (ts) => { out.save(); out.translate(540, 960); out.scale(1.14, 1.14); out.translate(-540, -960); plate("pl-pho", ts, 9); out.restore(); };
// a banknote drawn by code, a plain made-up design: only its value matters to the story
function note(value, x, y, w, rot = 0) {
  const h = w * 0.48;
  out.save(); out.translate(x, y); out.rotate(rot);
  out.fillStyle = "rgba(0,0,0,.25)"; out.fillRect(-w / 2 + 4, -h / 2 + 6, w, h);
  out.fillStyle = value === "5.000" ? "#7fa7a0" : "#a99ab8"; out.fillRect(-w / 2, -h / 2, w, h);
  out.strokeStyle = "#2a2f38"; out.lineWidth = Math.max(2, w * 0.02); out.strokeRect(-w / 2, -h / 2, w, h);
  out.strokeRect(-w / 2 + w * 0.06, -h / 2 + h * 0.12, w * 0.88, h * 0.76);
  out.fillStyle = "#1e2630"; out.textAlign = "center"; out.textBaseline = "middle";
  out.font = `800 ${w * 0.2}px ${UI_FONT}`; out.fillText(value, w * 0.1, 0);
  out.beginPath(); out.arc(-w * 0.28, 0, h * 0.24, 0, Math.PI * 2); out.stroke();
  out.restore();
}
const CLIENTS = ["Bé_Heo", "Sói_Ca", "Mèo_Mun", "Kute_Gái", "boy_lanh_lung", "Ngọc_Trinh_9x", "Tí_Sún", "Hoàng_Tử_Gió", "Chuột_Nhắt"];

const SCENES = [
  // frame 0: Tuấn snatches the note off Minh's desk, calling him by the mocking nickname
  { shots: ["mo"], draw(ts, i, u, line, v) {
    push(0, 1.08 + 0.015 * ts, 0, 700, 1050, () => {
      room(ts);
      face("pg-coi-so", 840, 1230, 500, -1);
      face("pg-tuan-dung", 470, 1300, 700, 1);
      // the note leaves the desk halfway through Tuấn's line and ends in his raised hand
      const grab = line === 0 ? sm(0, 1, Math.max(0, Math.min(1, (v - 1.0) / 0.5))) : 1;
      note("5.000", DESK[0] + (610 - DESK[0]) * grab, DESK[1] + (760 - DESK[1]) * grab - 120 * Math.sin(Math.PI * grab), 120 + 40 * grab, -0.1 + 0.2 * grab + (line === 1 ? 0.08 * Math.sin(u * 8) : 0));
    });
    if (line === 1) tag("TIỀN NET CẢ TUẦN", 120, 420, -0.04, pop(0, v), 54);
  } },
  // three hungry mornings: he walks past the banh mi cart without stopping
  { shots: ["doi"], draw(ts) {
    street(ts);
    const x = -150 + 1350 * (ts / (lenOf("doi") + 0.4));
    P("pg-coi-di", x, 1640 + hop(ts, 6, 10), wide("pg-coi-di", 760));
    tag("ỌC ỌC...", Math.min(620, x + 60), 1120, 0.05, pop(0.8, ts), 50);
    tag("NGÀY 3", 120, 380, -0.04, pop(0.2, ts), 60);
  } },
  // at the net cafe with 2,000 dong, under the sign
  { shots: ["quay"], draw(ts) {
    cafe(ts);
    out.save(); out.fillStyle = "#16181c"; out.fillRect(0, 1500, 1080, 420); out.restore();
    face("pg-coi-dung", 700, 1640, 780, -1);
    note("2.000", 560, 1180, 130, 0.1 + 0.03 * Math.sin(ts * 3));
    tag("5.000Đ = 1 GIỜ", 90, 360, -0.04, 1, 60);
    tag("CÒN 2.000Đ", 520, 960, 0.04, pop(0.9, ts), 52);
  } },
  // chú Ba makes his offer
  { shots: ["chuba", "deal"], draw(ts, i, u, line) {
    push(0, 1 + 0.015 * ts, 0, 540, 1200, () => {
      cafe(ts);
      out.save(); out.fillStyle = "#16181c"; out.fillRect(0, 1500, 1080, 420); out.restore();
      face("pg-chu-ba", 300 + 60 * sm(0, 1, Math.min(1, ts / 0.8)), 1660, 860, 1);
      face("pg-coi-dung", 780, 1640, 780, -1);
    });
    if (i === 1 && line === 0) tag("1 LEVEL = 1 GIỜ FREE", 140, 420, -0.03, pop(0.8, u), 56);
    if (i === 1 && line === 1) sparkles(780, 900, 260, u, 14);
  } },
  // a week of levelling: nine clients ticked off one by one while his own badge climbs to 12
  { shots: ["cay"], flat: true, draw(ts) {
    const now = window.NOW, from = barAfter(now - ts), b = beats(now, BPM) - beats(from, BPM);
    plate("pl-san-khau", ts, 7);
    spot(200, NEON.pink, ts, 0.25); spot(880, NEON.cyan, ts, 0.25);
    const pose = b < 0 ? "pg-than-dung" : POSES[Math.floor(b) % 4];
    me(pose, "ngau", 540, 1300 - (b < 0 ? 0 : 26 * Math.abs(Math.sin(Math.PI * b))), 600);
    hud(now, BPM, from);
    const total = lenOf("cay") - 0.8, done = Math.min(CLIENTS.length, Math.floor((ts / total) * (CLIENTS.length + 1)));
    out.save(); out.fillStyle = "rgba(18,10,42,.88)"; out.strokeStyle = NEON.cyan; out.lineWidth = 4;
    out.beginPath(); out.roundRect(60, 90, 960, 560, 26); out.fill(); out.stroke(); out.restore();
    glowText("ĐƠN CÀY THUÊ", 540, 140, 46, NEON.gold);
    CLIENTS.forEach((nick, n) => {
      const y = 200 + n * 48, ok = n < done;
      glowText(`${ok ? "✔" : "○"}  ${nick}`, 110, y, 36, ok ? NEON.cyan : "rgba(255,255,255,.55)", { align: "left" });
      glowText(ok ? "XONG" : "...", 960, y, 32, ok ? NEON.gold : "rgba(255,255,255,.4)", { align: "right" });
    });
    badge(Math.min(12, 5 + Math.floor((ts / total) * 8)), NICK, 540, 760, 1.2);
  } },
  // the last slip: chú Ba holds it out
  { shots: ["phieu"], draw(ts) {
    push(0, 1.3 + 0.03 * ts, 0, 420, 1100, () => {
      cafe(ts);
      out.save(); out.fillStyle = "#16181c"; out.fillRect(0, 1500, 1080, 420); out.restore();
      face("pg-chu-ba", 360, 1660, 860, 1);
      slip(560, 1080, 150, 0.12, false);
    });
  } },
  // the slip close up, the account name on it; frozen under the title card
  { shots: ["kết"], draw(ts, i, u) {
    const said = durOf("kết"), t = Math.min(u, said + 0.4);
    cafe(0);
    out.save(); out.fillStyle = "rgba(15,17,22,.6)"; out.fillRect(0, 0, 1080, 1920); out.restore();
    slip(540, 1020, 560 * (1 + 0.03 * t), -0.04, t > said * 0.45);
    if (u > said + 0.4) { out.save(); out.fillStyle = "rgba(20,22,28,.22)"; out.fillRect(0, 0, 1080, 1920); out.restore(); }
    tag("TẬP 4 · CÀY THUÊ CHO KẺ THÙ", 110, 1590, -0.03, pop(said + 0.8, u), 52);
  } },
];

// the client's slip, drawn by code because it carries the twist: a torn page, the order in ballpoint; ring circles the name
function slip(x, y, w, rot, ring) {
  const h = w * 0.62, pen = `700 ${w * 0.075}px "Marker Felt", "Noteworthy", "Comic Sans MS", sans-serif`;
  out.save(); out.translate(x, y); out.rotate(rot);
  out.fillStyle = "rgba(0,0,0,.3)"; out.fillRect(-w / 2 + 6, -h / 2 + 8, w, h);
  out.fillStyle = "#f2efe6"; out.beginPath(); out.moveTo(-w / 2, -h / 2);
  for (let k = 0; k <= 12; k++) out.lineTo(-w / 2 + (k * w) / 12, -h / 2 + (k % 2 ? w * 0.012 : 0));
  out.lineTo(w / 2, h / 2); out.lineTo(-w / 2, h / 2); out.closePath(); out.fill();
  out.strokeStyle = "#c9ccd3"; out.lineWidth = Math.max(1, w * 0.004);
  for (let r = 1; r < 6; r++) { out.beginPath(); out.moveTo(-w / 2, -h / 2 + (r * h) / 6); out.lineTo(w / 2, -h / 2 + (r * h) / 6); out.stroke(); }
  out.fillStyle = "#2343a8"; out.font = pen; out.textAlign = "left"; out.textBaseline = "middle";
  out.fillText("Tài khoản:", -w * 0.44, -h * 0.25);
  out.font = `700 ${w * 0.1}px "Marker Felt", "Noteworthy", "Comic Sans MS", sans-serif`; out.fillText("KingDance", w * 0.0, -h * 0.25);
  out.font = pen;
  out.fillText("Lên level 20 trước thứ Bảy", -w * 0.44, h * 0.02);
  out.fillText("Trả gấp đôi", -w * 0.44, h * 0.28);
  if (ring) {
    out.strokeStyle = "#c8402f"; out.lineWidth = w * 0.012;
    out.beginPath(); out.ellipse(w * 0.25, -h * 0.25, w * 0.29, h * 0.13, -0.04, 0, Math.PI * 2); out.stroke();
  }
  out.restore();
}

start({ plates: PLATES, cuts: CUTS, scenes: SCENES, card: ["Tập 3 · Lv 12", "VÔ ĐỐI", ""] });
