// The scenes of "Chuyện quán net chú Ba", "Máy số mười ba". The engine is giay/may.js; the layers are listed in anh.js and the
// helpers are those of quan-net-05-giay and quan-net-06-giay. The sign, the light of the screen, the keyboard, the boy's note
// and the winter rain are drawn by code.
const PLATES = ["pl-quan-net", "pl-quay", "pl-cua-quan"];
const CUTS = ["pg-chu-ba", "pg-chu-ba-mat", "pg-sang-mat-gian", "pg-be-dua", "pc-ban-trong", "pc-crt", "pg-ti-dung", "pg-ti-mat", "pg-ti-may", "pg-ti-bao", "pg-ba-chau"];
// the pieces that face right as generated, found by looking at them; the others face left
const RIGHT = new Set(["pg-ti-dung", "pg-ti-mat", "pg-ti-bao"]);
const wide = (name, height) => (height * L[name].w) / L[name].h;
// a piece of this height facing `dir` (1 right, -1 left)
const face = (name, x, y, height, dir, opts = {}) => P(name, x, y, wide(name, height), { ...opts, flip: RIGHT.has(name) === (dir > 0) ? 0 : 1 });
const lineDur = (label, n) => window.CUT.find((c) => c.label === label).lines[n].dur;
const dim = (a) => { out.save(); out.fillStyle = `rgba(14,16,22,${a})`; out.fillRect(-OW, -OH, OW * 3, OH * 3); out.restore(); };
// whatever fn draws, out of focus: the backdrop behind a close-up
const soft = (px, fn) => { out.save(); out.filter = `blur(${px}px)`; fn(); out.restore(); };
// one step up and down, from `at`
const jump = (at, t, h = 70, d = 0.34) => (t < at || t > at + d ? 0 : -Math.sin((Math.PI * (t - at)) / d) * h);
const shadow = (x, y, w, a = 0.4) => { out.save(); out.fillStyle = `rgba(6,8,12,${a})`; out.beginPath(); out.ellipse(x, y, w, w * 0.12, 0, 0, 7); out.fill(); out.restore(); };
// drawn enlarged: the plate came back on a sheet of paper with a pale border
const cafe = (ts) => {
  out.save(); out.translate(540, 960); out.scale(1.14, 1.14); out.translate(-540, -960); plate("pl-quan-net", ts, 9); out.restore();
  out.save(); out.fillStyle = "#16181c"; out.fillRect(-OW, 1500, OW * 3, OH); out.restore();
};
// the light of a screen on whoever sits at it; `fight` makes it flash like a shooting game
function glow(x, y, r, ts, fight = 0, alpha = 1) {
  const a = alpha * (0.5 + 0.1 * Math.sin(ts * 23) + 0.07 * Math.sin(ts * 7.3));
  const hot = fight && Math.sin(ts * 31) > 0.72;
  const g = out.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, hot ? `rgba(255,214,150,${a})` : `rgba(150,200,255,${a})`); g.addColorStop(1, "rgba(150,200,255,0)");
  out.save(); out.globalCompositeOperation = "screen"; out.fillStyle = g; out.fillRect(x - r, y - r, r * 2, r * 2); out.restore();
}
const others = (ts) => { glow(250, 1010, 150, ts + 3, 0, 0.6); glow(820, 1090, 170, ts + 7, 1, 0.5); };
const room = (ts) => { cafe(ts); others(ts); };
// a face filling the frame over the room out of focus, its chest running off the bottom of the frame
function closeUp(name, ts, back, { dir = 1, shake = 0, zoom = 1, w = 1060, x = 540, y = 1960, dark = 0.28 } = {}) {
  view(540, 960, zoom, () => {
    soft(14, back); dim(dark);
    out.save(); out.translate(x + shake * Math.sin(ts * 33), y); out.scale(1, 1 + 0.006 * Math.sin(ts * 2.4));
    P(name, 0, 0, w, { rot: shake * 0.002 * Math.sin(ts * 27), flip: RIGHT.has(name) === (dir > 0) ? 0 : 1 });
    out.restore();
  });
}
// a wide plate cropped to the tall frame around the share `at` of its width
const crop = (name, at, k = 1) => { const l = L[name], h = OH * k, w = (h * l.width) / l.height; out.drawImage(l, 540 - w * at, 960 - h / 2, w, h); };
const warm = (color) => { out.save(); out.globalCompositeOperation = "multiply"; out.fillStyle = color; out.fillRect(-OW, -OH, OW * 3, OH * 3); out.restore(); };
const wood = (y) => { for (const [c, dy, h] of [["#24272c", 215, 900], ["#5d4630", 0, 215], ["#8a6a49", 0, 40]]) { out.fillStyle = c; out.fillRect(-300, y + dy, 1700, h); } };
const counter = (ts, fn) => { crop("pl-quay", 0.5, 1.12); dim(0.12); face("pg-chu-ba", 830, 1640 + 2 * Math.sin(ts * 1.6), 860, -1); wood(1500); if (fn) fn(); };
const COLD = "rgb(206,220,240)";

// the sign, centred on (x, y): a page of a school notebook, taped at the top
function sign(x, y, w, rot = -0.05) {
  const h = w * 0.62;
  out.save(); out.translate(x, y); out.rotate(rot);
  out.shadowColor = "rgba(6,8,12,.55)"; out.shadowBlur = w * 0.05; out.shadowOffsetY = w * 0.025; out.fillStyle = "#f4eedb"; out.fillRect(-w / 2, -h / 2, w, h); out.shadowColor = "transparent";
  out.strokeStyle = "rgba(70,110,170,.3)"; out.lineWidth = w * 0.005; for (let n = 1; n < 7; n++) { out.beginPath(); out.moveTo(-w / 2, -h / 2 + (h * n) / 7); out.lineTo(w / 2, -h / 2 + (h * n) / 7); out.stroke(); }
  out.fillStyle = "#b3322d"; out.font = `900 ${w * 0.27}px Georgia, serif`; out.textAlign = "center"; out.textBaseline = "middle"; out.fillText("HỎNG", 0, h * 0.04);
  out.fillStyle = "rgba(214,196,150,.8)"; out.fillRect(-w * 0.11, -h * 0.58, w * 0.22, h * 0.15);
  out.restore();
}
// the monitor from the front, its screen lit though the sign says it is broken; (x, y) is its bottom centre
function crt(ts, x, y, w, { lit = 1, paper = 1 } = {}) {
  const l = L["pc-crt"], h = (w * l.h) / l.w, left = x - w / 2, top = y - h;
  P("pc-crt", x, y, w);
  const [sx, sy, sw, sh] = [left + w * 0.112, top + h * 0.14, w * 0.784, h * 0.65];
  if (lit) {
    out.save(); out.shadowColor = "#9fd0ff"; out.shadowBlur = 60; const g = out.createLinearGradient(0, sy, 0, sy + sh); g.addColorStop(0, "#8cc6ff"); g.addColorStop(1, "#d3ecff"); out.fillStyle = g; out.globalAlpha = 0.93 + 0.05 * Math.sin(ts * 21); out.beginPath(); out.roundRect(sx, sy, sw, sh, w * 0.03); out.fill(); out.shadowColor = "transparent";
    for (let n = 0; n < 4; n++) { out.fillStyle = "rgba(255,255,255,.75)"; out.fillRect(sx + sw * 0.07, sy + sh * (0.1 + n * 0.21), sw * 0.075, sw * 0.075); }
    out.restore();
  }
  if (paper) sign(x + w * 0.02, sy + sh * 0.5, w * 0.62);
}
// the empty desk of PC 13 at the left of the room, the sign on its monitor
const DESK = { x: 330, y: 1700, h: 640 };
const pc13 = (ts, paper = 1) => { shadow(DESK.x, DESK.y - 10, 260); face("pc-ban-trong", DESK.x, DESK.y, DESK.h, -1); glow(DESK.x - 60, DESK.y - 480, 250, ts); if (paper) sign(DESK.x - 95, DESK.y - 500, 190); };
const atWork = (ts) => { room(ts); shadow(500, 1690, 330); face("pg-ti-may", 500, 1700, 800, -1); sign(262, 1130, 165); glow(330, 1190, 300, ts); };

// the desk top with the keyboard; `up` 0..1 lifts it and shows the note, `read` 0..1 brings the note up to the eye
function desk(up, read) {
  out.save(); out.fillStyle = "#6a4c33"; out.fillRect(-OW, -OH, OW * 3, OH * 3);
  out.strokeStyle = "rgba(40,22,10,.35)"; out.lineWidth = 4; for (let n = 0; n < 9; n++) { out.beginPath(); out.moveTo(-60, 120 + n * 230); out.bezierCurveTo(300, 90 + n * 230, 700, 160 + n * 230, 1160, 120 + n * 230); out.stroke(); }
  const note = () => {
    const k = 0.62 + 0.38 * read; out.save(); out.translate(540, 1000 - 140 * read); out.rotate(0.05 - 0.02 * read); out.scale(k, k);
    out.shadowColor = "rgba(10,6,2,.55)"; out.shadowBlur = 26; out.shadowOffsetY = 12; out.fillStyle = "#f6f0de"; out.fillRect(-430, -230, 860, 460); out.shadowColor = "transparent";
    out.strokeStyle = "rgba(70,110,170,.32)"; out.lineWidth = 2; for (let n = 1; n < 6; n++) { out.beginPath(); out.moveTo(-430, -230 + n * 77); out.lineTo(430, -230 + n * 77); out.stroke(); }
    out.fillStyle = "#2b3a6e"; out.font = "italic 700 54px Georgia, serif"; out.textAlign = "left"; out.textBaseline = "alphabetic"; out.fillText("Máy không hỏng đâu chú.", -385, -84); out.fillText("Cháu biết từ hôm đầu.", -385, 70);
    out.font = "italic 700 56px Georgia, serif"; out.fillText("Tí", 280, 190); out.restore();
  };
  if (read <= 0) note();
  out.save(); out.translate(540, 1010 - 620 * up); out.rotate(-0.12 * up);
  out.shadowColor = "rgba(10,6,2,.6)"; out.shadowBlur = 30 + 30 * up; out.shadowOffsetY = 14 + 40 * up; out.fillStyle = "#bdb59c"; out.strokeStyle = "#2a2620"; out.lineWidth = 8; out.beginPath(); out.roundRect(-450, -190, 900, 380, 26); out.fill(); out.shadowColor = "transparent"; out.stroke();
  out.lineWidth = 4; for (let r = 0; r < 4; r++) for (let c = 0; c < 11; c++) { out.fillStyle = "#e6dfc8"; out.beginPath(); out.roundRect(-418 + c * 76.5, -160 + r * 66, 66, 56, 9); out.fill(); out.stroke(); }
  out.fillStyle = "#e6dfc8"; out.beginPath(); out.roundRect(-190, 108, 380, 54, 9); out.fill(); out.stroke(); out.restore();
  if (read > 0) note();
  out.restore();
}
const rain = (ts) => { out.save(); out.strokeStyle = "rgba(200,216,236,.38)"; out.lineWidth = 4; for (let n = 0; n < 60; n++) { const x = rnd(n, 1) * 1240 - 60, y = ((rnd(n, 2) + ts * (1.1 + rnd(n, 3) * 0.5)) % 1) * 2100 - 90; out.beginPath(); out.moveTo(x, y); out.lineTo(x - 14, y + 70); out.stroke(); } out.restore(); };
// the front of the cafe from outside at night
const front = (ts) => { crop("pl-cua-quan", 0.5); warm("rgb(120,132,168)"); light0(540, 1290, 460, ts); };
const light0 = (x, y, r, ts) => { const g = out.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(170,214,255,${0.62 + 0.03 * Math.sin(ts * 9)})`); g.addColorStop(1, "rgba(170,214,255,0)"); out.save(); out.globalCompositeOperation = "screen"; out.fillStyle = g; out.fillRect(x - r, y - r, r * 2, r * 2); out.restore(); };

const SCENES = [
  // frame 0: the sign on a monitor that is on
  { shots: ["mo"], draw(ts) { view(540, 940, 1.0 + 0.035 * ts, () => { soft(12, () => room(ts)); dim(0.2); crt(ts, 540, 1330, 960); }); } },
  { shots: ["khach"], draw(ts) { closeUp("pg-sang-mat-gian", ts, () => { room(ts); }, { dir: -1, shake: 5, zoom: 1.02 + 0.04 * ts, x: 580 }); } },
  { shots: ["nguoi"], draw(ts) {
    const cut = lineDur("nguoi", 0) * 0.42;
    if (ts < cut) return view(540, 1180, 1.06 + 0.03 * ts, () => { room(ts); pc13(ts); shadow(840, 1690, 170); face("pg-chu-ba", 840, 1700 + 2 * Math.sin(ts * 1.6), 860, -1); });
    const t = ts - cut; view(540, 1180, 1.12 + 0.03 * t, () => { front(ts); const x = 820 - 90 * Math.min(t, 2.2); shadow(x, 1690, 140); face("pg-ti-dung", x, 1700 - Math.abs(8 * Math.sin(Math.min(t, 2.2) * 6)), 700, -1); });
  } },
  // outside, looking in; then the offer
  { shots: ["cua"], draw(ts, i, u, line, v) {
    if (line === 0) return view(540, 1200, 1.05 + 0.03 * ts, () => { front(ts); shadow(760, 1690, 140); face("pg-ti-dung", 760, 1700, 700, -1); });
    closeUp("pg-chu-ba-mat", ts, () => room(ts), { dir: 1, zoom: 1.02 + 0.03 * v });
  } },
  { shots: ["xin"], draw(ts) { closeUp("pg-ti-mat", ts, () => front(0), { dir: -1, zoom: 1.02 + 0.03 * ts, dark: 0.1 }); } },
  { shots: ["dan"], draw(ts, i, u, line, v) {
    if (line === 0) { const k = Math.min(1, pop(0.9, ts, 0.3)); return view(540, 960, 1.05 + 0.02 * ts, () => { soft(12, () => room(ts)); dim(0.2); crt(ts, 540, 1330, 960, { paper: 0 }); if (ts > 0.9) { out.save(); out.translate(560, 870); out.scale(1.6 - 0.6 * k, 1.6 - 0.6 * k); out.globalAlpha = Math.min(1, k); sign(0, 0, 595); out.restore(); } }); }
    view(560, 1180, 1.08 + 0.02 * v, () => { room(ts); pc13(ts); shadow(890, 1690, 170); face("pg-chu-ba", 890, 1700 + 2 * Math.sin(ts * 1.6), 860, -1); shadow(620, 1750, 120); face("pg-ti-dung", 620, 1760, 590, 1); });
  } },
  { shots: ["thu"], draw(ts) {
    const cut = lineDur("thu", 0) * 0.5;
    if (ts < cut) return view(480, 1280, 1.22 + 0.04 * ts, () => atWork(ts));
    view(540, 1150, 1.08 + 0.02 * ts, () => counter(ts, () => { const x = 200 + 90 * sm(cut, cut + 1, ts); shadow(x, 1760, 130); face("pg-ti-dung", x, 1770, 640, 1); }));
  } },
  { shots: ["bao"], draw(ts) { closeUp("pg-ti-bao", ts, () => counter(0), { dir: 1, zoom: 1.02 + 0.03 * ts, dark: 0.1 }); } },
  // night after night, the rain outside
  { shots: ["dong"], draw(ts) {
    const cut = 1.15;
    if (ts < cut) return view(540, 1180, 1.06, () => { front(ts); rain(ts); warm(COLD); shadow(600, 1690, 140); face("pg-ti-dung", 720 - 130 * ts, 1700 - Math.abs(9 * Math.sin(ts * 9)), 660, -1); });
    view(480, 1260, 1.3 - 0.06 * (ts - cut), () => { atWork(ts); warm(COLD); });
  } },
  { shots: ["ve"], draw(ts) { view(540, 1130, 1.06, () => { crop("pl-cua-quan", 0.5); warm("rgb(226,226,236)"); const k = sm(0, 5, ts); shadow(560, 1730 - 60 * k, 230 - 70 * k); face("pg-ba-chau", 560, 1740 - 60 * k - Math.abs(7 * Math.sin(ts * 5)), 860 - 230 * k, -1); }); } },
  { shots: ["giay"], draw(ts) { view(540, 960, 1.04, () => desk(sm(0.6, 1.7, ts), 0)); } },
  { shots: ["biet"], draw(ts) {
    const d = lineDur("biet", 0) + 0.3;
    if (ts < d) return view(540, 900, 1.04 + 0.01 * ts, () => desk(1, sm(0, 0.6, ts)));
    closeUp("pg-chu-ba-mat", ts, () => room(ts), { dir: -1, zoom: 1.03 + 0.03 * (ts - d) });
  } },
  // the sign stays; and there is a child at the door
  { shots: ["kết"], draw(ts) {
    const d = lineDur("kết", 0) * 0.62;
    if (ts < d) return view(540, 940, 1.02 + 0.02 * ts, () => { soft(12, () => room(ts)); dim(0.2); crt(ts, 540, 1330, 960); });
    const t = ts - d; view(540, 1180, 1.05 + 0.02 * t, () => { front(ts); shadow(740, 1690, 130); out.save(); out.filter = "brightness(0.32)"; face("pg-be-dua", 740, 1700, 640, -1); out.restore(); });
  } },
];

start({ plates: PLATES, cuts: CUTS, scenes: SCENES, card: ["Chuyện quán net chú Ba", "MÁY SỐ 13", ""] });
