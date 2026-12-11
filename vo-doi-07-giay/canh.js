// The scenes of Vô Đối, episode 7 (Lv 38), "Mây Trắng". The engine is giay/may.js; the layers are listed in anh.js.
// Game scenes are flat (no paper grain) and draw the chat, the HUD and the badge by code; real life is grey paper.
// A whisper from Mây_Trắng saves Minh from Tuấn's question; she waits for Vô Đối every night, then asks to meet at chú
// Ba's net cafe, where Tuấn keeps watch and a boy at the far PC types "<3".
const BPM = 128; // keep in step with PIECES.dance.bpm in giay/nhac.js: the HUD follows the music's beat grid
const NICK = "x_VôĐối_x";
const PLATES = ["pl-san-khau", "pl-quan-net", "pl-sanh"];
const CUTS = ["pg-dau-vui", "pg-dau-ngau", "pg-than-dung", "pg-than-a", "pg-than-b", "pg-than-c", "pg-may-trang", "pc-crt",
  "pg-tuan-cuoi", "pg-tuan-canh", "pg-tuan-may", "pg-coi-may", "pg-coi-may-cuoi", "pg-ban-may"];
// which way the generated pieces face, found by looking at them: 1 means the piece faces left as generated
const LEFT = { "tuan-cuoi": 0, "tuan-canh": 1, "tuan-may": 0, "coi-may": 1, "coi-may-cuoi": 1, "ban-may": 1 };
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

const SCENES = [
  // Tuấn, on his stool, turns to Minh
  { shots: ["mo"], draw(ts) {
    push(0, 1.15 + 0.03 * ts, 0, 520, 1250, () => {
      cafe(ts);
      face("pg-tuan-canh", 300, 1660, 640, 1);
      face("pg-coi-may", MINH_PC[0], MINH_PC[1], MINH_PC[2], -1);
    });
  } },
  // at that second a whisper from a stranger lights the screen
  { shots: ["tin"], draw(ts) {
    monitor(ts, (sx, sy, sw, sh) => whisper(sx, sy, sw, sh, ts, [[0.3, "chào Vô Đối ^^"], [1.1, "bạn nhảy đẹp lắm"]]));
    tag("TING!", 120, 420, -0.05, pop(0.3, ts), 60);
  } },
  // Minh says he is chatting with a girl
  { shots: ["noi"], draw(ts) {
    push(0, 1.08 + 0.02 * ts, 0, 620, 1250, () => {
      cafe(ts);
      face("pg-tuan-canh", 300, 1660, 640, 1);
      face("pg-coi-may", MINH_PC[0], MINH_PC[1], MINH_PC[2], -1);
    });
  } },
  // Tuấn laughs and goes back to his own PC
  { shots: ["cuoi"], draw(ts, i, u, line) {
    push(0, 1.02 + 0.015 * ts, 0, 560, 1300, () => {
      cafe(ts);
      if (line === 0) {
        face("pg-tuan-cuoi", 300, 1660 + bob(ts, 18, 5), 760, 1);
        face("pg-coi-may", MINH_PC[0], MINH_PC[1], MINH_PC[2], -1);
      } else twoPCs("pg-tuan-may");
    });
    if (line === 0) tag("HA HA HA", 90, 520, -0.06, pop(0.5, u), 60);
  } },
  // her profile: the stranger who saved him
  { shots: ["cuu"], draw(ts) {
    monitor(ts, (sx, sy, sw, sh) => {
      P("pg-may-trang", sx + sw * 0.28, sy + sh * 0.97, wide("pg-may-trang", sh * 0.85), { shadow: 0 });
      badge(25, MAY, sx + sw * 0.68, sy + sh * 0.3, 1.0);
      glowText("Bạn bè: 3", sx + sw * 0.68, sy + sh * 0.5, 36, NEON.white);
      glowText("Lời nhắn: ☁ ^^", sx + sw * 0.68, sy + sh * 0.64, 36, "#bfe0ff");
    });
  } },
  // night after night she waits for Vô Đối: the two dance as a pair, hearts rising, his level climbing to 38
  { shots: ["ngay"], flat: true, draw(ts) {
    const now = window.NOW, from = barAfter(now - ts), b = beats(now, BPM) - beats(from, BPM);
    plate(ts < 4 ? "pl-sanh" : "pl-san-khau", ts, 7);
    spot(250, NEON.cyan, ts, 0.22); spot(830, NEON.pink, ts, 0.22);
    const pose = b < 0 ? "pg-than-dung" : POSES[Math.floor(b) % 4];
    me(pose, "vui", 340, 1300 - (b < 0 ? 0 : 22 * Math.abs(Math.sin(Math.PI * b))), 560);
    P("pg-may-trang", 760, 1300 - (b < 0 ? 0 : 18 * Math.abs(Math.sin(Math.PI * b))), wide("pg-may-trang", 580), { shadow: 0, rot: 0.04 * Math.sin(ts * 3) });
    hearts(ts, 550, 900);
    badge(Math.min(38, 35 + Math.floor(ts / 2.4)), NICK, 340, 640, 1.0);
    badge(26, MAY, 760, 640, 1.0);
    hud(now, BPM, from);
    tag(`ĐÊM ${1 + Math.min(3, Math.floor(ts / 2.4))}`, 90, 470, -0.04, 1, 56);
    chat([[0.8, MAY, "Vô Đối ơi ^^ t chờ nãy giờ"], [3.2, MAY, "tặng bạn 1 bông hồng 🌹"], [5.6, "Sói_Ca", "ơ có đôi à =))"]], ts, 40, 120, 1000, 3);
  } },
  // Minh at his PC, smiling at the screen
  { shots: ["duy"], draw(ts) {
    push(0, 1.15 + 0.03 * ts, 0, 700, 1250, () => {
      cafe(ts);
      face("pg-coi-may-cuoi", 620, 1640, 640, -1);
    });
  } },
  // then she asks to meet: Saturday, at chú Ba's net cafe
  { shots: ["hen"], draw(ts) {
    monitor(ts, (sx, sy, sw, sh) => whisper(sx, sy, sw, sh, ts, [[0.4, "thứ Bảy này"], [0.4, "mình gặp nhau nhé?"], [1.6, "mình hay ngồi"], [1.6, "quán net chú Ba ^^"]]));
  } },
  // Saturday at chú Ba's: Tuấn on his stool, keeping watch; at the far PC a boy grins and types <3
  { shots: ["kết"], draw(ts, i, u) {
    const said = durOf("kết"), t = Math.min(u, said + 0.3);
    push(0, 1 + 0.12 * sm(0, 1, Math.min(1, t / 3)), 0, 760, 1300, () => {
      cafe(ts);
      face("pg-tuan-canh", 280, 1660, 600, -1);
      face("pg-ban-may", 800, 1640, 560, -1);
    });
    tag("THỨ BẢY", 90, 740, -0.04, pop(0.2, u), 60);
    tag("<3", 820, 940, 0.08, pop(said * 0.6, u), 72);
    if (u > said + 0.3) { out.save(); out.fillStyle = "rgba(20,22,28,.25)"; out.fillRect(0, 0, 1080, 1920); out.restore(); }
    tag("TẬP 8 · CUỘC HẸN", 260, 1590, -0.03, pop(said + 0.8, u), 62);
  } },
];

start({ plates: PLATES, cuts: CUTS, scenes: SCENES, card: ["Tập 7 · Lv 38", "VÔ ĐỐI", ""] });
