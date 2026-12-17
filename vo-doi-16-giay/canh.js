// The scenes of Vô Đối, episode 16 (Lv 56), "HotGirl". The engine is giay/may.js; the layers are listed in anh.js.
// Real life only, in grey paper: two PCs in a row along the wall at chú Ba's, both facing left, HotGirl at the left one
// and Minh at PC 9 on the right, so her back is right beside his screen. Her login and her whispers to Vô Đối are drawn
// by code on a monitor. The first tag is on screen from frame 0: it does not pop in.
const PLATES = ["pl-quan-net"];
const CUTS = ["pg-gai-may", "pg-gai-quay", "pg-coi-may", "pg-hotgirl", "pc-crt"];
// which way the generated pieces face, found by looking at them: 1 means the piece faces left as generated
const LEFT = { "gai-may": 1, "gai-quay": 1, "coi-may": 1 };
const HOT = "HotGirl_9x";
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
const shake = (t, len = 0.8, amp = 14) => (t < len ? amp * (1 - t / len) * Math.sin(t * 55) : 0);
const dim = (a) => { out.save(); out.fillStyle = `rgba(20,22,28,${a})`; out.fillRect(0, 0, 1080, 1920); out.restore(); };
// drawn enlarged: the plate came back on a sheet of paper with a pale border
const cafe = (ts) => {
  out.save(); out.translate(540, 960); out.scale(1.14, 1.14); out.translate(-540, -960); plate("pl-quan-net", ts, 9); out.restore();
  out.save(); out.fillStyle = "#16181c"; out.fillRect(0, 1500, 1080, 420); out.restore();
};
// two PCs in a row, both facing left: her back is right beside Minh's screen. `turned` swaps her for the piece turned
// round towards Minh, laughing.
const GIRL_PC = [290, 1640, 560], MINH_PC = [800, 1640, 580];
const row = (ts, turned = false) => {
  cafe(ts);
  if (turned) face("pg-gai-quay", 330, 1650, 640, 1);
  else face("pg-gai-may", GIRL_PC[0], GIRL_PC[1], GIRL_PC[2], -1);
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
// a whisper window from HotGirl on Minh's screen, in her pink: each line popping in at its time
function whisper(sx, sy, sw, sh, ts, lines) {
  out.fillStyle = "rgba(255,236,246,.96)"; out.strokeStyle = NEON.pink; out.lineWidth = 5;
  out.beginPath(); out.roundRect(sx + sw * 0.06, sy + sh * 0.12, sw * 0.88, sh * 0.76, 24); out.fill(); out.stroke();
  out.fillStyle = "#b0306f"; out.font = `800 46px ${UI_FONT}`; out.textAlign = "left"; out.fillText(`♥ ${HOT}`, sx + sw * 0.12, sy + sh * 0.27);
  lines.forEach(([at, text], n) => {
    if (ts < at) return;
    out.save(); out.globalAlpha = Math.min(1, (ts - at) / 0.2);
    out.fillStyle = "#3a2433"; out.font = `600 44px ${UI_FONT}`; out.fillText(text, sx + sw * 0.12, sy + sh * (0.43 + 0.14 * n));
    out.restore();
  });
}

const SCENES = [
  // frame 0: the girl at the next PC asks; then Minh, frozen at his own
  { shots: ["mo"], draw(ts, i, u, line) {
    if (line === 0) {
      push(0, 1.08 + 0.02 * ts, 0, 540, 1350, () => row(ts));
      tag("CÓ AI NGỒI CHƯA?", 90, 600, -0.05, 1, 64);
    } else {
      push(0, 1.35 + 0.04 * ts, 0, 820, 1350, () => row(ts));
      tag("CH... CHƯA Ạ.", 380, 620, 0.04, pop(firstLine("mo") + 0.2, u), 62);
    }
  } },
  // her screen: the nick Minh knows from the first night
  { shots: ["nick"], draw(ts) {
    monitor(ts, (sx, sy, sw, sh) => {
      P("pg-hotgirl", sx + sw * 0.28, sy + sh * 0.97, wide("pg-hotgirl", sh * 0.85), { shadow: 0 });
      badge(41, HOT, sx + sw * 0.68, sy + sh * 0.3, pop(0.6, ts));
      glowText("Đăng nhập...", sx + sw * 0.68, sy + sh * 0.55, 36, NEON.white, { k: ts < 1.2 ? 1 : 0 });
      glowText("Online ●", sx + sw * 0.68, sy + sh * 0.55, 36, "#7dffb0", { k: ts < 1.2 ? 0 : pop(1.2, ts) });
    });
    tag(HOT, 120, 420, -0.05, pop(0.8, ts), 66);
  } },
  // on Minh's screen, a foot from her back
  { shots: ["tin"], draw(ts) {
    monitor(ts, (sx, sy, sw, sh) => whisper(sx, sy, sw, sh, ts, [[0.3, "em tới quán chú Ba"], [0.3, "rồi nè ^^"], [1.3, "anh ngồi máy nào?"]]));
  } },
  // his PC pings at her back; she asks, he lies
  { shots: ["ting"], draw(ts, i, u, line) {
    if (line === 0) {
      push(0, 1.12 + 0.02 * ts, 0, 600, 1350, () => row(ts));
      tag("TING!", 640 + shake(ts, 1, 8), 600, 0.06, pop(0.1, ts), 64);
    } else {
      push(0, 1.4 + 0.04 * ts, 0, 820, 1350, () => row(ts));
      tag("MÁY LỖI", 380, 620, 0.04, pop(firstLine("ting") + 0.2, u), 64);
    }
  } },
  // she leans back to look at his screen; he shuts the whisper window just in time, leaving the empty lobby
  { shots: ["xem"], draw(ts, i, u, line, v) {
    if (line === 0) {
      push(0, 1.3 + 0.05 * ts, 0, 560, 1350, () => row(ts, true));
      tag("ĐÂU, CHỊ XEM NÀO.", 90, 600, -0.05, pop(0.2, ts), 62);
      return;
    }
    monitor(ts, (sx, sy, sw, sh) => {
      const k = 1 - Math.min(1, v / 0.35);
      if (k > 0) {
        out.save(); out.translate(sx + sw / 2, sy + sh / 2); out.scale(k, k); out.translate(-(sx + sw / 2), -(sy + sh / 2));
        whisper(sx, sy, sw, sh, 99, [[0, "em tới quán chú Ba"], [0, "rồi nè ^^"], [0, "anh ngồi máy nào?"]]);
        out.restore();
        return;
      }
      glowText("SẢNH CHỜ", sx + 30, sy + 60, 44, NEON.gold, { align: "left" });
      ["Phòng 1 · Nhảy đôi · 4/6", "Phòng 2 · Solo · 2/2", "Phòng 3 · Luyện tập · 1/6"].forEach((text, n) => {
        out.fillStyle = "rgba(255,255,255,.1)"; out.fillRect(sx + 20, sy + 100 + 76 * n, sw - 40, 62);
        glowText(text, sx + 36, sy + 143 + 76 * n, 34, NEON.white, { align: "left" });
      });
    });
    tag("MỘT GIÂY", 120, 420, -0.05, pop(0.5, v), 62);
  } },
  // she turns round on her stool and laughs at the boy nobody writes to
  { shots: ["cuoi"], draw(ts, i, u, line) {
    push(0, 1.2 + 0.03 * ts, 0, 480, 1350, () => row(ts, true));
    if (line === 0) tag("HA HA", 90, 600, -0.05, pop(0.4, ts), 66);
    else tag("LẦN THỨ HAI", 90, 600, -0.04, pop(firstLine("cuoi") + 0.2, u), 64);
  } },
  // one more whisper, held into the last line so it can be read; then the two of them side by side
  { shots: ["kết"], draw(ts, i, u) {
    const said = durOf("kết"), cut = firstLine("kết") + 1.3;
    if (u < cut) {
      monitor(ts, (sx, sy, sw, sh) => whisper(sx, sy, sw, sh, ts, [[0, "anh ngồi máy nào?"], [0.5, "giải đấu tuần sau"], [0.5, "anh có đánh không?"], [1.3, "em cổ vũ anh ^^"]]));
    } else {
      push(0, 1.04 + 0.08 * sm(0, 1, Math.min(1, (u - cut) / 2.5)), 0, 560, 1350, () => row(ts));
      tag("NGAY BÊN CẠNH", 90, 600, -0.04, pop(cut + 0.2, u), 64);
    }
    if (u > said + 0.3) dim(0.25);
    tag("TẬP 17 · GIẢI ĐẤU", 180, 1590, -0.03, pop(said + 0.8, u), 60);
  } },
];

start({ plates: PLATES, cuts: CUTS, scenes: SCENES, card: ["Tập 16 · Lv 56", "VÔ ĐỐI", ""] });
