// The paper-cut scenes of "The Blackout at Gull House". Wide frame: 1920x1080. The engine is giay/may.js; the layers are listed
// in anh.js. The clues (candles, wax, the empty frame, the rolled canvas) are generated paper pieces: the first cut drew them by
// code, and a viewer found the flat green shapes looked fake and the scenes too still (2026-12-01), so light, smoke, entrances
// and talking now move every scene. Captions sit at about 900 to 1040 px, so faces and clues stay above that.
const PLATES = ["pl-nha", "pl-phong-tranh", "pl-bep", "pl-phong-khach", "pl-phong-ngu"];
const CUTS = ["pc-tranh-tau", "pc-chan-dung", "pc-nen-trang", "pc-nen-xanh", "pc-nen-xanh-tan", "pc-sap", "pc-khung-trong", "pc-cuon-tranh",
  "pg-ashby", "pg-hale", "pg-rowe", "pg-leo"];
// which way the generated pieces face, found by looking at them: 1 means the piece faces left as generated
const LEFT = { ashby: 1, hale: 1, rowe: 1, leo: 0 };
const RED = "#c8402f", NIGHT = "#0b1020";

const back = (name, t, total) => { out.save(); out.translate(960, 540); out.scale(1.16, 1.16); out.translate(-960, -540); plate(name, t, total, 0.5); out.restore(); };
function paper(color) { out.save(); out.fillStyle = color; out.fillRect(0, 0, OW, OH); out.restore(); }
function cam(t, fn, { from = 1, rate = 0.02, cx = 960, cy = 540, dx = 0 } = {}) {
  const k = from + rate * t;
  out.save(); out.translate(cx + dx * t, cy); out.scale(k, k); out.translate(-cx, -cy); fn(); out.restore();
}
function dark(a) { if (a <= 0) return; out.save(); out.globalAlpha = Math.min(1, a); out.fillStyle = NIGHT; out.fillRect(0, 0, OW, OH); out.restore(); }
// who is speaking the current line, from the shot list quay.js writes
const speaker = (line) => (window.CUT[window.SHOT_N].lines[line] || {}).who;
function nameTag(line, v, x = 60, y = 90) { const who = speaker(line); if (who) tag(who.toUpperCase(), x, y, -0.02, pop(0, v), 40); }
// a puppet facing left (or right with `right`), breathing; it slides in from `enter` px aside over its first second, and while
// `talk` it rocks and bobs like a paper puppet held on a stick
function piece(name, x, y, w, t, { right = 0, bob = 4, alpha = 1, enter = 0, talk = 0 } = {}) {
  const slide = enter * (1 - sm(0, 0.9, t)), rock = talk ? 0.022 * Math.sin(t * 9) : 0.006 * Math.sin(t * 1.3);
  const hopY = talk ? -6 * Math.abs(Math.sin(t * 9)) : 0;
  P(name, x + slide, y + bob * Math.sin(t * 1.5) + hopY, w, { flip: (LEFT[name.slice(3)] === 1) === !!right, alpha, rot: rock, shadow: 1 });
}

function rain(t, a = 1) {
  out.save(); out.globalAlpha = 0.5 * a; out.strokeStyle = "#9fb3d1"; out.lineWidth = 3;
  for (let i = 0; i < 140; i++) {
    const x = (rnd(i, 1) * 2200 + t * 300) % 2200 - 140, y = (rnd(i, 2) * 1200 + t * (1300 + 500 * rnd(i, 3))) % 1200 - 100;
    out.beginPath(); out.moveTo(x, y); out.lineTo(x - 18, y + 60); out.stroke();
  }
  out.restore();
}
// lightning: a double flash every `every` seconds, offset by `at`
function lightning(t, every = 5.5, at = 1, a = 0.75) {
  const k = (t + every - at) % every;
  const f = k < 0.12 ? 1 - k / 0.12 : k > 0.22 && k < 0.4 ? 0.6 * (1 - (k - 0.22) / 0.18) : 0;
  if (f <= 0) return;
  out.save(); out.globalAlpha = a * f; out.fillStyle = "#e8efff"; out.fillRect(0, 0, OW, OH); out.restore();
}
// a warm pool of flickering light at (x, y): candle, lamp or fire
function glow(x, y, r, t, { color = "255,200,110", a = 0.45, speed = 1 } = {}) {
  const f = 1 + 0.1 * Math.sin(t * 13 * speed) + 0.06 * Math.sin(t * 29 * speed + 1);
  const g = out.createRadialGradient(x, y, 0, x, y, r * f);
  g.addColorStop(0, `rgba(${color},${a})`); g.addColorStop(1, `rgba(${color},0)`);
  out.save(); out.globalCompositeOperation = "lighter"; out.fillStyle = g; out.fillRect(x - r * 1.2, y - r * 1.2, r * 2.4, r * 2.4); out.restore();
}
// grey smoke curling up from (x, y)
function smoke(x, y, t, n = 5, size = 1) {
  out.save();
  for (let i = 0; i < n; i++) {
    const k = (t * 0.35 + i / n) % 1;
    out.globalAlpha = 0.35 * Math.sin(Math.PI * k); out.fillStyle = "#c9ccd3";
    out.beginPath(); out.arc(x + 24 * Math.sin(k * 7 + i) * size, y - 220 * k * size, (8 + 26 * k) * size, 0, 7); out.fill();
  }
  out.restore();
}
// dust specks drifting through the light
function dust(t, a = 0.5) {
  out.save(); out.fillStyle = "#f3e3b8";
  for (let i = 0; i < 40; i++) {
    const x = (rnd(i, 8) * OW + 30 * Math.sin(t * 0.4 + i)) % OW, y = (rnd(i, 9) * OH - t * (8 + 10 * rnd(i, 10)) + OH * 4) % OH;
    out.globalAlpha = a * (0.3 + 0.7 * rnd(i, 11)) * (0.6 + 0.4 * Math.sin(t * 2 + i)); out.beginPath(); out.arc(x, y, 2 + 2 * rnd(i, 12), 0, 7); out.fill();
  }
  out.restore();
}
// a generated candle standing on (x, y), `h` px tall; a lit one gets a flickering glow around its flame, a blown-out one smoke
function candle(name, x, y, h, t) {
  const w = (h * L[name].w) / L[name].h, lit = name !== "pc-nen-xanh-tan";
  if (lit) glow(x, y - h * 0.92, 220, t, { a: 0.5 });
  P(name, x, y, w, { shadow: 0, rot: lit ? 0.004 * Math.sin(t * 11) : 0 });
  if (!lit) smoke(x, y - h * 0.95, t, 5, 0.8);
}
// the drops lie on the floor: squashed to the floor's perspective so they read as splats, not buttons
function wax(x, y, w = 230) { out.save(); out.translate(x, y); out.scale(1, 0.5); P("pc-sap", 0, 0, w, { shadow: 0 }); out.restore(); }
// the empty frame centred on (x, y), `w` wide
const emptyFrame = (x, y, w) => P("pc-khung-trong", x, y + tall("pc-khung-trong", w) / 2, w);
// the generated ship painting has a magenta sky that keys out, so a grey sky is painted behind its opening first
function ship(x, y, w) {
  const h = tall("pc-tranh-tau", w);
  out.save(); out.fillStyle = "#8d97a8"; out.fillRect(x - w * 0.4, y - h * 0.92, w * 0.8, h * 0.84); out.restore();
  P("pc-tranh-tau", x, y, w, { shadow: 1 });
}
// the paintings on the gallery wall around the empty frame at (960, 360), with lamp light and dust
function gallery(t, { frame = 1 } = {}) {
  back("pl-phong-tranh", t, 8);
  for (const [x, y, w] of [[300, 560, 420], [1620, 560, 420], [640, 470, 210], [1280, 470, 210]]) ship(x, y, w);
  if (frame) emptyFrame(960, 360, 200);
  glow(960, 300, 420, t, { a: 0.18, speed: 0.3 });
  dust(t, 0.4);
}
function stamp(text, x, y, k, color = RED, size = 70) {
  if (k <= 0) return;
  out.save(); out.translate(x, y); out.rotate(-0.12); out.scale(k, k); out.globalAlpha = 0.9;
  out.font = `900 ${size}px "Avenir Next", "Helvetica Neue", Arial, sans-serif`;
  const w = out.measureText(text).width + 50;
  out.strokeStyle = color; out.lineWidth = 9; out.strokeRect(-w / 2, -size * 0.8, w, size * 1.6);
  out.fillStyle = color; out.textAlign = "center"; out.textBaseline = "middle"; out.fillText(text, 0, 4);
  out.restore();
}
function cross(x, y, r, k) {
  if (k <= 0) return;
  out.save(); out.strokeStyle = RED; out.lineWidth = 22; out.lineCap = "round"; out.globalAlpha = 0.85;
  const a = Math.min(1, k * 2), b = Math.max(0, Math.min(1, k * 2 - 1));
  out.beginPath(); out.moveTo(x - r, y - r); out.lineTo(x - r + 2 * r * a, y - r + 2 * r * a); out.stroke();
  if (b) { out.beginPath(); out.moveTo(x + r, y - r); out.lineTo(x + r - 2 * r * b, y - r + 2 * r * b); out.stroke(); }
  out.restore();
}
// a spotlight cone from the ceiling onto (x, y)
function spot(x, y, a) {
  if (a <= 0) return;
  out.save(); out.globalCompositeOperation = "lighter"; out.globalAlpha = a;
  const g = out.createLinearGradient(x, 0, x, y); g.addColorStop(0, "rgba(255,230,170,0.05)"); g.addColorStop(1, "rgba(255,230,170,0.28)");
  out.fillStyle = g; out.beginPath(); out.moveTo(x - 60, 0); out.lineTo(x + 60, 0); out.lineTo(x + 260, y); out.lineTo(x - 260, y); out.closePath(); out.fill();
  out.restore();
}
const lineup = [["pg-hale", 420, 1000, 330, "THE COOK"], ["pg-rowe", 960, 1000, 330, "THE CAPTAIN"], ["pg-leo", 1500, 900, 560, "THE NEPHEW"]];
// each suspect lit in turn, for `n` from 0 to 3 (3 = all)
function suspects(ts, n, { enter = 0 } = {}) {
  lineup.forEach(([name, x, y, w], j) => {
    const on = n >= 3 || Math.floor(n) === j ? 1 : 0.35;
    spot(x, y - 40, on === 1 ? 1 : 0.15);
    piece(name, x, y, w, ts - 0.35 * j, { enter: enter ? (j - 1) * 900 || -900 : 0, alpha: 0.4 + 0.6 * on });
  });
}

const SCENES = [
  { shots: ["h1", "h2"], draw(ts, i, u, line, v) {
    const lit = i === 0 ? (line === 1 ? 1 - sm(0.4, 0.6, v) : 1) : sm(0.8, 1.2, u);
    cam(ts, () => { back("pl-nha", ts, 14); glow(860, 330, 260, ts, { a: 0.4 * lit, speed: 0.4 }); }, { from: 1.02, rate: 0.025, cy: 420 });
    rain(ts);
    dark(0.15 + 0.55 * (1 - lit));
    lightning(ts, 6.5, 0.6, 0.8);
    if (i === 0 && line === 1) tag("9:00 PM", 80, 110, -0.03, pop(0.3, v), 64);
    if (i === 1) { tag("9:10 PM", 80, 110, -0.03, pop(0, u), 64); tag("THE PAINTING: GONE", 1100, 110, 0.02, pop(1.6, u), 58); }
  } },
  { shots: ["h3"], draw(ts, i, u, line) {
    paper("#1d2333");
    rain(ts, 0.25);
    suspects(ts, ts < 1 ? 3 : (ts - 1) % 3, { enter: 1 });
    dark(0.15);
    tag("YOU ARE THE INSPECTOR", 560, 80, -0.02, pop(0.2, ts), 54);
    if (line >= 1) tag("EVERY CLUE IS ON SCREEN", 1180, 300, 0.03, 1, 40);
  } },
  { shots: ["g1", "g2"], draw(ts, i, u, line, v) {
    const look = i === 0 && line >= 2;
    // g1: pan along the wall from the left, settle on the empty frame, then tilt down to the wax
    const pan = i === 0 ? 420 * (1 - sm(0, 3.5, u)) : 0, zoom = look ? 1 + 0.5 * sm(0, 1.6, v) : 1.08 - 0.08 * sm(0, 3.5, u);
    cam(ts, () => {
      out.save(); out.translate(pan, 0);
      gallery(ts);
      wax(960, 900);
      if (look) ring(960, 890, 140, sm(0.6, 1.4, v));
      out.restore();
    }, { from: zoom, rate: 0, cx: 960, cy: look ? 1340 : 420 });
    if (i === 1) piece("pg-ashby", 1560, 1080, 380, u, { enter: 700, talk: !!speaker(line) });
    if (i === 0 && line >= 1) tag("ONE FRAME EMPTY", 80, 100, -0.02, 1, 46);
    if (look) tag("GREEN WAX", 1300, 600, 0.03, pop(0.6, v), 54);
    if (i === 1) { nameTag(line, v); if (line === 2) tag("\"SOMETHING WAS STOLEN FROM THE GALLERY\"", 220, 200, -0.01, pop(0.3, v), 40); }
  } },
  { shots: ["s1", "s2"], draw(ts, i, u, line, v) {
    const close = i === 1 ? sm(0, 1.4, u) : 0;
    cam(ts, () => {
      back("pl-bep", ts, 12);
      glow(500, 330, 260, ts, { a: 0.25, speed: 0.5 });
      piece("pg-hale", 620, 1100, 430, ts, { enter: -700, talk: i === 0 && !!speaker(line) });
      candle("pc-nen-trang", 1450, 735, 230, ts);
    }, { from: 1 + 0.9 * close, rate: 0.012, cx: 1450 * close + 960 * (1 - close), cy: 640 * close + 540 * (1 - close), dx: -6 * (1 - close) });
    if (i === 0) { tag("MRS HALE, THE COOK", 80, 100, -0.02, pop(0.2, u), 46); nameTag(line, v, 1240, 100); }
    if (i === 1) tag("A WHITE CANDLE", 1220, 140, 0.02, pop(0.6, u), 56);
  } },
  { shots: ["s3"], draw(ts, i, u, line, v) {
    cam(ts, () => {
      back("pl-phong-khach", ts, 10);
      glow(640, 620, 420, ts, { color: "255,150,60", a: 0.35, speed: 0.7 });
      piece("pg-rowe", 1180, 1100, 430, ts, { enter: 800, talk: !!speaker(line) });
      if (ts > 1) smoke(1125, 390, ts, 6, 0.7);
      out.save(); out.fillStyle = "#9fb3d1"; for (let n = 0; n < 6; n++) { const k = (ts * 0.9 + n / 6) % 1; out.globalAlpha = 1 - k; out.beginPath(); out.ellipse(1060 + 45 * n, 920 + 140 * k, 7, 12, 0, 0, 7); out.fill(); } out.restore();
    }, { rate: 0.02, dx: -5 });
    lightning(ts, 7, 2.5, 0.5);
    tag("CAPTAIN ROWE, A GUEST", 80, 100, -0.02, pop(0.2, ts), 46);
    nameTag(line, v, 80, 220);
    if (line === 2) tag("A CIGAR KNIFE", 1380, 260, 0.03, pop(0.3, v), 50);
  } },
  { shots: ["s4", "s5"], draw(ts, i, u, line, v) {
    const close = i === 1 ? sm(0, 1.4, u) : 0;
    cam(ts, () => {
      back("pl-phong-ngu", ts, 14);
      piece("pg-leo", 760, 1060, 900, ts, { right: 1, bob: 2, talk: i === 0 && !!speaker(line) });
      candle("pc-nen-xanh-tan", 1540, 735, 150, ts);
    }, { from: 1 + 0.9 * close, rate: 0.012, cx: 1540 * close + 960 * (1 - close), cy: 640 * close + 540 * (1 - close) });
    lightning(ts, 6, 1.5, 0.6);
    if (i === 0) { tag("LEO, THE NEPHEW", 80, 100, -0.02, pop(0.2, u), 46); nameTag(line, v, 1300, 100); }
    if (i === 1) tag("A SHORT GREEN CANDLE", 1060, 140, 0.02, pop(0.5, u), 52);
  } },
  { shots: ["p1", "p2"], draw(ts, i, u, line, v) {
    paper("#1d2333");
    rain(ts, 0.4);
    // "the cook, the captain, or the nephew": light each as it is named, then all three
    const n = i === 0 && line === 1 ? Math.min(3, Math.floor(v / 0.9)) : 3;
    suspects(ts, n);
    lineup.forEach(([, x, , , label], j) => tag(label, x - 170, 820, 0.02 * (j - 1), pop(0.3 + 0.3 * j, ts), 44));
    lightning(ts, 8, 3, 0.4);
    if (i === 0) tag("WHO STOLE THE PAINTING?", 520, 100, -0.02, pop(0.2, ts), 60);
    if (i === 1) { tag("PAUSE NOW", 760, 120, -0.02, 1, 64); const left = Math.max(1, 4 - Math.floor(u)); tag(String(left), 920, 330, 0.03, pop(Math.floor(u), u, 0.3), 110); }
  } },
  { shots: ["r1"], draw(ts) {
    cam(ts, () => { gallery(ts); wax(960, 900); }, { from: 1.5, rate: 0.03, cx: 960, cy: 1340 });
    candle("pc-nen-xanh", 1500, 820, 300 * pop(1.2, ts), ts);
    tag("CLUE 1: GREEN WAX", 80, 100, -0.02, pop(0.3, ts), 52);
  } },
  { shots: ["r2"], draw(ts) {
    cam(ts, () => {
      back("pl-bep", ts, 8);
      piece("pg-hale", 620, 1100, 430, ts);
      candle("pc-nen-trang", 1450, 735, 230, ts);
    }, { rate: 0.02, dx: -6 });
    tag("WHITE, NOT GREEN", 1080, 140, 0.02, pop(0.3, ts), 52);
    tag("SINGING ALL THE TIME", 80, 100, -0.02, pop(2.4, ts), 46);
    cross(620, 520, 200, sm(4, 5, ts));
  } },
  { shots: ["r3"], draw(ts) {
    cam(ts, () => {
      back("pl-phong-khach", ts, 8);
      glow(640, 620, 420, ts, { color: "255,150,60", a: 0.35, speed: 0.7 });
      piece("pg-rowe", 1180, 1100, 430, ts);
    }, { rate: 0.02, dx: 5 });
    rain(ts, 0.8);
    lightning(ts, 5, 1, 0.6);
    tag("NO CANDLE IN THE STORM", 80, 100, -0.02, pop(0.3, ts), 48);
    cross(1180, 560, 200, sm(4.5, 5.5, ts));
  } },
  { shots: ["r4"], draw(ts, i, u, line) {
    const close = sm(2.2, 3.4, ts);
    cam(ts, () => {
      back("pl-phong-ngu", ts, 10);
      piece("pg-leo", 760, 1060, 900, ts, { right: 1, bob: 2 });
      candle("pc-nen-xanh-tan", 1540, 735, 150, ts);
    }, { from: 1 + 0.5 * close, rate: 0, cx: 960 + 580 * close, cy: 540 + 100 * close });
    lightning(ts, 6, 4.5, 0.6);
    ring(960 + 580 * close + (1540 - 960 - 580 * close) * (1 + 0.5 * close), 540 + 100 * close + (650 - 540 - 100 * close) * (1 + 0.5 * close), 170, sm(2.8, 3.6, ts));
    tag("\"ASLEEP\"", 80, 100, -0.02, pop(0.3, ts), 56);
    if (line >= 1) tag("BURNED DOWN", 1260, 140, 0.03, 1, 52);
  } },
  { shots: ["r5"], draw(ts, i, u, line) {
    // pull back across the whole wall, then push in on the empty frame
    const k = line >= 1 ? sm(0, 1.5, u - (window.CUT[window.SHOT_N].lines[0].dur)) : 0;
    cam(ts, () => gallery(ts), { from: 1 + 0.6 * k, rate: 0, cx: 960, cy: 420 - 60 * k });
    ring(960, 420 - 60 * k + (360 - 420 + 60 * k) * (1 + 0.6 * k), 150 * (1 + 0.6 * k), sm(0.5, 1.2, k * 2));
    tag("\"SOMETHING WAS STOLEN\"", 80, 100, -0.02, pop(0.3, ts), 46);
    if (line >= 1) tag("\"THAT LITTLE PORTRAIT\"", 1080, 700, 0.03, 1, 52);
  } },
  { shots: ["r6", "kết"], draw(ts, i, u) {
    back("pl-phong-ngu", ts, 12);
    piece("pg-leo", 760, 1060, 900, ts, { right: 1, bob: 2, alpha: 1 - 0.6 * sm(2.5, 3.5, ts) });
    dark(0.35 * sm(2.5, 3.5, ts));
    // the rolled canvas slides out from under the pillow, swaps for the portrait as it unrolls
    const go = sm(0.4, 2, ts), open = sm(2.2, 3, ts), x = 470 + 890 * go, y = 650 - 120 * go;
    if (open < 1) P("pc-cuon-tranh", x, y + 60, 320 * (1 - 0.7 * open), { rot: -0.25 + 0.25 * go + 0.4 * Math.sin(open * 3), alpha: 1 - open });
    if (open > 0) { glow(1360, 520, 360, ts, { a: 0.35 * open, speed: 0.3 }); P("pc-chan-dung", 1360, 800, 400 * pop(0, open, 0.8)); }
    lightning(ts, 7, 5, 0.4);
    if (i === 0) tag("UNDER THE PILLOW", 80, 100, -0.02, pop(0.4, ts), 52);
    stamp("CASE CLOSED", 560, 700, pop(i === 1 ? 0.2 : 99, u), RED, 64);
  } },
];

start({ plates: PLATES, cuts: CUTS, scenes: SCENES, card: ["Did you solve it?", "THE BLACKOUT AT GULL HOUSE", ""] });
