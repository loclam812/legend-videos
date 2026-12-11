// The scenes of Vô Đối, episode 5 (Lv 30), "Thứ Bảy". The engine is giay/may.js; the layers are listed in anh.js.
// Game scenes are flat (no paper grain) and draw the chat, the HUD and the badge by code; real life is grey paper.
// Tuấn watches chú Ba's net cafe all Saturday; Minh, at the PC next to his, dances badly on a client's account until Tuấn
// laughs it off, then logs into Vô Đối, and Tuấn, his in-game friend as KingDance, sees him online from the next seat.
const BPM = 128; // keep in step with PIECES.dance.bpm in giay/nhac.js: the HUD follows the music's beat grid
const NICK = "x_VôĐối_x";
const PLATES = ["pl-san-khau", "pl-quan-net"];
const CUTS = ["pg-dau-vui", "pg-dau-ngau", "pg-than-dung", "pg-king", "pg-khach", "pc-crt", "pg-chu-ba", "pg-coi-dung",
  "pg-tuan-cuoi", "pg-tuan-canh", "pg-tuan-may", "pg-coi-may"];
// which way the generated pieces face, found by looking at them: 1 means the piece faces left as generated
const LEFT = { "chu-ba": 1, "coi-dung": 0, "tuan-cuoi": 0, "tuan-canh": 1, "tuan-may": 0, "coi-may": 1 };
// the black screen inside pc-crt's visible box: [left, top, width, height] as fractions, measured on the image (episode 1)
const SCREEN = [0.108, 0.138, 0.79, 0.642];

// pieces are sized by height: the poses are of different widths, and sized by width the arms-out pose came out small
const wide = (name, height) => (height * L[name].w) / L[name].h;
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

const SCENES = [
  // Saturday: Tuấn on a stool in the net cafe, arms crossed, watching every screen
  { shots: ["mo", "canh"], draw(ts, i, u) {
    push(0, 1 + 0.02 * ts, 0, 620, 1300, () => {
      cafe(ts);
      face("pg-tuan-canh", 640, 1660, 680, -1);
    });
    if (i === 0) tag("THỨ BẢY", 90, 330, -0.04, pop(0.2, ts), 60);
    if (i === 1) {
      tag("ĐỨA NÀO?", 110, 520, -0.05, pop(0.4, u), 58);
      tag("?", 120 + 160 * Math.floor(u / 0.9) % 640, 760, 0.1, pop(0.9 * Math.floor(u / 0.9), u), 70);
    }
  } },
  // chú Ba warns Minh under his breath
  { shots: ["chuba"], draw(ts) {
    push(0, 1.05 + 0.015 * ts, 0, 540, 1200, () => {
      cafe(ts);
      face("pg-chu-ba", 330, 1660, 860, 1);
      face("pg-coi-dung", 780, 1640, 780, -1);
    });
    tag("SUỴT...", 150, 520, -0.05, pop(0.3, ts), 56);
  } },
  // the only free PC is next to Tuấn's
  { shots: ["ngoi"], draw(ts) {
    push(0, 1 + 0.025 * ts, 0, 560, 1300, () => {
      cafe(ts);
      face("pg-tuan-canh", 280, 1660, 640, 1);
      face("pg-coi-may", MINH_PC[0], MINH_PC[1], MINH_PC[2], -1);
    });
    tag("MÁY TRỐNG", 560, 820, 0.04, pop(0.5, ts), 54);
  } },
  // on a client's account Minh misses on purpose: the avatar stumbles off the beat, the room laughs
  { shots: ["do"], flat: true, draw(ts) {
    const now = window.NOW, from = barAfter(now - ts), b = beats(now, BPM) - beats(from, BPM);
    plate("pl-san-khau", ts, 7);
    spot(200, NEON.pink, ts, 0.22); spot(880, NEON.cyan, ts, 0.22);
    // off the beat on purpose: the stumble lands between the taps
    const off = b < 0 ? 0 : Math.abs(Math.sin(Math.PI * (b + 0.5)));
    P("pg-khach", 540 + 30 * Math.sin(ts * 2.3), 1300 - 18 * off, wide("pg-khach", 640), { shadow: 0, rot: b < 0 ? 0 : 0.14 * Math.sin(ts * 3.1) });
    const { since, hits } = hud(now, BPM, from);
    if (b >= 0 && since < 0.9) {
      const k = pop(0, since, 0.3) * (since > 0.6 ? 1 - (since - 0.6) / 0.3 : 1);
      glowText(hits % 5 === 3 ? "BAD" : "MISS", 540 + 60 * Math.sin(hits * 1.7), 420, 110, "#ff6a6a", { k });
    }
    badge(8, "Bé_Heo", 540, 640, 1.1);
    chat([[1.2, "Sói_Ca", "Bé_Heo nay sao v =))"], [3.0, "Mèo_Mun", "gà thế"], [5.0, "Kute_Gái", "ai cho nó vào phòng v"]], ts, 40, 120, 1000, 3);
  } },
  // Tuấn laughs at thằng Còi's dancing, then goes back to his own PC beside him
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
  // relieved, Minh logs into Vô Đối: level 30, online; his one friend, KingDance, is online too, and challenges him
  { shots: ["vao"], draw(ts, i, u, line, v) {
    const said = durOf("vao"), first = window.CUT.find((c) => c.label === "vao").lines[0].dur;
    monitor(ts, (sx, sy, sw, sh) => {
      if (line === 1 && ts < said + 0.5) {
        glowText("BẠN BÈ (1)", sx + 30, sy + 60, 50, NEON.gold, { align: "left" });
        glowText("● KingDance", sx + 30, sy + 160, 58, "#6dff9a", { align: "left", k: pop(0.4, v) });
        glowText("Lv 20 · đang online", sx + 70, sy + 230, 34, "rgba(255,255,255,.7)", { align: "left", k: pop(1.0, v) });
        return;
      }
      if (ts < first * 0.7) {
        glowText("ĐĂNG NHẬP", sx + sw / 2, sy + sh * 0.3, 56, NEON.cyan);
        const typed = NICK.slice(0, Math.floor(Math.min(1, Math.max(0, ts - 0.3) / 1.2) * NICK.length));
        glowText(typed, sx + sw / 2, sy + sh * 0.6, 72, NEON.gold);
        return;
      }
      if (ts < said + 0.5) badge(30, NICK, sx + sw / 2, sy + sh * 0.42, 1.1);
      if (ts < said + 0.5) glowText("● ONLINE", sx + sw / 2, sy + sh * 0.72, 44, "#6dff9a", { k: pop(first * 0.7, ts) });
      if (ts > said + 0.5) {
        const k = pop(said + 0.5, ts, 0.25);
        out.save(); out.translate(sx + sw / 2, sy + sh / 2); out.scale(k, k);
        out.fillStyle = "rgba(18,10,42,.95)"; out.strokeStyle = NEON.gold; out.lineWidth = 5;
        out.beginPath(); out.roundRect(-sw * 0.42, -sh * 0.3, sw * 0.84, sh * 0.6, 24); out.fill(); out.stroke();
        glowText("KingDance", 0, -sh * 0.13, 54, NEON.gold);
        glowText("mời bạn SOLO", 0, sh * 0.01, 46, NEON.white);
        glowText("ĐỒNG Ý     TỪ CHỐI", 0, sh * 0.19, 38, NEON.cyan);
        out.restore();
      }
    });
  } },
  // Tuấn, at the next PC, shouts that Vô Đối is online; the push ends on Minh, frozen
  { shots: ["kết"], draw(ts, i, u) {
    const said = durOf("kết"), t = Math.min(u, said + 0.3);
    push(0, 1 + 0.22 * sm(0, 1, Math.min(1, t / 2.6)), 0, 760, 1250, () => {
      cafe(ts);
      twoPCs("pg-tuan-may", u < said ? bob(u, 28, 4) : 0);
    });
    badge(30, NICK, MINH_PC[0] + 30, 790, 1.2 * pop(0.6, u));
    if (u > said + 0.3) { out.save(); out.fillStyle = "rgba(20,22,28,.25)"; out.fillRect(0, 0, 1080, 1920); out.restore(); }
    tag("TẬP 6 · SOLO", 300, 1590, -0.03, pop(said + 0.8, u), 64);
  } },
];

start({ plates: PLATES, cuts: CUTS, scenes: SCENES, card: ["Tập 5 · Lv 30", "VÔ ĐỐI", ""] });
