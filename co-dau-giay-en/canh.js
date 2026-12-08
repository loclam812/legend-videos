// The paper-cut scenes of "The Bride Who Never Came Out". Wide frame: 1920x1080. The engine is giay/may.js; the layers are
// listed in anh.js. Built like hai-dang-giay-en/canh.js: every scene moves (entrances, talking puppets, a camera flash,
// rain on the glass). Which hand holds the bouquet and the pen is the key clue, so the facings below were set by looking at
// the generated pieces, and the photograph and Lily's note are drawn by code. Captions sit at about 900 to 1040 px.
const PLATES = ["pl-dinh-thu", "pl-sanh", "pl-thu-vien", "pl-cua-so", "pl-vuon", "pl-phong-co-dau"];
const CUTS = ["pc-vay", "pc-thu", "pc-giay", "pc-may-anh", "pg-co-dau", "pg-lily", "pg-clara", "pg-clara-viet", "pg-hobbs", "pg-julian", "pg-gerald", "pg-vance"];
// which way the generated pieces face, found by looking at them: 1 means the piece faces left (or the viewer) as generated
const LEFT = { "co-dau": 1, lily: 1, clara: 1, "clara-viet": 1, hobbs: 1, julian: 1, gerald: 1, vance: 1 };
// flip values that put the bouquet in the bride's left hand and the pen in Clara's left hand, found by looking at them
const BOUQUET_LEFT = 1, PEN_LEFT = 1;
const RED = "#c8402f", NIGHT = "#0b1020";
// places in the plates on the 1920x1080 frame, found by looking at them: the library door's foot in pl-sanh, the window
// seat in pl-thu-vien, the latch in pl-cua-so, the garden gate in pl-vuon, the open wardrobe in pl-phong-co-dau
const DOOR = [940, 871], SEAT = [977, 820], LATCH = [954, 386], GATE = [803, 560], WARDROBE = [760, 450];
const ZOOM = {};
const back = (name, t, total) => { const z = ZOOM[name] || 1.16; out.save(); out.translate(960, 540); out.scale(z, z); out.translate(-960, -540); plate(name, t, total, 0.5); out.restore(); };
function paper(color) { out.save(); out.fillStyle = color; out.fillRect(0, 0, OW, OH); out.restore(); }
function cam(t, fn, { from = 1, rate = 0.02, cx = 960, cy = 540, dx = 0 } = {}) {
  const k = from + rate * t;
  out.save(); out.translate(cx + dx * t, cy); out.scale(k, k); out.translate(-cx, -cy); fn(); out.restore();
}
function dark(a) { if (a <= 0) return; out.save(); out.globalAlpha = Math.min(1, a); out.fillStyle = NIGHT; out.fillRect(0, 0, OW, OH); out.restore(); }
const speaker = (line) => (window.CUT[window.SHOT_N].lines[line] || {}).who;
function nameTag(line, v, x = 60, y = 90) { const who = speaker(line); if (who) tag(who.toUpperCase(), x, y, -0.02, pop(0, v), 40); }
function piece(name, x, y, w, t, { right = 0, bob = 4, alpha = 1, enter = 0, talk = 0 } = {}) {
  const slide = enter * (1 - sm(0, 0.9, t)), rock = talk ? 0.022 * Math.sin(t * 9) : 0.006 * Math.sin(t * 1.3);
  const hopY = talk ? -6 * Math.abs(Math.sin(t * 9)) : 0;
  P(name, x + slide, y + bob * Math.sin(t * 1.5) + hopY, w, { flip: (LEFT[name.slice(3)] === 1) === !!right, alpha, rot: rock, shadow: 1 });
}
function glow(x, y, r, t, { color = "255,200,110", a = 0.45, speed = 1 } = {}) {
  const f = 1 + 0.1 * Math.sin(t * 13 * speed) + 0.06 * Math.sin(t * 29 * speed + 1);
  const g = out.createRadialGradient(x, y, 0, x, y, r * f);
  g.addColorStop(0, `rgba(${color},${a})`); g.addColorStop(1, `rgba(${color},0)`);
  out.save(); out.globalCompositeOperation = "lighter"; out.fillStyle = g; out.fillRect(x - r * 1.2, y - r * 1.2, r * 2.4, r * 2.4); out.restore();
}
// slanted rain streaks; `a` 0 stops it, indoors it is drawn faint as rain on the glass
function rain(t, a = 1, wind = 0.35) {
  if (a <= 0) return;
  out.save(); out.strokeStyle = "#c9d6ea"; out.lineCap = "round";
  for (let i = 0; i < 220; i++) {
    const s = 0.6 + rnd(i, 3), len = 30 + 40 * s;
    const y = (rnd(i, 2) * 1300 + t * 1400 * s) % 1300 - 110, x = (rnd(i, 1) * 2400 + y * wind) % 2400 - 240;
    out.globalAlpha = a * (0.25 + 0.4 * rnd(i, 4)); out.lineWidth = 1.5 + 1.5 * s;
    out.beginPath(); out.moveTo(x, y); out.lineTo(x - len * wind, y + len); out.stroke();
  }
  out.restore();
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
function spot(x, y, a) {
  if (a <= 0) return;
  out.save(); out.globalCompositeOperation = "lighter"; out.globalAlpha = a;
  const g = out.createLinearGradient(x, 0, x, y); g.addColorStop(0, "rgba(255,230,170,0.05)"); g.addColorStop(1, "rgba(255,230,170,0.28)");
  out.fillStyle = g; out.beginPath(); out.moveTo(x - 60, 0); out.lineTo(x + 60, 0); out.lineTo(x + 230, y); out.lineTo(x - 230, y); out.closePath(); out.fill();
  out.restore();
}
// a camera flash: a white burst that fades in a fraction of a second
function flash(t, at) { const k = (t - at) / 0.35; if (k < 0 || k > 1) return; out.save(); out.globalAlpha = 0.8 * (1 - k); out.fillStyle = "#fffaf0"; out.fillRect(0, 0, OW, OH); out.restore(); }
// a 1930s photograph print: the bride at the library door, framed in a white border, tinted sepia
function photo(x, y, w, t, { who = "pg-co-dau", flip = BOUQUET_LEFT, k = 1 } = {}) {
  if (k <= 0) return;
  const h = w * 0.72;
  out.save(); out.translate(x, y); out.rotate(-0.03 + 0.008 * Math.sin(t)); out.scale(k, k);
  out.shadowColor = "rgba(0,0,0,0.55)"; out.shadowBlur = 30; out.shadowOffsetY = 14;
  out.fillStyle = "#f3ecdd"; out.fillRect(-w / 2 - 26, -h / 2 - 26, w + 52, h + 80); out.shadowBlur = 0;
  out.save(); out.beginPath(); out.rect(-w / 2, -h / 2, w, h); out.clip();
  out.filter = "sepia(0.8) contrast(1.05)";
  out.drawImage(L["pl-sanh"], -w * 0.75, -h * 0.75, w * 1.5, h * 1.5);
  out.restore();
  out.save(); out.beginPath(); out.rect(-w / 2, -h / 2, w, h); out.clip(); out.filter = "sepia(0.6)";
  P(who, 0, h / 2 + h * 0.05, w * 0.32, { flip, shadow: 0 });
  out.restore();
  out.restore();
}
// Lily's note, written out on a card over the generated one
function note(x, y, k, t) {
  if (k <= 0) return;
  out.save(); out.translate(x, y); out.rotate(0.03 + 0.01 * Math.sin(t)); out.globalAlpha = Math.min(1, k * 2);
  out.fillStyle = "#efe7d3"; out.shadowColor = "rgba(0,0,0,0.5)"; out.shadowBlur = 18; out.fillRect(-380, -150, 760, 300); out.shadowBlur = 0;
  out.fillStyle = "#1f2a44"; out.font = `600 60px "Bradley Hand", "Noteworthy", "Chalkboard SE", cursive`;
  out.save(); out.beginPath(); out.rect(-380, -150, 760 * Math.min(1, k * 1.3) + 1, 300); out.clip();
  out.fillText("Don't look for me.", -320, -40); out.fillText("I'm happy.", -320, 40); out.fillText("L.", 200, 115);
  out.restore();
  out.restore();
}
const four = [["pg-julian", 330, 1000, 230, "THE GROOM"], ["pg-gerald", 770, 1000, 250, "THE UNCLE"], ["pg-clara", 1170, 1000, 210, "THE BRIDESMAID"], ["pg-hobbs", 1590, 1000, 210, "THE BUTLER"]];
// the four people in a row; `lit` lists which of them stand in the light (all by default)
function lineup(ts, { lit = [0, 1, 2, 3], enter = 0, labels = 0 } = {}) {
  four.forEach(([name, x, y, w, label], j) => {
    const on = lit.includes(j);
    spot(x, y - 40, on ? 1 : 0.12);
    piece(name, x, y, w, ts - 0.35 * j, { enter: enter ? (j < 2 ? -900 : 900) : 0, alpha: on ? 1 : 0.35 });
    if (labels) tag(label, x - 150, 820, 0.02 * (j - 1.5), pop(0.3 + 0.3 * j, ts), 40);
  });
}
const hall = (t) => { back("pl-sanh", t, 10); glow(DOOR[0], DOOR[1] - 260, 300, t, { a: 0.15, speed: 0.3 }); };
const library = (t) => { back("pl-thu-vien", t, 10); rain(t, 0.12, 0.15); };
const latch = (t) => { back("pl-cua-so", t, 10); rain(t, 0.35, 0.1); };
const garden = (t) => { back("pl-vuon", t, 10); dark(0.1); };
const bedroom = (t) => { back("pl-phong-co-dau", t, 10); };
// the veiled bride, with the bouquet in her left hand
const bride = (x, y, w, t, o = {}) => P("pg-co-dau", x, y + 3 * Math.sin(t * 1.5), w, { flip: BOUQUET_LEFT, shadow: 1, ...o });

const SCENES = [
  { shots: ["h1"], draw(ts, i, u, line, v) {
    if (line === 0) {
      const go = sm(0.5, 5, v);
      cam(ts, () => { hall(ts); bride(1500 + (DOOR[0] - 1500) * go, 1100 + (DOOR[1] + 40 - 1100) * go, 300 - 130 * go, v, { alpha: 1 - sm(5.2, 5.9, v) }); }, { rate: 0.015 });
      tag("2:00 PM", 80, 110, -0.03, pop(0.3, v), 60);
      tag("SIX GUESTS WATCHING", 1100, 230, 0.03, pop(3.2, v), 50);
      return;
    }
    cam(ts, () => { hall(ts); piece("pg-clara", DOOR[0], DOOR[1] + 40, 170, v, { alpha: sm(0.2, 0.9, v) }); }, { from: 1.05, rate: 0.02, cx: DOOR[0], cy: DOOR[1] - 150 });
    tag("2:12: THE BRIDESMAID, ALONE", 80, 110, -0.02, pop(0.4, v), 52);
    tag("THE BRIDE: GONE", 1150, 230, 0.03, pop(2.4, v), 56);
  } },
  { shots: ["h2"], draw(ts, i, u, line, v) {
    if (line === 0) {
      cam(ts, () => latch(ts), { from: 1.05, rate: 0.03, cx: LATCH[0], cy: LATCH[1] });
      ring(LATCH[0], LATCH[1], 150, sm(1, 1.8, v));
      tag("LATCHED FROM THE INSIDE", 80, 110, -0.02, pop(0.6, v), 54);
      return;
    }
    cam(ts, () => library(ts), { rate: 0.02, dx: -4 });
    tag("NO BRIDE", 80, 110, -0.02, pop(1.4, v), 64);
  } },
  { shots: ["h3"], draw(ts, i, u, line, v) {
    if (line === 0) {
      cam(ts, () => { back("pl-dinh-thu", ts, 8); piece("pg-vance", 1380, 1100, 300, v, { enter: 700, talk: 1 }); }, { rate: 0.01 });
      tag("INSPECTOR ADA VANCE", 80, 110, -0.02, pop(0.3, v), 54);
      return;
    }
    paper("#1d2333");
    lineup(v, { lit: line === 1 ? [] : [0, 1, 2, 3], enter: line === 1 });
    if (line === 1) tag("EVERY CLUE IS ON SCREEN", 560, 120, -0.02, pop(0.3, v), 56);
    if (line === 2) tag("WHERE IS THE BRIDE?", 600, 120, -0.02, pop(0.3, v), 64);
  } },
  { shots: ["w1"], draw(ts, i, u, line, v) {
    if (line === 0) {
      cam(ts, () => { hall(ts); bride(DOOR[0], DOOR[1] + 60, 200, v); P("pc-may-anh", 300, 1080, 360, { shadow: 1 }); }, { rate: 0.015 });
      flash(v, 1.2);
      photo(1350, 520, 560, ts, { k: sm(1.6, 2.3, v) });
      tag("THE PHOTOGRAPH", 80, 110, -0.02, pop(0.3, v), 54);
      if (v > 4) tag("BOUQUET: LEFT HAND", 80, 230, 0.02, pop(4.2, v), 46);
      return;
    }
    cam(ts, () => { hall(ts); piece("pg-hobbs", DOOR[0] + 220, DOOR[1] + 120, 200, v, { enter: 500 }); }, { from: 1.05, rate: 0.015, cx: DOOR[0], cy: DOOR[1] - 150 });
    tag("HOBBS, THE BUTLER", 80, 110, -0.02, pop(0.3, v), 52);
  } },
  { shots: ["w2"], draw(ts, i, u, line, v) {
    cam(ts, () => { hall(ts); piece("pg-hobbs", DOOR[0] + 220, DOOR[1] + 120, 200, ts, { talk: line === 0 }); }, { from: 1.05, rate: 0.015, cx: DOOR[0], cy: DOOR[1] - 150 });
    if (line === 0) { nameTag(line, v, 80, 110); tag("2:10 PM", 1300, 230, 0.03, pop(0.8, v), 56); }
    if (line === 1) { tag("WHO SAW CLARA GO IN?", 80, 110, -0.02, pop(0.5, v), 54); tag("\"SOMEBODY ELSE\"", 1200, 260, 0.03, pop(4.4, v), 54); }
  } },
  { shots: ["w3"], draw(ts, i, u, line, v) {
    if (line === 0) {
      cam(ts, () => { library(ts); P("pc-vay", SEAT[0], SEAT[1], 420, { shadow: 1 }); }, { from: 1.05, rate: 0.03, cx: SEAT[0], cy: SEAT[1] - 100 });
      ring(SEAT[0], SEAT[1] - 90, 230, sm(1.4, 2.2, v));
      tag("THE DRESS AND THE VEIL", 80, 110, -0.02, pop(0.6, v), 54);
      return;
    }
    cam(ts, () => latch(ts), { from: 1.1, rate: 0.03, cx: LATCH[0], cy: LATCH[1] });
    ring(LATCH[0], LATCH[1], 150, sm(0.6, 1.4, v));
    tag("PAINTED SHUT", 80, 110, -0.02, pop(1, v), 60);
  } },
  { shots: ["k1"], draw(ts, i, u, line, v) {
    cam(ts, () => { garden(ts); piece("pg-julian", 600, 1100, 300, ts, { right: 1, enter: -700, talk: line === 1 }); if (line === 0) P("pc-thu", 1380, 900, 460 * sm(2.2, 2.8, v) || 1, { shadow: 1, rot: 0.05 }); }, { rate: 0.015 });
    tag("JULIAN, THE GROOM", 80, 100, -0.02, pop(0.2, ts), 46);
    if (line === 0) tag("OWES MONEY ALL OVER LONDON", 900, 230, 0.03, pop(3.2, v), 46);
  } },
  { shots: ["k2"], draw(ts, i, u, line, v) {
    cam(ts, () => { library(ts); piece("pg-gerald", 1350, 1100, 320, ts, { enter: 700, talk: line === 1 }); }, { rate: 0.015, dx: -3 });
    tag("UNCLE GERALD", 80, 100, -0.02, pop(0.2, ts), 46);
    if (line === 0) tag("CONTROLS HER FORTUNE", 80, 220, 0.02, pop(1.4, v), 50);
    if (line === 1) tag("LILY WRITES RIGHT-HANDED", 80, 220, 0.02, pop(3.4, v), 48);
  } },
  { shots: ["k3"], draw(ts, i, u, line, v) {
    if (line < 2) {
      cam(ts, () => { bedroom(ts); piece("pg-clara", 1350, 1100, 250, ts, { enter: 700, talk: line === 1 }); }, { rate: 0.015 });
      tag("CLARA, THE BRIDESMAID", 80, 100, -0.02, pop(0.2, ts), 46);
      if (line === 0) tag("ALONE WITH THE BRIDE ALL MORNING", 80, 220, 0.02, pop(3, v), 44);
      return;
    }
    cam(ts, () => { library(ts); dark(0.2); P("pg-clara-viet", 1000, 1000, 600, { flip: PEN_LEFT, shadow: 1 }); }, { from: 1.0, rate: 0.015, cy: 500 });
    tag("PEN IN HER LEFT HAND", 80, 110, -0.02, pop(1.6, v), 54);
  } },
  { shots: ["k4"], draw(ts, i, u, line, v) {
    cam(ts, () => bedroom(ts), { from: 1.02, rate: 0.03, cx: WARDROBE[0], cy: WARDROBE[1] });
    if (line === 0) tag("THE BRIDE'S ROOM", 80, 110, -0.02, pop(0.4, v), 54);
    if (line === 1) { ring(WARDROBE[0], WARDROBE[1], 260, sm(0.3, 1.1, v)); tag("CASE AND COAT: GONE", 80, 110, -0.02, pop(0.6, v), 54); }
  } },
  { shots: ["p1", "p2"], draw(ts, i, u, line, v) {
    paper("#1d2333");
    const n = i === 0 && line === 1 ? Math.min(4, Math.floor(v / 0.9) + 1) : 4;
    lineup(ts, { lit: [0, 1, 2, 3].slice(0, n), labels: 1 });
    if (i === 0) tag("WHAT HAPPENED TO THE BRIDE?", 480, 100, -0.02, pop(0.2, ts), 58);
    if (i === 1) { tag("PAUSE NOW", 760, 120, -0.02, 1, 64); const left = Math.max(1, 4 - Math.floor(u)); tag(String(left), 920, 330, 0.03, pop(Math.floor(u), u, 0.3), 110); }
  } },
  { shots: ["r1"], draw(ts, i, u, line, v) {
    paper("#1d2333");
    if (line === 0) {
      photo(960, 470, 760, ts);
      ring(960 + (BOUQUET_LEFT ? 1 : -1) * 95, 546, 90, sm(1.2, 2, v));
      tag("BOUQUET: LEFT HAND", 80, 110, -0.02, pop(1, v), 52);
      if (v > 3.5) tag("LILY: RIGHT", 1260, 830, 0.03, pop(3.6, v), 44);
      if (v > 5) tag("CLARA: LEFT", 1260, 930 - 300, -0.02, pop(5.2, v), 44);
      return;
    }
    const k = sm(1.5, 3, v);
    spot(960, 960, 1);
    bride(960, 1060, 300, v, { alpha: 1 - k });
    piece("pg-clara", 960, 1060, 250, v, { alpha: k });
    tag("THE BRIDE WAS CLARA", 80, 110, -0.02, pop(2.8, v), 58);
  } },
  { shots: ["r2"], draw(ts, i, u, line, v) {
    if (line === 0) {
      const off = sm(0.6, 2.6, v);
      cam(ts, () => { library(ts); bride(SEAT[0] - 380, 1080, 300, v, { alpha: 1 - off }); piece("pg-clara", SEAT[0] - 380, 1080, 250, v, { alpha: off }); P("pc-vay", SEAT[0], SEAT[1], 420 * Math.max(0.01, off), { shadow: 1 }); }, { rate: 0.015 });
      tag("DRESS AND VEIL OFF", 80, 110, -0.02, pop(1.6, v), 54);
      return;
    }
    cam(ts, () => { hall(ts); piece("pg-hobbs", DOOR[0] + 220, DOOR[1] + 120, 200, ts, { talk: 1 }); }, { from: 1.05, rate: 0.015, cx: DOOR[0], cy: DOOR[1] - 150 });
    tag("\"CLARA HAS GONE IN\"", 80, 110, -0.02, pop(0.3, v), 54);
    cross(DOOR[0] + 220, DOOR[1] - 120, 150, sm(2.8, 3.6, v));
    tag("SHE WAS ALREADY INSIDE", 1050, 240, 0.03, pop(3.8, v), 48);
  } },
  { shots: ["r3"], draw(ts, i, u, line, v) {
    if (line === 0) {
      const out1 = sm(0.8, 4, v);
      cam(ts, () => { hall(ts); piece("pg-clara", DOOR[0] + (700 - 0) * out1, DOOR[1] + 40 + (1100 - DOOR[1] - 40) * out1, 170 + 110 * out1, v); }, { rate: 0.015 });
      tag("IN AS THE BRIDE", 80, 110, -0.02, pop(0.4, v), 52);
      tag("OUT AS HERSELF", 1150, 230, 0.03, pop(3, v), 52);
      return;
    }
    const go = sm(1, 6.5, v);
    cam(ts, () => { garden(ts); P("pg-lily", 500 + (GATE[0] - 500) * go, 1080 + (GATE[1] - 1080) * go, 300 - 170 * go, { flip: 0, shadow: 1, alpha: 1 - sm(6.5, 7.2, v) }); }, { rate: 0.012 });
    dark(0.15);
    tag("LONG BEFORE TWO", 80, 110, -0.02, pop(0.6, v), 54);
  } },
  { shots: ["r4"], draw(ts, i, u, line, v) {
    if (line === 0) {
      paper("#1d2333");
      lineup(v, { lit: v < 3 ? [0, 1] : [2, 3] });
      if (v >= 3) tag("CLARA AND HOBBS", 1060, 120, 0.02, pop(3.2, v), 56);
      return;
    }
    if (line === 1) {
      cam(ts, () => { library(ts); dark(0.35); P("pc-giay", 960, 1040, 620, { shadow: 1, rot: -0.04 }); note(960, 450, sm(0.8, 3.5, v), ts); }, { rate: 0.01 });
      tag("LILY'S NOTE", 80, 110, -0.02, pop(0.3, v), 52);
      return;
    }
    cam(ts, () => { library(ts); piece("pg-vance", 1200, 1100, 300, ts, { talk: 1 }); }, { rate: 0.015 });
    stamp("NO CRIME", 620, 520, pop(1.6, v), RED, 70);
  } },
  { shots: ["kết"], draw(ts) {
    back("pl-dinh-thu", ts, 8);
    dark(0.15);
    stamp("CASE CLOSED", 560, 700, pop(0.2, ts), RED, 64);
  } },
];

start({ plates: PLATES, cuts: CUTS, scenes: SCENES, card: ["Did you solve it?", "THE BRIDE WHO NEVER CAME OUT", ""] });
