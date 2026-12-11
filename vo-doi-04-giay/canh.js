// The scenes of Vô Đối, episode 4 (Lv 20), "Cày thuê cho kẻ thù". The engine is giay/may.js; the layers are listed in anh.js.
// Game scenes are flat (no paper grain) and draw the chat, the HUD and the badge by code; real life is grey paper.
// Minh logs into KingDance's account (the screens, inbox and friend list are drawn by code), dances the room silent as
// KingDance, ignores HotGirl's messages, and next morning Tuấn, furious, swears to watch the hired player on Saturday.
const BPM = 128; // keep in step with PIECES.dance.bpm in giay/nhac.js: the HUD follows the music's beat grid
const NICK = "x_VôĐối_x";
const PLATES = ["pl-sanh", "pl-san-khau", "pl-quan-net", "pl-lop-hoc"];
const CUTS = ["pg-dau-vui", "pg-dau-ngau", "pg-dau-buon", "pg-than-dung", "pg-hotgirl", "pg-king", "pc-crt", "pg-coi-ngoi",
  "pg-tuan-dung", "pg-coi-so", "pg-tuan-gian"];
// which way the generated pieces face, found by looking at them: 1 means the piece faces left as generated
const LEFT = { "coi-ngoi": 1, "tuan-dung": 0, "coi-so": 1, "tuan-gian": 0 };
const HEAD = { "pg-than-dung": [0.501, 0.435, 1.034] };
// the black screen inside pc-crt's visible box: [left, top, width, height] as fractions, measured on the image (episode 1)
const SCREEN = [0.108, 0.138, 0.79, 0.642];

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
// drawn enlarged: the plate came back on a sheet of paper with a pale border
const cafe = (ts) => { out.save(); out.translate(540, 960); out.scale(1.14, 1.14); out.translate(-540, -960); plate("pl-quan-net", ts, 9); out.restore(); };
// the net cafe monitor, close, with fn drawing the screen's contents into the clipped box (sx, sy, sw, sh)
function monitor(ts, fn, glow = 1) {
  // a slow push, so four screen shots in a row do not sit still
  const k = 1 + 0.02 * ts;
  out.save(); out.translate(540, 900); out.scale(k, k); out.translate(-540, -900);
  cafe(ts);
  const w = 900, h = tall("pc-crt", w), x0 = 540 - w / 2, top = 1350 - h;
  out.save(); out.fillStyle = "#16181c"; out.fillRect(0, 1250, 1080, 670); out.restore();
  P("pc-crt", 540, 1350, w);
  const [sx, sy, sw, sh] = [x0 + SCREEN[0] * w, top + SCREEN[1] * h, SCREEN[2] * w, SCREEN[3] * h];
  out.save(); out.beginPath(); out.rect(sx, sy, sw, sh); out.clip();
  const g = out.createLinearGradient(sx, sy, sx, sy + sh); g.addColorStop(0, "#3a137a"); g.addColorStop(1, "#0d3a6b");
  out.globalAlpha = glow; out.fillStyle = g; out.fillRect(sx, sy, sw, sh); out.globalAlpha = 1;
  fn(sx, sy, sw, sh);
  out.restore();
  out.restore();
}
const INBOX = [["Sói_Ca", "trả nợ đi thằng lừa"], ["Mèo_Mun", "t block m rồi"], ["Bé_Heo", "đồ chơi bẩn"], ["Kute_Gái", "đừng vào phòng t nữa"], ["boy_lanh_lung", "ai chơi với m"]];

const SCENES = [
  // Thursday: the enemy's name typed into the login box
  { shots: ["mo"], draw(ts) {
    monitor(ts, (sx, sy, sw, sh) => {
      glowText("ĐĂNG NHẬP", sx + sw / 2, sy + sh * 0.3, 56, NEON.cyan);
      const name = "KingDance", typed = name.slice(0, Math.floor(Math.min(1, Math.max(0, ts - 0.4) / 1.2) * name.length));
      glowText(typed, sx + sw / 2, sy + sh * 0.6, 76, NEON.gold);
    });
    tag("THỨ NĂM", 90, 330, -0.04, pop(0.2, ts), 60);
  } },
  // his inbox: insults, one after another
  { shots: ["thu"], draw(ts) {
    monitor(ts, (sx, sy, sw, sh) => {
      glowText("HỘP THƯ (23)", sx + 30, sy + 44, 46, NEON.gold, { align: "left" });
      INBOX.forEach(([who, text], n) => {
        if (ts < 0.3 + 0.45 * n) return;
        glowText(`${who}: ${text}`, sx + 30, sy + 115 + n * 62, 37, n % 2 ? "#ff8a8a" : NEON.white, { align: "left" });
      });
    });
  } },
  // his friend list: empty
  { shots: ["ban"], draw(ts) {
    monitor(ts, (sx, sy, sw, sh) => {
      glowText("BẠN BÈ (0)", sx + sw / 2, sy + sh * 0.3, 56, NEON.gold);
      glowText("Chưa có ai", sx + sw / 2, sy + sh * 0.6, 44, "rgba(255,255,255,.6)", { k: pop(0.5, ts) });
    });
  } },
  // that night, KingDance's avatar dances perfectly, the room watching, his level ticking to 20
  { shots: ["nhay"], flat: true, draw(ts) {
    const now = window.NOW, from = barAfter(now - ts), b = beats(now, BPM) - beats(from, BPM);
    push(ts, 1, 0.008, 540, 1000, () => {
      plate("pl-san-khau", ts, 12);
      spot(200, NEON.pink, ts, 0.25); spot(540, NEON.gold, ts + 2, 0.2); spot(880, NEON.cyan, ts, 0.25);
      side("pg-hotgirl", 170, 1180, 520, ts, { still: ts > 5 });
      P("pg-king", 560, 1250 - (b < 0 ? 0 : 30 * Math.abs(Math.sin(Math.PI * b))), wide("pg-king", 720), { shadow: 0, rot: b < 0 ? 0 : 0.06 * Math.sin(Math.PI * b) });
    });
    const { since, hits } = hud(now, BPM, from);
    if (since < 0.9) {
      const k = pop(0, since, 0.3) * (since > 0.6 ? 1 - (since - 0.6) / 0.3 : 1);
      glowText("PERFECT", 540, 420, 110, NEON.gold, { k });
      if (hits > 1) glowText(`x${hits} COMBO`, 540, 510, 60 + 4 * Math.min(hits, 8), NEON.cyan, { k });
    }
    badge(Math.min(20, 17 + Math.floor(Math.max(0, ts - 1) / 2.4)), "KingDance", 560, 640, 1.1);
    chat([[2.0, "Sói_Ca", "King hôm nay sao v"], [4.0, "HotGirl_9x", "đỉnh thế"], [6.5, "Mèo_Mun", "ai đang chơi nick này v =))"]], ts, 40, 120, 1000, 3);
  } },
  // HotGirl_9x, who laughed at Vô Đối, writes to KingDance
  { shots: ["gai"], flat: true, draw(ts) {
    plate("pl-sanh", ts, 6);
    side("pg-hotgirl", 260, 1420, 640, ts, { still: 1 });
    out.save(); out.fillStyle = "rgba(18,10,42,.92)"; out.strokeStyle = NEON.pink; out.lineWidth = 5;
    out.beginPath(); out.roundRect(380, 300, 640, 560, 30); out.fill(); out.stroke(); out.restore();
    glowText("HotGirl_9x", 420, 360, 44, NEON.pink, { align: "left" });
    [["a King ơi", 0.4], ["nhảy đỉnh quá <3", 1.4], ["mai dạy e nha", 2.6], ["a ơi rep e đi mà", 3.8]].forEach(([text, at], n) => {
      if (ts < at) return;
      glowText(text, 420, 450 + n * 90, 46, NEON.white, { align: "left", k: pop(at, ts, 0.2) });
    });
  } },
  // he logs out without answering; the screen collapses to a line and goes dark
  { shots: ["tat"], draw(ts) {
    const off = Math.max(0, Math.min(1, (ts - 1.2) / 0.4));
    monitor(ts, (sx, sy, sw, sh) => {
      if (off < 1) glowText("ĐĂNG XUẤT", sx + sw / 2, sy + sh / 2, 60, NEON.cyan, { k: 1 - off });
      out.fillStyle = "#050608"; out.fillRect(sx, sy, sw, sh * off / 2); out.fillRect(sx, sy + sh - sh * off / 2, sw, sh * off / 2);
    });
  } },
  // next morning: Tuấn, furious, slams the desk; Minh sits frozen two desks behind
  { shots: ["sang", "kết"], draw(ts, i, u, line) {
    const said = i === 1 ? durOf("kết") : 0, t = i === 1 ? Math.min(u, said + 0.3) : u;
    const shout = i === 1 || line === 1;
    const k = i === 0 ? 1 + 0.015 * u : 1.1 + 0.25 * sm(0, 1, Math.min(1, t / 2.5));
    push(0, k, 0, i === 0 ? 600 : 820, 1050, () => {
      room(ts);
      face(shout ? "pg-coi-so" : "pg-coi-ngoi", 840, 1230, 500, -1);
      face("pg-tuan-gian", 380, 1300 + (shout ? bob(t, 30, 4) : 0), 680, 1);
    });
    if (i === 1 && u > said + 0.3) { out.save(); out.fillStyle = "rgba(20,22,28,.25)"; out.fillRect(0, 0, 1080, 1920); out.restore(); }
    if (i === 1) tag("TẬP 5 · THỨ BẢY", 260, 1590, -0.03, pop(said + 0.8, u), 60);
  } },
];

start({ plates: PLATES, cuts: CUTS, scenes: SCENES, card: ["Tập 4 · Lv 20", "VÔ ĐỐI", ""] });
