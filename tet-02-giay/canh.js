// The scenes of "Tết này ba có về không?", episode 2. The engine is giay/may.js; the layers are listed in anh.js and the
// helpers are episode 1's. The calendar, the letters, the turning light of the day and the dust are drawn by code. There
// is no smoke in the kitchen at any point: the last line rests on the stove being cold.
const PLATES = ["pl-nha", "pl-xom", "pl-bep"];
const CUTS = ["pg-na", "pg-thao", "pg-noi", "pg-noi-mat", "pg-thao-so", "pg-na-hoi", "pg-noi-cuoi", "pg-na-vui", "pg-na-chay", "pg-na-doi", "pg-thao-hoi", "pg-noi-bep"];
// the pieces that face right as generated, found by looking at them; the others face left
const RIGHT = new Set([]);

const wide = (name, height) => (height * L[name].w) / L[name].h;
// a piece of this height facing `dir` (1 right, -1 left)
const face = (name, x, y, height, dir, opts = {}) => P(name, x, y, wide(name, height), { ...opts, flip: RIGHT.has(name) === (dir > 0) ? 0 : 1 });
const lineDur = (label, n) => window.CUT.find((c) => c.label === label).lines[n].dur;
const tint = (color, mode = "multiply") => { out.save(); out.globalCompositeOperation = mode; out.fillStyle = color; out.fillRect(-OW, -OH, OW * 3, OH * 3); out.restore(); };
const soft = (px, fn) => { out.save(); out.filter = `blur(${px}px)`; fn(); out.restore(); };
const light = (x, y, r, rgb, a) => {
  const g = out.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, `rgba(${rgb},${a})`); g.addColorStop(1, `rgba(${rgb},0)`);
  out.save(); out.globalCompositeOperation = "screen"; out.fillStyle = g; out.fillRect(x - r, y - r, r * 2, r * 2); out.restore();
};
const flicker = (ts) => 1 + 0.07 * Math.sin(ts * 9.1) + 0.05 * Math.sin(ts * 23.7);

// a tear-off calendar. 27 January 2000 was a Thursday and the 21st of the twelfth lunar month
function calendar(x, y, w) {
  const h = w * 1.42;
  const text = (s, dy, size, color, weight = 700) => { out.font = `${weight} ${w * size}px Georgia, serif`; out.fillStyle = color; out.fillText(s, 0, h * dy); };
  out.save(); out.translate(x, y); out.rotate(-0.015);
  out.shadowColor = "rgba(40,20,10,.55)"; out.shadowBlur = 16; out.shadowOffsetY = 8;
  out.fillStyle = "#b9ad92"; out.fillRect(-w / 2 + 5, 7, w, h);
  out.fillStyle = "#f4ecd6"; out.fillRect(-w / 2, 0, w, h);
  out.shadowColor = "transparent";
  out.fillStyle = "#a8323a"; out.fillRect(-w / 2, 0, w, h * 0.17);
  out.textAlign = "center"; out.textBaseline = "alphabetic";
  text("THÁNG 1 · 2000", 0.12, 0.1, "#fbf3df");
  text("27", 0.52, 0.46, "#2a1c14", 900);
  text("Thứ Năm", 0.63, 0.1, "#5a4636");
  out.fillStyle = "#c9b994"; out.fillRect(-w * 0.4, h * 0.67, w * 0.8, 2);
  text("21", 0.85, 0.24, "#a8323a", 900);
  text("tháng Chạp", 0.95, 0.1, "#a8323a");
  out.restore();
}

// one letter, centred on (x, y): its address side, or its back with the flap still glued down
function letter(x, y, w, rot, { back = 0, n = 0, alpha = 1 } = {}) {
  const h = w * 0.62;
  out.save(); out.translate(x, y); out.rotate(rot); out.globalAlpha = alpha;
  out.shadowColor = "rgba(10,8,14,.55)"; out.shadowBlur = 20; out.shadowOffsetY = 10;
  out.fillStyle = ["#f3ead2", "#efe3c6", "#f6eedb"][n % 3]; out.fillRect(-w / 2, -h / 2, w, h);
  out.shadowColor = "transparent";
  out.save(); out.beginPath(); out.rect(-w / 2, -h / 2, w, h); out.clip();
  // the red and blue edge of an airmail envelope
  const step = w / 15, edge = w * 0.032;
  for (let k = -1; k < 17; k++) for (const side of [-h / 2, h / 2 - edge]) {
    out.fillStyle = k % 2 ? "#b8404a" : "#40648f";
    out.beginPath(); out.moveTo(-w / 2 + k * step, side); out.lineTo(-w / 2 + (k + 0.55) * step, side); out.lineTo(-w / 2 + (k + 0.85) * step, side + edge); out.lineTo(-w / 2 + (k + 0.3) * step, side + edge); out.fill();
  }
  out.strokeStyle = "#4a3a30"; out.lineWidth = w * 0.007; out.lineCap = "round"; out.lineJoin = "round";
  if (back) {
    out.fillStyle = "#e6d9b9"; out.beginPath(); out.moveTo(-w / 2, -h / 2); out.lineTo(0, h * 0.12); out.lineTo(w / 2, -h / 2); out.closePath(); out.fill(); out.stroke();
    // the strip of glue paper across the tip of the flap, unbroken
    out.fillStyle = "#cdb98a"; out.fillRect(-w * 0.09, h * 0.03, w * 0.18, h * 0.16); out.strokeRect(-w * 0.09, h * 0.03, w * 0.18, h * 0.16);
  } else {
    const scrawl = (sx, sy, len, seed) => { out.beginPath(); for (let i = 0; i <= 40; i++) { const px = sx + (len * i) / 40, py = sy + Math.sin(i * 1.7 + seed) * h * 0.022 * (0.5 + rnd(i, seed)); i ? out.lineTo(px, py) : out.moveTo(px, py); } out.stroke(); };
    scrawl(-w * 0.4, -h * 0.27, w * 0.32, n + 1); scrawl(-w * 0.4, -h * 0.17, w * 0.24, n + 5);
    scrawl(-w * 0.08, h * 0.12, w * 0.48, n + 9); scrawl(-w * 0.02, h * 0.24, w * 0.4, n + 13);
    out.fillStyle = "#b8655a"; out.fillRect(w * 0.29, -h * 0.4, w * 0.14, h * 0.3); out.strokeRect(w * 0.29, -h * 0.4, w * 0.14, h * 0.3);
    out.globalAlpha = 0.5 * alpha; for (const r of [0.075, 0.055]) { out.beginPath(); out.arc(w * 0.27, -h * 0.17, w * r, 0, 7); out.stroke(); }
  }
  out.restore();
  out.lineWidth = w * 0.008; out.strokeRect(-w / 2, -h / 2, w, h);
  out.restore();
}

// drawn enlarged: the plate came back on a sheet of paper with a pale border
const enlarged = (name, ts, k) => { out.save(); out.translate(540, 960); out.scale(k, k); out.translate(-540, -960); plate(name, ts, 12); out.restore(); };
const house = (ts) => { enlarged("pl-nha", 0, 1.06); calendar(585, 700, 150); };
const road = (ts) => enlarged("pl-xom", ts, 1.08);
const MORNING = "rgb(255,232,200)", COLD = "rgb(196,206,222)";
const kitchen = (ts) => enlarged("pl-bep", ts, 1.06);
const room = (ts) => { house(ts); tint(MORNING); };

// a face filling the frame over its backdrop out of focus, its chest off the bottom of the frame
function closeUp(name, ts, back, { dir = 1, shake = 0, zoom = 1, w = 1000, x = 540, y = 1960, blur = 12, shade = null } = {}) {
  view(540, 960, zoom, () => {
    soft(blur, back);
    const breath = 1 + 0.006 * Math.sin(ts * 2.4);
    out.save(); out.translate(x + shake * Math.sin(ts * 33), y); out.scale(1, breath);
    P(name, 0, 0, w, { flip: RIGHT.has(name) === (dir > 0) ? 0 : 1 });
    out.restore();
    if (shade) shade();
  });
}

// the sedge mat by day, seen from above, with the seven letters on their faces: every flap is still glued
const SPOTS = [[300, 560, -0.22], [760, 520, 0.16], [540, 800, -0.05], [250, 1030, 0.14], [820, 1010, -0.17], [420, 1230, -0.1], [735, 1255, 0.09]];
function mat(ts) {
  out.fillStyle = "#a88a62"; out.fillRect(-OW, -OH, OW * 3, OH * 3);
  out.save(); out.strokeStyle = "rgba(70,44,20,.28)"; out.lineWidth = 3;
  for (let k = 0; k < 60; k++) { out.beginPath(); out.moveTo(-60, k * 36); out.lineTo(1140, k * 36 + 14); out.stroke(); }
  out.strokeStyle = "rgba(150,50,50,.32)"; out.lineWidth = 16; for (const x of [70, 118, 960, 1008]) { out.beginPath(); out.moveTo(x, -20); out.lineTo(x + 8, 1940); out.stroke(); }
  out.restore();
  SPOTS.forEach(([x, y, rot], n) => letter(x, y, 390, rot, { back: 1, n }));
  light(300, 500, 900, "255,226,170", 0.22);
}

// the three of them in the room: Na with the letter, Nội in the middle, Thảo behind her sister
function three(ts) {
  room(ts);
  face("pg-noi", 790, 1690 + 2 * Math.sin(ts * 1.6), 900, -1);
  face("pg-thao", 210, 1700 + 2 * Math.sin(ts * 1.9 + 1), 730, 1);
  face("pg-na", 430, 1740 + 2 * Math.sin(ts * 2.2), 520, 1);
}

// Nội at the stove; `shake` is how hard her shoulders tremble
function atStove(ts, shake = 1) {
  kitchen(ts);
  tint(COLD);
  const s = shake * (0.6 + 0.4 * Math.sin(ts * 1.3));
  P("pg-noi-bep", 430 + 3.5 * s * Math.sin(ts * 27), 1640 + 2.5 * s * Math.sin(ts * 31), wide("pg-noi-bep", 640));
  [[205, 1690, -0.3], [265, 1722, 0.12]].forEach(([x, y, rot], n) => letter(x, y, 120, rot, { back: 1, n }));
}

const SCENES = [
  // frame 0: Na holds the letter up; Nội stands small behind her
  { shots: ["mo"], draw(ts) {
    closeUp("pg-na-hoi", ts, () => { room(ts); face("pg-noi", 860, 1560, 1060, -1); }, { w: 1040, y: 2190 + 50 * (1 - pop(-0.1, ts, 0.4)), blur: 5, zoom: 1.02 + 0.03 * ts });
  } },
  { shots: ["roi"], draw(ts) {
    closeUp("pg-noi-mat", ts, () => room(ts), { dir: -1, zoom: 1.02 + 0.03 * ts });
  } },
  { shots: ["kin"], draw(ts) {
    const cut = lineDur("kin", 0) * 0.6;
    if (ts < cut) view(540, 900, 1.02 + 0.04 * ts, () => mat(ts));
    else view(540, 800, 2.1 + 0.08 * (ts - cut), () => mat(ts));
  } },
  { shots: ["hoi"], draw(ts, i, u, line, v) {
    if (line === 0) { if (v < 0.9) view(500, 1200, 1.04 + 0.03 * v, () => three(ts)); else closeUp("pg-thao-hoi", ts, () => room(ts), { w: 1220, y: 1990, zoom: 1.02 + 0.03 * v }); }
    else view(830, 1010, 2 + 0.05 * v, () => three(ts));
  } },
  // the question, then the silence on both faces
  { shots: ["tet"], draw(ts) {
    const said = lineDur("tet", 0);
    if (ts < said + 0.2) view(365, 1330, 1.9 + 0.05 * ts, () => three(ts));
    else closeUp("pg-noi-mat", ts, () => room(ts), { dir: -1, zoom: 1.1 + 0.05 * (ts - said) });
  } },
  { shots: ["co"], draw(ts) {
    closeUp("pg-noi-cuoi", ts, () => room(ts), { w: 1220, y: 1990, zoom: 1.02 + 0.035 * ts });
  } },
  // joy; the run; then the wait, the light turning from morning to noon
  { shots: ["doi"], draw(ts) {
    const len = lineDur("doi", 0), a = len * 0.2, b = len * 0.56;
    if (ts < a) closeUp("pg-na-vui", ts, () => room(ts), { zoom: 1.03 + 0.05 * ts, y: 1960 - Math.abs(24 * Math.sin(ts * 9)) });
    else if (ts < b) {
      const t = (ts - a) / (b - a);
      view(540, 1060, 1.12, () => { road(ts); tint("rgb(255,226,196)"); face("pg-na-chay", 90 + 450 * t, 1740 - 110 * t - Math.abs(34 * Math.sin(t * 15)), 580 - 90 * t, 1); });
    } else {
      const t = ts - b, noon = sm(0.2, len - b + 0.4, t);
      view(540, 1080, 1.02 + 0.035 * t, () => {
        road(ts);
        tint(noon < 0.5 ? "rgb(255,222,190)" : "rgb(255,238,214)");
        light(120 + 420 * noon, 420 - 220 * noon, 620, "255,236,170", 0.35 + 0.25 * noon);
        out.save(); out.globalAlpha = 0.3; out.fillStyle = "#3a2418"; out.beginPath(); out.ellipse(545 + 150 * (1 - noon), 1632, 150 + 130 * (1 - noon), 24, 0, 0, 7); out.fill(); out.restore();
        P("pg-na-doi", 540, 1650, wide("pg-na-doi", 480));
      });
    }
  } },
  { shots: ["sao"], draw(ts) {
    closeUp("pg-thao-hoi", ts, () => { kitchen(ts); tint(COLD); }, { w: 1220, y: 1990, zoom: 1.03 + 0.03 * ts, shade: () => tint("rgb(226,230,238)") });
  } },
  { shots: ["bep"], draw(ts, i, u, line, v) {
    if (line === 0) view(480, 1260, 1.2 + 0.04 * v, () => atStove(ts, 0.8));
    else view(430, 1310, 1.8 + 0.05 * v, () => atStove(ts, 1.2));
  } },
  // the camera pulls back to the stove: no fire, no smoke
  { shots: ["kết"], draw(ts) {
    const cut = lineDur("kết", 0) * 0.45;
    if (ts < cut) view(780, 1330, 2 + 0.05 * ts, () => atStove(ts, 0.5));
    else view(540, 1010, 1.22 - 0.14 * sm(0, 4, ts - cut), () => atStove(ts, 0.6));
  } },
];

start({ plates: PLATES, cuts: CUTS, scenes: SCENES, card: ["Tết này ba có về không?", "NỘI ĐỌC RỒI", "Tập 2"] });
