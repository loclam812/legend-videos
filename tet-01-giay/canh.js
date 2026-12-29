// The scenes of "Tết này ba có về không?", episode 1. The engine is giay/may.js; the layers are listed in anh.js. One
// room does for the whole episode: the day, the meal and the night are the same plate under different light. The
// calendar, the letters, the moonlight and the lamplight are drawn by code: the story rests on the date and on the
// letters being sealed, and the model writes no readable text.
const PLATES = ["pl-nha", "pl-xom"];
const CUTS = ["pg-na", "pg-thao", "pg-noi", "pg-ba", "pc-mam", "pc-den", "pc-giuong", "pg-na-mat", "pg-na-an", "pg-thao-mat", "pg-thao-an", "pg-thao-quy", "pg-thao-so", "pg-noi-giau", "pg-noi-an", "pg-noi-mat", "pg-noi-ngu", "pg-noi-thuc"];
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

// a tear-off calendar. 26 January 2000 was a Wednesday and the 20th of the twelfth lunar month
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
  text("26", 0.52, 0.46, "#2a1c14", 900);
  text("Thứ Tư", 0.63, 0.1, "#5a4636");
  out.fillStyle = "#c9b994"; out.fillRect(-w * 0.4, h * 0.67, w * 0.8, 2);
  text("20", 0.85, 0.24, "#a8323a", 900);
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
    // a red stamp too faint and small to read here; episode 3 reads it: "KHÔNG CÓ NGƯỜI NHẬN"
    out.save(); out.globalAlpha = 0.6 * alpha; out.translate(-w * 0.25, h * 0.16); out.rotate(-0.16 + 0.05 * (n % 3)); out.strokeStyle = "#c2232c";
    out.lineWidth = w * 0.009; out.strokeRect(-w * 0.2, -h * 0.15, w * 0.4, h * 0.3);
    out.lineWidth = w * 0.02; for (const [dy, half] of [[-0.06, 0.13], [0.055, 0.16]]) { out.setLineDash([w * 0.022, w * 0.03]); out.beginPath(); out.moveTo(-w * half, h * dy); out.lineTo(w * half, h * dy); out.stroke(); }
    out.restore();
  }
  out.restore();
  out.lineWidth = w * 0.008; out.strokeRect(-w / 2, -h / 2, w, h);
  out.restore();
}

// drawn enlarged: the plate came back on a sheet of paper with a pale border
const enlarged = (name, ts, k) => { out.save(); out.translate(540, 960); out.scale(k, k); out.translate(-540, -960); plate(name, ts, 12); out.restore(); };
const house = (ts) => { enlarged("pl-nha", 0, 1.06); calendar(585, 700, 150); };
const road = (ts) => enlarged("pl-xom", ts, 1.08);
const DAY = "rgba(255,226,186,1)", EVENING = "rgb(120,92,84)", NIGHT = "rgb(104,122,172)";

// the meal by the oil lamp: Thảo on the left, Nội on the right, Na behind the tray; `na` is how far down Na's eyes go
const LAMP = [540, 1290];
function meal(ts, { still = 0 } = {}) {
  house(ts);
  tint(EVENING);
  const bite = still ? 0 : 5 * Math.sin(ts * 3.1);
  face("pg-na-an", 600, 1500 + bite * 0.6, 430, -1);
  face("pg-noi-an", 860, 1680 + 3 * Math.sin(ts * 1.6), 660, -1);
  face("pg-thao-an", 235, 1680 + 3 * Math.sin(ts * 1.9 + 1), 600, 1);
  P("pc-mam", 545, 1740, 470);
  P("pc-den", LAMP[0] + 20, 1590, 110);
  light(LAMP[0] + 20, LAMP[1] + 180, 760 * flicker(ts), "255,176,84", 0.5);
  light(LAMP[0] + 20, LAMP[1] + 200, 160 * flicker(ts), "255,226,160", 0.75);
}

// the night: Nội on the bed with her back to us, the girls beside it; `reach` 0..1 is how far Thảo's arm is under the pillow
const BED = { x: 730, y: 1540, w: 760 };
const PILLOW = [480, 1370];
function bedside(ts, { reach = 1, girls = 1, extra = null } = {}) {
  house(ts);
  if (girls) face("pg-na", 290, 1500, 500, 1);
  P("pg-noi-ngu", BED.x, BED.y, BED.w);
  if (girls) face("pg-thao-quy", 100 + 90 * reach, 1690, 570, 1);
  tint(NIGHT);
  moon(ts);
  if (extra) extra();
}
// moonlight from the window at the left, across the pillow to the floor
function moon(ts) {
  out.save(); out.globalCompositeOperation = "screen"; out.filter = "blur(26px)";
  const g = out.createLinearGradient(230, 760, 620, 1700); g.addColorStop(0, "rgba(170,200,255,.34)"); g.addColorStop(1, "rgba(170,200,255,.05)");
  out.fillStyle = g; out.beginPath(); out.moveTo(170, 600); out.lineTo(330, 620); out.lineTo(840, 1700); out.lineTo(300, 1760); out.closePath(); out.fill(); out.restore();
}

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

// the floor beside the bed seen from above, in the moonlight; the seven letters land one after another
const SPOTS = [[300, 560, -0.22], [760, 520, 0.16], [540, 800, -0.05], [250, 1030, 0.14], [820, 1010, -0.17], [420, 1230, -0.1], [735, 1255, 0.09]];
function floor(ts, landed, back = 0) {
  out.fillStyle = "#40434f"; out.fillRect(-OW, -OH, OW * 3, OH * 3);
  // the weave of a sedge mat
  out.save(); out.strokeStyle = "rgba(20,22,38,.4)"; out.lineWidth = 3;
  for (let k = 0; k < 60; k++) { out.beginPath(); out.moveTo(-60, k * 36); out.lineTo(1140, k * 36 + 14); out.stroke(); }
  out.strokeStyle = "rgba(160,120,130,.28)"; out.lineWidth = 16; for (const x of [70, 118, 960, 1008]) { out.beginPath(); out.moveTo(x, -20); out.lineTo(x + 8, 1940); out.stroke(); }
  out.restore();
  light(540, 880, 1000, "150,180,240", 0.42);
  SPOTS.forEach(([x, y, rot], n) => {
    const k = landed(n);
    if (k <= 0) return;
    letter(x, y - 260 * (1 - k), 390 * (1 + 0.25 * (1 - k)), rot + 0.3 * (1 - k), { back, n, alpha: Math.min(1, k * 2) });
  });
  tint("rgb(196,204,228)");
}

const SCENES = [
  // frame 0: Na's face, and behind her Nội at the bed with the letter
  { shots: ["mo"], draw(ts) {
    closeUp("pg-na-mat", ts, () => {
      house(ts);
      P("pc-giuong", 780, 1190, 520);
      face("pg-noi-giau", 915, 1230, 660, -1);
      tint(DAY);
    }, { dir: 1, w: 1020, x: 310, y: 1935 + 60 * (1 - pop(-0.1, ts, 0.4)), blur: 3, shake: 5, zoom: 1.02 + 0.03 * ts });
  } },
  { shots: ["suyt"], draw(ts) {
    closeUp("pg-thao-mat", ts, () => { house(ts); tint(DAY); }, { dir: -1, zoom: 1.02 + 0.03 * ts });
  } },
  // the date; then the road he leaves by
  { shots: ["ke"], draw(ts) {
    const cut = lineDur("ke", 0) * 0.36;
    if (ts < cut) view(585, 800, 2.6 + 0.16 * ts, () => { house(ts); tint(DAY); });
    else {
      const t = ts - cut, far = sm(0, 5.4, t);
      view(540, 960, 1 + 0.03 * t, () => {
        road(ts);
        P("pg-ba", 380 + 190 * far, 1660 - 360 * far + hop(t, 5, 10 * (1 - far * 0.6)), wide("pg-ba", 620 - 400 * far));
        face("pg-thao", 880, 1790, 760, -1);
        face("pg-na", 700, 1800, 560, -1);
      });
    }
  } },
  // Nội looks out of the window; then her face
  { shots: ["cho"], draw(ts) {
    const cut = lineDur("cho", 0) * 0.66;
    const scene = () => { house(ts); face("pg-noi", 390, 1660 + 2 * Math.sin(ts * 1.6), 900, -1); face("pg-na", 900, 1740, 520, -1); tint(DAY); };
    if (ts < cut) view(540, 1060, 1.05 + 0.04 * ts, scene);
    else view(420, 930, 1.9 + 0.06 * (ts - cut), scene);
  } },
  // she asks; Nội answers without looking; Na stops eating
  { shots: ["com"], draw(ts, i, u, line, v) {
    if (line === 0) { if (v < 1.1) view(540, 1180, 1.08 + 0.02 * v, () => meal(ts)); else view(300, 1280, 1.75 + 0.04 * v, () => meal(ts)); }
    else if (v < lineDur("com", 1) - 0.1) view(850, 1250, 1.8 + 0.04 * v, () => meal(ts));
    else view(600, 1290, 2.2 + 0.03 * v, () => meal(ts, { still: 1 }));
  } },
  { shots: ["doi"], draw(ts) {
    const cut = lineDur("doi", 0) * 0.55;
    if (ts < cut) view(540, 1200, 1.12 + 0.03 * ts, () => meal(ts, { still: 1 }));
    else closeUp("pg-noi-mat", ts, () => meal(ts, { still: 1 }), { dir: -1, zoom: 1.02 + 0.035 * (ts - cut), shade: () => { tint("rgb(214,176,150)"); light(150, 1500, 900 * flicker(ts), "255,170,80", 0.3); } });
  } },
  // the arm goes under the pillow; one letter comes out, then another, then the bundle
  { shots: ["dem"], draw(ts) {
    const said = lineDur("dem", 0), out0 = said + 0.1;
    const reach = sm(0.1, 1, ts);
    const pull = () => [0, 0.55, 1, 1.18, 1.34, 1.48, 1.6].forEach((at, n) => {
      const k = sm(out0 + at, out0 + at + 0.35, ts);
      if (k > 0) letter(PILLOW[0] - 150 * k + 7 * n, PILLOW[1] + 80 * k + 11 * n, 190, -0.12 + 0.05 * (n % 4), { n, alpha: Math.min(1, k * 3) });
    });
    if (ts < said) view(420, 1300, 1.12 + 0.05 * ts, () => bedside(ts, { reach }));
    else view(330, 1330, 1.9 + 0.05 * (ts - said), () => bedside(ts, { reach: 1 - 0.4 * sm(out0, out0 + 0.6, ts), extra: pull }));
  } },
  { shots: ["bay"], draw(ts) {
    view(540, 960, 1.04 + 0.02 * ts, () => floor(ts, (n) => pop(0.05 + n * 0.27, ts, 0.32)));
  } },
  // her face; then the backs of the letters, every flap still glued
  { shots: ["dan"], draw(ts) {
    const cut = lineDur("dan", 0) * 0.55;
    if (ts < cut) closeUp("pg-thao-so", ts, () => bedside(ts, { girls: 0 }), { dir: 1, zoom: 1.02 + 0.03 * ts, shade: () => tint("rgb(166,180,220)") });
    else view(540, 860, 1.12 + 0.12 * (ts - cut), () => floor(ts, () => 1, 1));
  } },
  // the bed behind them, her back still turned; then the side nobody sees
  { shots: ["kết"], draw(ts) {
    const cut = lineDur("kết", 0) * 0.5;
    if (ts < cut) view(600, 1330, 1.35 + 0.12 * ts, () => bedside(ts));
    else {
      const t = ts - cut;
      view(540, 1000, 1.02 + 0.035 * t, () => {
        enlarged("pl-nha", 0, 1.9);
        tint("rgb(60,74,116)");
        P("pg-noi-thuc", 480, 1410 + 2 * Math.sin(ts * 1.5), 1260);
        tint("rgb(150,164,208)");
        light(700, 1000, 700, "150,185,255", 0.28);
      });
    }
  } },
];

start({ plates: PLATES, cuts: CUTS, scenes: SCENES, card: ["Tết này ba có về không?", "BẢY LÁ THƯ", "Tập 1"] });
