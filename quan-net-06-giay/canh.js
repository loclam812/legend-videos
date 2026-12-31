// The scenes of "Chuyện quán net chú Ba", "Sổ nợ". The engine is giay/may.js; the layers are listed in anh.js and the helpers
// are those of quan-net-05-giay. The ledger, its strokes and the 63 mornings are drawn by code.
const PLATES = ["pl-quan-net", "pl-quay", "pl-cua-quan", "pl-nha-ba"];
const CUTS = ["pg-chu-ba", "pg-chu-ba-mat", "pg-phat-dung", "pg-phat-mat", "pg-phat-ne", "pg-lon-dung", "pg-lon-mat", "pg-lon-tien", "pg-me", "pg-ba-gia"];
// the pieces that face right as generated, found by looking at them; the others face left
const RIGHT = new Set(["pg-me"]);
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
const home = (ts) => { out.save(); out.translate(540, 960); out.scale(1.12, 1.12); out.translate(-540, -960); plate("pl-nha-ba", ts, 10); out.restore(); };
const wood = (y) => { for (const [c, dy, h] of [["#24272c", 215, 900], ["#5d4630", 0, 215], ["#8a6a49", 0, 40]]) { out.fillStyle = c; out.fillRect(-300, y + dy, 1700, h); } };
// behind the counter, chú Ba on the right
const counter = (ts, fn) => { crop("pl-quay", 0.5, 1.12); dim(0.12); face("pg-chu-ba", 830, 1640 + 2 * Math.sin(ts * 1.6), 860, -1); wood(1500); if (fn) fn(); };

// Phát's page of the ledger: `rows` lines written, `struck` lines crossed out (both may be fractions)
const ROWS = ["3.000", "3.000", "6.000", "3.000", "9.000", "3.000", "6.000", "3.000", "6.000", "3.000", "6.000", "75.000"];
function ledger({ rows = 12, struck = 0, total = 1 } = {}) {
  out.save(); out.fillStyle = "#4b3a2b"; out.fillRect(-OW, -OH, OW * 3, OH * 3);
  out.translate(540, 725); out.rotate(-0.025);
  out.shadowColor = "rgba(10,6,2,.6)"; out.shadowBlur = 30; out.shadowOffsetY = 14; out.fillStyle = "#24364e"; out.fillRect(-475, -640, 950, 1290); out.fillStyle = "#f1e8cf"; out.fillRect(-445, -615, 890, 1240); out.shadowColor = "transparent";
  out.strokeStyle = "rgba(70,110,160,.32)"; out.lineWidth = 2; for (let n = 0; n < 15; n++) { out.beginPath(); out.moveTo(-445, -430 + n * 72); out.lineTo(445, -430 + n * 72); out.stroke(); }
  out.fillStyle = "#24324f"; out.textBaseline = "alphabetic"; out.textAlign = "left"; out.font = "italic 700 74px Georgia, serif"; out.fillText("Phát", -390, -500);
  out.font = "italic 600 46px Georgia, serif";
  ROWS.forEach((sum, n) => {
    const y = -442 + n * 72, k = Math.max(0, Math.min(1, rows - n)); if (!k) return;
    out.globalAlpha = k; out.textAlign = "left"; out.fillText(n < 11 ? `${n + 3}/9` : "tháng 10", -390, y); out.textAlign = "right"; out.fillText(sum, 390, y); out.globalAlpha = 1;
    const s = Math.max(0, Math.min(1, struck - n)); if (!s) return;
    out.strokeStyle = "#b3322d"; out.lineWidth = 8; out.lineCap = "round"; out.beginPath(); out.moveTo(-405, y - 14); out.lineTo(-405 + 800 * s, y - 14 - 8 * s); out.stroke();
  });
  if (total) { out.strokeStyle = "#24324f"; out.lineWidth = 4; out.beginPath(); out.moveTo(-400, 452); out.lineTo(400, 452); out.stroke(); out.font = "italic 800 66px Georgia, serif"; out.textAlign = "right"; out.fillText("126.000", 390, 540); }
  out.restore();
}
// the mornings she stopped by, counted in strokes, seven to a week
function mornings(count) {
  out.save(); out.fillStyle = "#4b3a2b"; out.fillRect(-OW, -OH, OW * 3, OH * 3);
  out.translate(540, 860); out.rotate(0.02); out.shadowColor = "rgba(10,6,2,.6)"; out.shadowBlur = 30; out.shadowOffsetY = 14; out.fillStyle = "#f1e8cf"; out.fillRect(-445, -560, 890, 960); out.shadowColor = "transparent";
  out.lineCap = "round"; out.strokeStyle = "#b3322d"; out.lineWidth = 13;
  for (let n = 0; n < Math.min(63, count); n++) { const x = -330 + (n % 7) * 110, y = -480 + Math.floor(n / 7) * 98; out.beginPath(); out.moveTo(x + 5 * Math.sin(n * 7), y); out.lineTo(x + 6 * Math.cos(n * 5), y + 62); out.stroke(); }
  out.restore();
}

const day = () => { home(0); };
const SCENES = [
  // frame 0: the page and its sum; then he is off
  { shots: ["mo"], draw(ts) {
    const cut = lineDur("mo", 0) * 0.62;
    if (ts < cut) return view(540, 960 - 20 * sm(0.4, cut, ts), 1.0 + 0.1 * sm(0.2, cut, ts), () => ledger({}));
    const t = ts - cut; view(540, 1150, 1.1, () => { crop("pl-cua-quan", 0.5); dim(0.18); const x = 640 - 190 * t; shadow(x, 1650, 150); face("pg-phat-ne", x, 1660 - Math.abs(16 * Math.sin(t * 8)), 760, -1); });
  } },
  { shots: ["ghi"], draw(ts) { closeUp("pg-phat-mat", ts, () => counter(0), { dir: 1, zoom: 1.02 + 0.05 * ts }); } },
  { shots: ["ngay"], draw(ts) {
    const cut = lineDur("ngay", 0) * 0.4;
    if (ts < cut) return view(540, 1150, 1.08 + 0.03 * ts, () => { counter(ts); shadow(290, 1760, 150); face("pg-phat-dung", 290, 1770 - Math.abs(18 * Math.sin(ts * 7)), 760, 1); });
    view(540, 930, 1.02 + 0.02 * ts, () => ledger({ rows: 12 * Math.min(1, (ts - cut) / (lineDur("ngay", 0) - cut)), total: ts > lineDur("ngay", 0) - 0.1 }));
  } },
  { shots: ["so"], draw(ts) { view(540, 1130, 1.06 + 0.012 * ts, () => { crop("pl-cua-quan", 0.5); dim(0.12); const x = 960 - 150 * ts; shadow(x, 1650, 150); face("pg-phat-ne", x, 1660 - Math.abs(14 * Math.sin(ts * 6)), 760, -1); }); } },
  { shots: ["tim"], draw(ts) { view(540, 1100, 1.04 + 0.02 * ts, () => { home(ts); const x = 860 - 190 * sm(0, 2.2, ts); shadow(x, 1690, 170); face("pg-lon-dung", x, 1700 - Math.abs(8 * Math.sin(Math.min(ts, 2.2) * 6)), 960, -1); }); } },
  { shots: ["tra"], draw(ts) { closeUp("pg-lon-tien", ts, day, { w: 850, y: 1990, dir: -1, zoom: 1.02 + 0.03 * ts, dark: 0.12 }); } },
  // the page again, from his name down: every line was struck out long ago
  { shots: ["gach"], draw(ts) { const d = lineDur("gach", 0); { const k = sm(d * 0.3, d * 0.75, ts); view(540 - 170 * (1 - k), 940 - 640 * (1 - k), 1.04 + 0.86 * (1 - k), () => ledger({ struck: 12 })); }; } },
  { shots: ["ai"], draw(ts) { closeUp("pg-lon-mat", ts, day, { dir: -1, zoom: 1.03 + 0.04 * ts, dark: 0.12 }); } },
  { shots: ["me"], draw(ts, i, u, line, v) {
    if (line === 0) return view(540, 1130, 1.05 + 0.02 * ts, () => { counter(ts, () => { const x = 200 + 110 * sm(0, 1.6, ts); shadow(x, 1760, 170); face("pg-me", x, 1770 - Math.abs(7 * Math.sin(Math.min(ts, 1.6) * 6)), 960, 1); }); warm("rgb(255,236,206)"); });
    view(540, 900, 1.02 + 0.03 * v, () => mornings(Math.floor(63 * sm(0, lineDur("me", 1) * 1.05, v))));
  } },
  { shots: ["sao"], draw(ts) { closeUp("pg-lon-mat", ts, day, { dir: -1, zoom: 1.09 + 0.03 * ts, dark: 0.12 }); } },
  { shots: ["dan"], draw(ts) {
    const d = lineDur("dan", 0);
    if (ts < d + 0.2) return closeUp("pg-ba-gia", ts, day, { dir: 1, zoom: 1.02 + 0.025 * ts, dark: 0.12 });
    closeUp("pg-lon-tien", ts, day, { w: 850, y: 1990, dir: -1, zoom: 1.06 + 0.03 * (ts - d), dark: 0.12 });
  } },
  { shots: ["gio"], draw(ts) { closeUp("pg-lon-tien", ts, day, { w: 850, y: 1990, dir: -1, zoom: 1.08 + 0.02 * ts, dark: 0.12 }); } },
  // three words; then she is there, at the counter, with her two thousand
  { shots: ["kết"], draw(ts) {
    const d = lineDur("kết", 0) + 0.5;
    if (ts < d) return closeUp("pg-ba-gia", ts, day, { dir: 1, zoom: 1.08 + 0.03 * ts, dark: 0.12 });
    const t = ts - d; view(480, 1180, 1.16 + 0.02 * t, () => { counter(t, () => { shadow(330, 1760, 170); face("pg-me", 330, 1770 + 2 * Math.sin(t * 1.5), 960, 1); }); warm("rgb(255,226,184)"); });
  } },
];

start({ plates: PLATES, cuts: CUTS, scenes: SCENES, card: ["Chuyện quán net chú Ba", "SỔ NỢ", ""] });
