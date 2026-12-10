// The scenes of Vô Đối, episode 1 (Lv 1). The engine is giay/may.js; the layers are listed in anh.js.
// Game scenes are flat (no paper grain) and draw the chat, the HUD and the badge by code; real life is grey paper.
// Opens on the peak (top of the server), rewinds three months to the class bully Tuấn shoving Minh's bag, the net cafe,
// nine kicks, a tenth room owned by KingDance, the dance that beats him, and next morning Tuấn, who is KingDance,
// ranting about Vô Đối two desks away from him, until he picks up the notebook with the nick on it (planted under
// the bag in the first classroom scene) and the picture freezes on its cover.
const BPM = 128; // keep in step with PIECES.dance.bpm in giay/nhac.js: the HUD follows the music's beat grid
const NICK = "x_VôĐối_x";
const PLATES = ["pl-sanh", "pl-san-khau", "pl-quan-net", "pl-lop-hoc"];
const CUTS = ["pg-dau-vui", "pg-dau-ngau", "pg-dau-buon", "pg-than-dung", "pg-than-a", "pg-than-b", "pg-than-c",
  "pg-than-sao", "pg-hotgirl", "pg-king", "pc-crt", "pg-coi-ngoi", "pg-tuan-dung", "pg-tuan-ngoi", "pc-cap"];
// which way the generated pieces face, found by looking at them: 1 means the piece faces left as generated
const LEFT = { "coi-di": 0, "ban-nu": 1, "coi-ngoi": 1, "tuan-dung": 0, "tuan-ngoi": 1 };
// where each body's own head sits, as [centre x, chin, ear-to-ear width] of its visible box, measured on the generated
// images by keying them as cutOut does: the widest row below the hair gives the ears, the narrowest row under it the neck
const HEAD = { "pg-than-dung": [0.501, 0.435, 1.034], "pg-than-a": [0.472, 0.444, 0.935], "pg-than-b": [0.498, 0.446, 0.675], "pg-than-c": [0.47, 0.449, 0.983], "pg-than-sao": [0.494, 0.42, 0.79] };
// pg-than-sao: the scan merged its raised sleeves with the ears, so its head width is the mean ear width of the other
// bodies (about 412 px of its 522 px box)
// the black screen inside pc-crt's visible box: [left, top, width, height] as fractions, measured on the image
const SCREEN = [0.108, 0.138, 0.79, 0.642];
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
const cafe = (ts) => { out.save(); out.translate(540, 960); out.scale(1.14, 1.14); out.translate(-540, -960); plate("pl-quan-net", ts, 9); out.restore(); };
// drawn enlarged: the classroom came back on a sheet of paper with a pale border
const room = (ts) => { out.save(); out.translate(540, 960); out.scale(1.12, 1.12); out.translate(-540, -960); plate("pl-lop-hoc", ts, 12); out.restore(); };
// a real-life piece facing `dir` (1 right, -1 left)
const face = (name, x, y, height, dir, opts = {}) => P(name, x, y, wide(name, height), { ...opts, flip: (LEFT[name.slice(3)] === 1) === (dir > 0) ? 1 : 0 });
// a VHS rewind: grey scan bands and a ◀◀ mark over the first `d` seconds of a scene
function rewind(ts, d = 0.6) {
  if (ts > d) return;
  out.save(); out.globalAlpha = 1 - ts / d;
  for (let i = 0; i < 14; i++) { out.fillStyle = i % 2 ? "#d8dbe2" : "#3a3f4a"; out.fillRect(0, ((i * 157 + ts * 4200) % 2100) - 100, 1080, 40 + 60 * rnd(i, 3)); }
  glowText("◀◀ 3 THÁNG TRƯỚC", 540, 760, 80, "#ffffff");
  out.restore();
}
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
const FANS = ["Ngọc_Trinh_9x", "boy_lanh_lung", "Sói_Ca", "Mèo_Mun", "Bé_Heo", "Kute_Gái"];
const CHEERS = ["VÔ ĐỐI!!!", "thần tượng ơi", "a ơi kb đi", "top 1 server nè", "đỉnh quá trời", "cho xin chữ ký"];

const SCENES = [
  // the peak, from the end of the season: one frame says where this is going
  { shots: ["dinh"], flat: true, draw(ts) {
    push(ts, 1.06, -0.012, 540, 1000, () => {
      plate("pl-san-khau", ts, 5);
      spot(200, NEON.pink, ts, 0.3); spot(540, NEON.gold, ts + 1, 0.3); spot(880, NEON.cyan, ts, 0.3);
      me("pg-than-sao", "ngau", 540, 1260 + bob(ts, 5, 10), 760);
      badge(80, NICK, 540, 470);
    });
    confetti(ts, [NEON.pink, NEON.cyan, NEON.gold, NEON.white]);
    chat(Array.from({ length: 14 }, (_, k) => [k * 0.32 - 1, FANS[k % FANS.length], CHEERS[k % CHEERS.length]]), ts, 40, 120, 1000, 3);
    glowText("TOP 1 SERVER", 540, 1530, 96, NEON.gold, { k: pop(0.4, ts) });
  } },
  // three months earlier: Tuấn walks up while the narrator speaks, and on his own line shoves Minh's bag off the desk
  { shots: ["lop"], draw(ts, i, u, line, v) {
    room(ts);
    face("pg-coi-ngoi", 720, 1290, 560, -1);
    const walkIn = Math.min(1, ts / 2.5), tx = -150 + 470 * sm(0, 1, walkIn);
    face("pg-tuan-dung", tx, 1290 + (walkIn < 1 ? hop(ts, 6, 8) : 0), 780, 1);
    // the notebook the last scene pays off, under the bag until Tuấn shoves it away
    notebook(720 + (DESK[0] - 840) * 1.12, 1290 + (DESK[1] - 1230) * 1.12, DESK[2] * 1.12, { rot: -0.1, squash: 0.45 });
    const k = line === 1 ? v : -1;
    if (k < 0) P("pc-cap", 640, 1000, 170);
    else { P("pc-cap", 640 + 520 * k, 1000 - 380 * k + 1100 * k * k, 170, { rot: 5 * k }); shards(640, 980, k, 18, ["#e8e8ea", "#c9ccd2", "#9aa0aa"]); }
    rewind(ts);
  } },
  // the net cafe: the last 5,000 dong buys an hour, the screen logs into the game
  { shots: ["net"], draw(ts) {
    cafe(ts);
    const w = 900, h = tall("pc-crt", w), x0 = 540 - w / 2, top = 1350 - h;
    out.save(); out.fillStyle = "#16181c"; out.fillRect(0, 1250, 1080, 670); out.restore();
    P("pc-crt", 540, 1350, w);
    const [sx, sy, sw, sh] = [x0 + SCREEN[0] * w, top + SCREEN[1] * h, SCREEN[2] * w, SCREEN[3] * h];
    out.save(); out.beginPath(); out.rect(sx, sy, sw, sh); out.clip();
    const g = out.createLinearGradient(sx, sy, sx, sy + sh); g.addColorStop(0, "#3a137a"); g.addColorStop(1, "#0d3a6b");
    out.fillStyle = g; out.fillRect(sx, sy, sw, sh);
    glowText("ĐĂNG NHẬP...", sx + sw / 2, sy + sh * 0.35, 60, NEON.cyan, { k: pop(0.3, ts) });
    glowText(NICK, sx + sw / 2, sy + sh * 0.62, 70, NEON.gold, { k: pop(1.2, ts) });
    out.restore();
    tag("5.000Đ = 1 GIỜ", 90, 300, -0.04, pop(0.6, ts), 60);
  } },
  // nine kicks in a row: the counter climbs, Minh is thrown out again and again
  { shots: ["kick"], flat: true, draw(ts) {
    plate("pl-sanh", ts, 4);
    const n = Math.min(9, 1 + Math.floor(ts / 0.33)), k = (ts % 0.33) / 0.33;
    const fly = n < 9 ? k : Math.min(1, (ts - 2.64) / 0.6);
    me("pg-than-dung", "buon", 540 + 900 * fly * fly, 1260, 730, { rot: 2.2 * fly * fly });
    chat(Array.from({ length: n }, (_, j) => [j * 0.33 - 1, null, `${NICK} bị mời ra khỏi phòng`]), ts, 40, 120, 1000, 4);
    glowText(`KICK x${n}`, 540, 760, 140, NEON.pink, { k: n === 9 ? pop(2.64, ts) : 1 });
  } },
  // the tenth room belongs to KingDance; the jeers run on through the silent hold
  { shots: ["che"], flat: true, draw(ts) {
    push(ts, 1, 0.018, 900, 1000, () => {
      plate("pl-san-khau", ts, 11);
      spot(200, NEON.pink, ts); spot(880, NEON.cyan, ts);
      side("pg-hotgirl", 300, 1250, 600, ts);
      side("pg-king", 640, 1250, 680, ts);
      glowText("CHỦ PHÒNG", 640, 540, 44, NEON.gold);
      me("pg-than-dung", "buon", 940, 1080 + bob(ts, 2, 4), 420);
      badge(1, NICK, 940, 640, 0.7);
    });
    chat([[0.2, null, "Vào phòng của KingDance"], [1.6, "KingDance", "đồ cùi đứng góc thôi nha"], [3.2, "HotGirl_9x", "lv1 mà tên Vô Đối =))"],
      [4.8, "KingDance", "thua thì tự out nha"], [6.4, null, "Trận đấu bắt đầu..."]], ts, 40, 120, 1000, 4);
  } },
  // the dance: the others dance until the chat turns, then stand still and stare; the arrow rows grow every bar
  { shots: ["nhay"], flat: true, draw(ts) {
    const now = window.NOW, from = barAfter(now - ts), b = beats(now, BPM) - beats(from, BPM);
    const still = ts > 6;
    push(ts, 1, 0.008, 540, 1000, () => {
      plate("pl-san-khau", ts, 16);
      spot(200, NEON.pink, ts, 0.25); spot(540, NEON.gold, ts + 2, 0.2); spot(880, NEON.cyan, ts, 0.25);
      side("pg-hotgirl", 170, 1180, 520, ts, { still });
      side("pg-king", 910, 1180, 560, ts, { still });
      const pose = b < 0 ? "pg-than-dung" : POSES[Math.floor(b) % 4];
      const lift = b < 0 ? 0 : -26 * Math.abs(Math.sin(Math.PI * b));
      me(pose, "ngau", 540, 1250 + lift, 720);
    });
    const { since, hits } = hud(now, BPM, from);
    if (since < 0.9) {
      const k = pop(0, since, 0.3) * (since > 0.6 ? 1 - (since - 0.6) / 0.3 : 1);
      glowText("PERFECT", 540, 420, 110, NEON.gold, { k });
      if (hits > 1) glowText(`x${hits} COMBO`, 540, 510, 60 + 4 * Math.min(hits, 8), NEON.cyan, { k });
    }
    chat([[3.0, "KingDance", "??"], [5.5, "HotGirl_9x", "khoan"], [8.0, "KingDance", "ko thể nào"], [10.5, "HotGirl_9x", "hack à"],
      [12.5, "KingDance", "TAO KHÔNG TIN"]], ts, 40, 120, 1000, 3);
  } },
  // KingDance loses in front of the room and storms out
  { shots: ["thang"], flat: true, draw(ts) {
    plate("pl-san-khau", ts, 5);
    confetti(ts, [NEON.pink, NEON.cyan, NEON.gold, NEON.white]);
    out.save();
    out.fillStyle = "rgba(18,10,42,.85)"; out.strokeStyle = NEON.gold; out.lineWidth = 5;
    out.beginPath(); out.roundRect(120, 110, 840, 270, 28); out.fill(); out.stroke();
    out.restore();
    glowText("KẾT QUẢ", 540, 170, 54, NEON.gold);
    [[NICK, NEON.gold], ["KingDance", "#ff6b6b"]].forEach(([nick, color], r) =>
      glowText(`${r + 1}.  ${nick}`, 190, 250 + r * 70, r ? 44 : 52, color, { align: "left", k: pop(0.2 + r * 0.3, ts) }));
    me("pg-than-dung", "vui", 420, 1270 + bob(ts, 4, 10), 700);
    const gone = Math.max(0, ts - 2.6);
    if (gone < 1) P("pg-king", 820 + 700 * gone * gone, 1250, wide("pg-king", 560), { shadow: 0, alpha: 1 - gone });
    chat([[1.2, "KingDance", "mai gặp lại m"], [2.6, null, "KingDance đã rời phòng"]], ts, 40, 1480, 1000, 2);
  } },
  // next morning: Tuấn brags from a desk top to the class, his back to Minh, who sits two desks behind with his head down
  { shots: ["sang"], draw(ts, i, u, line, v) {
    room(ts);
    face("pg-coi-ngoi", 840, 1230, 500, -1);
    notebook(DESK[0], DESK[1], DESK[2], { rot: -0.1, squash: 0.45 });
    face("pg-tuan-ngoi", 330, 1300 + (line === 1 ? bob(ts, 9, 6) : 0), 640, -1);
    // as Tuấn says "KingDance", the second word of his line
    if (line === 1) tag("KINGDANCE", 150, 520, -0.04, pop(0, v - 0.4), 56);
  } },
  // the shared secret: push in on Minh while his game badge lights up over his head in the real classroom (a faint
  // glowing avatar behind him washed out on the pale grey room and read as clutter); then Tuấn walks over and picks up
  // the notebook, the picture cuts to its cover with the nick on it, and stays frozen there under the title card while
  // the narrator teases what Minh did next
  { shots: ["bimat", "vo", "kết"], draw(ts, i, u) {
    const first = lenOf("bimat"), closeAt = durOf("vo") + 0.25;
    if (i === 2 || (i === 1 && u >= closeAt)) {
      const z = 1 + 0.05 * ((i === 1 ? u : lenOf("vo")) - closeAt);
      push(0, 2.4 * z, 0, DESK[0], DESK[1], () => room(0));
      out.save(); out.fillStyle = "rgba(15,17,22,.55)"; out.fillRect(0, 0, 1080, 1920); out.restore();
      notebook(540, 1000, 470 * z, { rot: -0.05 });
      out.save();
      if (i === 1) { out.fillStyle = `rgba(255,255,255,${Math.max(0, 0.8 - 5 * (u - closeAt))})`; out.fillRect(0, 0, 1080, 1920); }
      else { out.fillStyle = "rgba(20,22,28,.25)"; out.fillRect(0, 0, 1080, 1920); }
      out.restore();
      if (i === 2) tag("TẬP 2 · LỘ DIỆN?", 230, 1560, -0.03, pop(durOf("kết"), u), 64);
      return;
    }
    const k = 1 + 0.04 * Math.min(ts, first);
    const s = i === 1 ? u : -1; // seconds into Tuấn's line
    const walk = sm(0, 1, Math.min(1, Math.max(0, s)));
    const grab = s < 1 ? 0 : sm(0, 1, Math.min(1, (s - 1) / 0.4));
    const book = () => notebook(DESK[0] + (HAND[0] - DESK[0]) * grab, DESK[1] + (HAND[1] - DESK[1]) * grab, DESK[2] * (1 + 0.4 * grab),
      { rot: -0.1 + 0.1 * grab, squash: 0.45 + 0.55 * grab });
    push(0, k, 0, 840, 1100, () => {
      room(ts);
      face("pg-coi-ngoi", 840, 1230, 500, -1);
      if (!grab) book();
      if (s < 0) face("pg-tuan-ngoi", 330, 1300, 640, -1);
      else face("pg-tuan-dung", 330 + 270 * walk, 1300 + (walk < 1 ? hop(s, 6, 8) : 0), 700, 1);
      if (grab) book();
    });
    // over Minh's head as the push moves it, drawn outside the push so it stays below the title card; out as Tuấn speaks
    const hide = s < 0 ? 1 : Math.max(0, 1 - s / 0.12);
    if (hide > 0) badge(1, NICK, 840, 1100 - 385 * k, pop(1.6, ts) * hide);
  } },
];

start({ plates: PLATES, cuts: CUTS, scenes: SCENES, card: ["Tập 1 · Lv 1", "VÔ ĐỐI", ""] });
