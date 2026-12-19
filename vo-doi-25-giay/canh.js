// The scenes of Vô Đối, episode 25 (Lv 69), "Cái tên". The engine is giay/may.js; the layers are listed in anh.js.
// Real life is grey paper; the game is flat. Minh alone at his PC at chú Ba's at night; HotGirl's whispers and his reply
// drawn by code on the monitor, as in episode 16; the cup's result notice over the lobby, as the cup notice of episode 17.
// The first frame and the last are both the whisper window, so the Short loops. The first tag is on screen from frame 0.
const NICK = "x_VôĐối_x";
const HOT = "HotGirl_9x";
const PLATES = ["pl-quan-net", "pl-sanh"];
const CUTS = ["pg-coi-may", "pg-hotgirl", "pc-crt"];
// which way the generated pieces face, found by looking at them: 1 means the piece faces left as generated
const LEFT = { "coi-may": 1 };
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
// Minh alone at PC 9, late: Tuấn is at the hospital
const alone = (ts) => { cafe(ts); face("pg-coi-may", 460, 1640, 600, -1); };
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
// the whisper window with HotGirl, in her pink: rows of [at, text, who], who unset for her, "me" for Minh's reply typed
// letter by letter from `at`, "sys" for the game's own grey line
const INK = { her: "#3a2433", me: "#7a5a00", sys: "#5e5468" };
function whisper(sx, sy, sw, sh, ts, rows) {
  out.fillStyle = "rgba(255,236,246,.96)"; out.strokeStyle = NEON.pink; out.lineWidth = 5;
  out.beginPath(); out.roundRect(sx + sw * 0.06, sy + sh * 0.1, sw * 0.88, sh * 0.8, 24); out.fill(); out.stroke();
  out.fillStyle = "#b0306f"; out.font = `800 46px ${UI_FONT}`; out.textAlign = "left"; out.fillText(`♥ ${HOT}`, sx + sw * 0.12, sy + sh * 0.23);
  rows.forEach(([at, text, who = "her"], n) => {
    if (ts < at) return;
    const shown = who === "me" ? `${NICK}: ${text.slice(0, Math.floor((ts - at) / 0.12))}` : text;
    out.save(); out.globalAlpha = who === "me" ? 1 : Math.min(1, (ts - at) / 0.2);
    out.fillStyle = INK[who]; out.font = `${who === "her" ? 600 : 800} ${who === "sys" ? 36 : 42}px ${UI_FONT}`;
    out.fillText(shown, sx + sw * 0.12, sy + sh * (0.38 + 0.12 * n));
    out.restore();
  });
}
// a dark panel over the lobby, for the result notice
const panel = (x, y, w, h, stroke = NEON.gold) => {
  out.save(); out.fillStyle = "rgba(10,8,30,.84)"; out.strokeStyle = stroke; out.lineWidth = 5;
  out.beginPath(); out.roundRect(x, y, w, h, 26); out.fill(); out.stroke(); out.restore();
};
const TOMORROW = ["mai tan học, em đợi anh", "ở cổng trường ^^"];

const SCENES = [
  // frame 0: her whisper on Minh's screen; then Minh, frozen at the keys
  { shots: ["mo"], draw(ts, i, u, line) {
    if (line === 0) {
      monitor(ts, (sx, sy, sw, sh) => whisper(sx, sy, sw, sh, ts, [[0, "anh Vô Đối ơi,"], [0, "tên thật của anh là"], [0, "Nguyễn Văn Tuấn ạ?"]]));
      tag("NGUYỄN VĂN TUẤN?", 90, 420, -0.05, 1, 66);
    } else {
      push(0, 1.3 + 0.04 * ts, 0, 560, 1350, () => alone(ts));
      tag("KHÔNG PHẢI...", 90, 600, -0.04, pop(firstLine("mo") + 0.2, u), 64);
    }
  } },
  // the cup's result notice over the lobby: the champion's nick and the name on the prize form
  { shots: ["bang"], flat: true, draw(ts) {
    plate("pl-sanh", ts, 4);
    panel(80, 300, 920, 780);
    glowText("KẾT QUẢ GIẢI ĐẤU", 540, 410, 70, NEON.gold, { k: pop(0.2, ts) });
    glowText("VÔ ĐỊCH", 540, 520, 56, NEON.cyan, { k: pop(0.5, ts) });
    badge(69, NICK, 540, 660, 1.4 * pop(0.8, ts));
    glowText("Người nhận giải:", 540, 870, 48, NEON.white, { k: pop(1.6, ts) });
    glowText("Nguyễn Văn Tuấn", 540, 980, 72, NEON.pink, { k: pop(2.2, ts) });
    tag("CẢ SERVER TIN", 90, 230, -0.04, pop(3.4, ts), 60);
  } },
  // two more whispers: she has found his school
  { shots: ["tim"], draw(ts, i, u) {
    const next = firstLine("tim") + 0.1;
    monitor(ts, (sx, sy, sw, sh) => whisper(sx, sy, sw, sh, ts, [[0.2, "em hỏi ra trường anh"], [0.2, "rồi nhé"], [next, TOMORROW[0]], [next, TOMORROW[1]]]));
    tag("MAI, CỔNG TRƯỜNG", 90, 420, -0.05, pop(next + 0.4, u), 62);
  } },
  // Minh, close: no way out
  { shots: ["roi"], draw(ts, i, u, line) {
    push(0, 1.4 + 0.05 * ts, 0, 560, 1300, () => alone(ts));
    if (line === 0) tag("VẬY ANH LÀ AI?", 90, 600, -0.05, pop(0.3, ts), 64);
    else tag("MAI, TUẤN GẶP CÔ ẤY", 90, 600, -0.04, pop(firstLine("roi") + 0.2, u), 58);
  } },
  // his reply, typed; then the game's line: she has gone. Back to the whisper window of frame 0.
  { shots: ["kết"], draw(ts, i, u) {
    const said = durOf("kết"), gone = firstLine("kết") + 0.2;
    monitor(ts, (sx, sy, sw, sh) => whisper(sx, sy, sw, sh, ts, [[0, TOMORROW[0]], [0, TOMORROW[1]], [0.3, "đừng đến", "me"], [gone, `${HOT} đã thoát.`, "sys"]]));
    if (u > said + 0.3) dim(0.25);
    tag("TẬP 26 · CỔNG TRƯỜNG", 120, 1590, -0.03, pop(said + 0.8, u), 58);
  } },
];

start({ plates: PLATES, cuts: CUTS, scenes: SCENES, card: ["Tập 25 · Lv 69", "VÔ ĐỐI", ""] });
