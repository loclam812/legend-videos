// The paper-cut scenes of "The Night Train Pearls". Wide frame: 1920x1080. The engine is giay/may.js; the layers are listed in
// anh.js. Built like mat-dien-giay-en/canh.js after its viewer feedback: every scene moves (entrances, talking puppets, lamp
// light, steam, drifting music notes). Captions sit at about 900 to 1040 px, so faces and clues stay above that.
const PLATES = ["pl-tau", "pl-khoang", "pl-hanh-lang", "pl-toa-an"];
const CUTS = ["pc-hop-trang", "pc-ngoc", "pc-may-hat", "pc-vi", "pc-hop-dan", "pc-thu", "pg-penrose", "pg-briggs", "pg-doyle", "pg-vane"];
// which way the generated pieces face, found by looking at them: all four stand facing the viewer
const LEFT = { penrose: 1, briggs: 1, doyle: 1, vane: 1 };
const RED = "#c8402f", NIGHT = "#0b1020";

const back = (name, t, total) => { out.save(); out.translate(960, 540); out.scale(1.16, 1.16); out.translate(-960, -540); plate(name, t, total, 0.5); out.restore(); };
function paper(color) { out.save(); out.fillStyle = color; out.fillRect(0, 0, OW, OH); out.restore(); }
function cam(t, fn, { from = 1, rate = 0.02, cx = 960, cy = 540, dx = 0 } = {}) {
  const k = from + rate * t;
  out.save(); out.translate(cx + dx * t, cy); out.scale(k, k); out.translate(-cx, -cy); fn(); out.restore();
}
function dark(a) { if (a <= 0) return; out.save(); out.globalAlpha = Math.min(1, a); out.fillStyle = NIGHT; out.fillRect(0, 0, OW, OH); out.restore(); }
const speaker = (line) => (window.CUT[window.SHOT_N].lines[line] || {}).who;
function nameTag(line, v, x = 60, y = 90) { const who = speaker(line); if (who) tag(who.toUpperCase(), x, y, -0.02, pop(0, v), 40); }
// a puppet breathing; it slides in from `enter` px aside over its first second, and while `talk` it rocks and bobs
function piece(name, x, y, w, t, { right = 0, bob = 4, alpha = 1, enter = 0, talk = 0 } = {}) {
  const slide = enter * (1 - sm(0, 0.9, t)), rock = talk ? 0.022 * Math.sin(t * 9) : 0.006 * Math.sin(t * 1.3);
  const hopY = talk ? -6 * Math.abs(Math.sin(t * 9)) : 0;
  P(name, x + slide, y + bob * Math.sin(t * 1.5) + hopY, w, { flip: (LEFT[name.slice(3)] === 1) === !!right, alpha, rot: rock, shadow: 1 });
}
// the carriage sways on the rails
const sway = (t) => 3 * Math.sin(t * 2.3) + 1.5 * Math.sin(t * 5.1);
function glow(x, y, r, t, { color = "255,200,110", a = 0.45, speed = 1 } = {}) {
  const f = 1 + 0.1 * Math.sin(t * 13 * speed) + 0.06 * Math.sin(t * 29 * speed + 1);
  const g = out.createRadialGradient(x, y, 0, x, y, r * f);
  g.addColorStop(0, `rgba(${color},${a})`); g.addColorStop(1, `rgba(${color},0)`);
  out.save(); out.globalCompositeOperation = "lighter"; out.fillStyle = g; out.fillRect(x - r * 1.2, y - r * 1.2, r * 2.4, r * 2.4); out.restore();
}
// night outside the windows rushing past: pale streaks
function rushing(t, x0, y0, x1, y1, a = 0.35) {
  out.save(); out.beginPath(); out.rect(x0, y0, x1 - x0, y1 - y0); out.clip(); out.strokeStyle = "#8fa3c4"; out.lineWidth = 3;
  for (let i = 0; i < 18; i++) {
    const y = y0 + rnd(i, 4) * (y1 - y0), x = x1 - ((t * 900 * (0.6 + rnd(i, 5)) + rnd(i, 6) * 2000) % 2000);
    out.globalAlpha = a * rnd(i, 7); out.beginPath(); out.moveTo(x, y); out.lineTo(x + 160, y); out.stroke();
  }
  out.restore();
}
// steam puffs rolling back from the chimney at (x, y)
function steam(x, y, t, n = 9) {
  out.save();
  for (let i = 0; i < n; i++) {
    const k = (t * 0.25 + i / n) % 1;
    out.globalAlpha = 0.55 * Math.sin(Math.PI * k); out.fillStyle = "#dfe3ea";
    out.beginPath(); out.arc(x + 380 * k + 20 * Math.sin(i), y - 260 * k * (0.6 + 0.4 * Math.sin(k * 3)), 18 + 70 * k, 0, 7); out.fill();
  }
  out.restore();
}
// music notes drifting from (x, y); `burst` restarts them, so a record put on again shows as the same notes starting over
function notes(x, y, t, { a = 1, burst = 0 } = {}) {
  out.save(); out.fillStyle = "#ffe6a3"; out.shadowColor = "rgba(255,210,120,0.9)"; out.shadowBlur = 18; out.font = '96px "Apple Symbols", "Arial Unicode MS", serif';
  for (let i = 0; i < 6; i++) {
    const k = burst ? ((t % burst) / burst + i * 0.04) % 1 : (t * 0.22 + i / 6) % 1;
    out.globalAlpha = a * Math.sin(Math.PI * Math.min(1, k * 1.3));
    out.fillText(i % 2 ? "♫" : "♪", x + 260 * k + 40 * Math.sin(k * 8 + i), y - 300 * k - 30 * i * (burst ? 1 : 0));
  }
  out.restore();
}
// a record drawn by code (the generated one came back as a gramophone): half out of its brown sleeve when `sleeve`
function record(x, y, r, t, { sleeve = 1, spin = 0 } = {}) {
  out.save(); out.translate(x, y);
  if (sleeve) { out.save(); out.rotate(-0.08); out.fillStyle = "#a8865a"; out.strokeStyle = "#2a1a0c"; out.lineWidth = 5; out.fillRect(-r * 0.2, -r * 1.05, r * 2.1, r * 2.1); out.strokeRect(-r * 0.2, -r * 1.05, r * 2.1, r * 2.1); out.restore(); }
  out.rotate(spin * t * 3);
  out.fillStyle = "#121216"; out.beginPath(); out.arc(0, 0, r, 0, 7); out.fill();
  out.strokeStyle = "rgba(255,255,255,0.12)"; out.lineWidth = 2;
  for (let g = 0.45; g < 0.97; g += 0.08) { out.beginPath(); out.arc(0, 0, r * g, 0, 7); out.stroke(); }
  out.strokeStyle = "rgba(255,255,255,0.28)"; out.lineWidth = 6; out.beginPath(); out.arc(0, 0, r * 0.75, -0.6, -0.1); out.stroke();
  out.fillStyle = RED; out.beginPath(); out.arc(0, 0, r * 0.3, 0, 7); out.fill();
  out.fillStyle = "#f3e7c8"; out.beginPath(); out.arc(0, 0, r * 0.04, 0, 7); out.fill();
  out.restore();
}
// the bow across the frame with the shop's paper band still round its hair, drawn by code over the generated bow
function bow(x, y, w, t, { band = 1 } = {}) {
  P("pc-vi", x, y + tall("pc-vi", w) / 2, w, { shadow: 1, rot: 0.01 * Math.sin(t * 1.2) });
  if (!band) return;
  out.save(); out.translate(x + w * 0.08, y); out.rotate(0.01 * Math.sin(t * 1.2));
  const bw = w * 0.07, bh = tall("pc-vi", w) * 0.9;
  out.fillStyle = "#f4ecd8"; out.strokeStyle = "#2a2018"; out.lineWidth = 4;
  out.fillRect(-bw / 2, -bh / 2, bw, bh); out.strokeRect(-bw / 2, -bh / 2, bw, bh);
  out.fillStyle = RED; out.fillRect(-bw / 2, -bh * 0.12, bw, bh * 0.24);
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
  out.fillStyle = g; out.beginPath(); out.moveTo(x - 60, 0); out.lineTo(x + 60, 0); out.lineTo(x + 260, y); out.lineTo(x - 260, y); out.closePath(); out.fill();
  out.restore();
}
const lineup = [["pg-briggs", 420, 1000, 290, "THE CONDUCTOR"], ["pg-doyle", 960, 1000, 230, "THE BUSINESSMAN"], ["pg-vane", 1500, 1000, 250, "THE VIOLINIST"]];
function suspects(ts, n, { enter = 0 } = {}) {
  lineup.forEach(([name, x, y, w], j) => {
    const on = n >= 3 || Math.floor(n) === j ? 1 : 0.35;
    spot(x, y - 40, on === 1 ? 1 : 0.15);
    piece(name, x, y, w, ts - 0.35 * j, { enter: enter ? (j - 1) * 900 || -900 : 0, alpha: 0.4 + 0.6 * on });
  });
}
// the compartment: bed on the left, the fold-down table under the window on the right (its top at about y 690)
function compartment(t, total) {
  out.save(); out.translate(0, sway(t));
  back("pl-khoang", t, total);
  rushing(t, 1250, 120, 1780, 560);
  glow(1180, 170, 300, t, { a: 0.3, speed: 0.4 });
  out.restore();
}
function corridor(t, total) {
  out.save(); out.translate(0, sway(t));
  back("pl-hanh-lang", t, total);
  rushing(t, 1340, 140, 1900, 880, 0.3);
  for (const [x, y, r] of [[960, 90, 200], [960, 260, 120]]) glow(x, y, r, t, { a: 0.3, speed: 0.3 });
  out.restore();
}
function diner(t, total) {
  out.save(); out.translate(0, sway(t) * 0.7);
  back("pl-toa-an", t, total);
  for (const [x, y] of [[520, 700], [1460, 700]]) glow(x, y, 160, t, { a: 0.35, speed: 0.5 });
  out.restore();
}

const SCENES = [
  { shots: ["h1"], draw(ts, i, u, line, v) {
    cam(ts, () => { back("pl-tau", ts, 9); for (const x of [390, 470, 560, 640]) glow(x, 800, 70, ts, { a: 0.35, speed: 0.6 }); steam(170, 660, ts); glow(380, 160, 260, 0, { color: "220,230,255", a: 0.25 }); },
      { from: 1.05, rate: 0.02, cx: 700, cy: 600, dx: 8 });
    dark(0.15);
    if (line === 1) tag("11:00 PM", 80, 110, -0.03, pop(0.3, v), 64);
  } },
  { shots: ["h2", "c1"], draw(ts, i, u, line, v) {
    const close = i === 1 && line === 0 ? sm(0, 1.4, v) : i === 1 ? 1 - sm(0, 1.2, v) : 0;
    cam(ts, () => {
      compartment(ts, 12);
      P("pc-hop-trang", 640, 800, 260, { shadow: 1 });
      if (i === 0) piece("pg-penrose", 1240, 1100, 250, u, { enter: 700, talk: !!speaker(line) });
    }, { from: 1 + 0.8 * close, rate: 0.01, cx: 960 - 320 * close, cy: 540 + 200 * close });
    if (i === 0) { tag("11:20 PM", 80, 110, -0.03, pop(0, u), 64); if (line >= 1) tag("THE PEARLS: GONE", 1100, 110, 0.02, pop(0, v), 58); nameTag(line, v, 80, 230); }
    if (i === 1 && line === 0) tag("EMPTY", 1100, 160, 0.03, pop(0.8, v), 64);
    if (i === 1 && line === 1) { tag("NEXT DOOR:", 80, 110, -0.02, pop(0.2, v), 50); tag("MISS VANE, VIOLINIST", 80, 220, 0.01, pop(0.6, v), 50); notes(150, 700, ts, { a: 0.6 }); }
  } },
  { shots: ["h3"], draw(ts, i, u, line) {
    paper("#1d2333");
    rushing(ts, 0, 0, OW, OH, 0.15);
    suspects(ts, ts < 1 ? 3 : (ts - 1) % 3, { enter: 1 });
    dark(0.15);
    tag("YOU ARE THE INSPECTOR", 560, 80, -0.02, pop(0.2, ts), 54);
    if (line >= 1) tag("EVERY CLUE IS ON SCREEN", 1180, 300, 0.03, 1, 40);
  } },
  { shots: ["b1", "b2"], draw(ts, i, u, line, v) {
    cam(ts, () => {
      corridor(ts, 14);
      if (i === 1) notes(330, 560, ts, { burst: 3.2 });
      piece("pg-briggs", 1150, 1100, 300, ts, { enter: 800, talk: !!speaker(line) });
    }, { rate: 0.012, dx: -4 });
    if (i === 0) { tag("MR BRIGGS, THE CONDUCTOR", 80, 100, -0.02, pop(0.2, u), 46); if (line === 0) tag("A KEY TO EVERY DOOR", 1100, 230, 0.03, pop(1.2, v), 44); if (line === 2) tag("THIRD CLASS, 11:00 TO 11:20", 900, 230, 0.02, pop(0.6, v), 44); }
    if (i === 1) { tag("MISS VANE'S DOOR", 120, 140, -0.03, pop(0.2, u), 44); if (line === 1) tag("SAME TUNE, FROM THE START", 860, 230, 0.03, pop(1.5, v), 48); }
  } },
  { shots: ["d1"], draw(ts, i, u, line, v) {
    cam(ts, () => {
      diner(ts, 12);
      piece("pg-doyle", 560, 1100, 230, ts, { enter: -700, talk: speaker(line) === "Mr Doyle" });
      if (line === 2) piece("pg-penrose", 1380, 1100, 250, v, { enter: 600, talk: 1 });
    }, { rate: 0.015, dx: 4 });
    if (line === 0) P("pc-thu", 1300, 820, 520 * pop(1.4, v), { rot: 0.05 + 0.02 * Math.sin(ts * 2), shadow: 1 });
    tag("MR DOYLE, A BUSINESSMAN", 80, 100, -0.02, pop(0.2, ts), 46);
    if (line === 0) tag("A LETTER FROM HIS BANK", 1080, 200, 0.03, pop(1.6, v), 46);
    if (line >= 1) nameTag(line, v, 80, 220);
    if (line === 2) tag("\"HE NEVER LEFT HIS SEAT\"", 980, 200, 0.02, pop(0.5, v), 46);
  } },
  { shots: ["v1", "v2"], draw(ts, i, u, line, v) {
    if (i === 0) {
      const look = line >= 2 ? sm(0, 1.2, line === 2 ? v : 9) : 0;
      cam(ts, () => {
        compartment(ts, 12);
        P("pc-may-hat", 1420, 700, 300, { shadow: 1 });
        record(1640, 660, 70, ts);
        piece("pg-vane", 640, 1100, 250, u, { enter: -700, talk: !!speaker(line) });
      }, { from: 1 + 0.6 * look, rate: 0.01, cx: 960 + 560 * look, cy: 540 + 60 * look });
      tag("MISS CLARA VANE, VIOLINIST", 80, 100, -0.02, pop(0.2, u), 46);
      if (speaker(line)) nameTag(line, v, 80, 220);
      if (line >= 2) tag("A GRAMOPHONE AND A VIOLIN RECORD", 700, 160, 0.02, line === 2 ? pop(1, v) : 1, 44);
      return;
    }
    // v2: close on the bow, the paper band from the shop still round its hair
    paper("#2a2f3f");
    glow(960, 520, 700, ts, { a: 0.25, speed: 0.3 });
    cam(ts, () => bow(960, 560, 1500, ts), { from: 1, rate: 0, cx: 960 + 120 * sm(0.5, 2.5, u), cy: 560 });
    ring(960 + 1500 * 0.08, 560, 150, sm(1.5, 2.3, u));
    tag("STILL IN THE SHOP'S PAPER BAND", 360, 160, -0.02, pop(1.2, u), 54);
  } },
  { shots: ["p1", "p2"], draw(ts, i, u, line, v) {
    paper("#1d2333");
    rushing(ts, 0, 0, OW, OH, 0.2);
    const n = i === 0 && line === 1 ? Math.min(3, Math.floor(v / 0.9)) : 3;
    suspects(ts, n);
    lineup.forEach(([, x, , , label], j) => tag(label, x - 190, 820, 0.02 * (j - 1), pop(0.3 + 0.3 * j, ts), 42));
    if (i === 0) tag("WHO TOOK THE PEARLS?", 560, 100, -0.02, pop(0.2, ts), 60);
    if (i === 1) { tag("PAUSE NOW", 760, 120, -0.02, 1, 64); const left = Math.max(1, 4 - Math.floor(u)); tag(String(left), 920, 330, 0.03, pop(Math.floor(u), u, 0.3), 110); }
  } },
  { shots: ["r1"], draw(ts, i, u, line) {
    cam(ts, () => { corridor(ts, 8); piece("pg-briggs", 1150, 1100, 300, ts); }, { rate: 0.02, dx: -6 });
    tag("CLUE: THE DOOR WAS UNLOCKED", 80, 100, -0.02, pop(0.6, ts), 48);
    if (line >= 1) tag("30 PASSENGERS SAW HIM", 900, 230, 0.03, 1, 46);
    cross(1150, 560, 200, sm(5.5, 6.5, ts));
  } },
  { shots: ["r2"], draw(ts) {
    cam(ts, () => { diner(ts, 8); piece("pg-doyle", 560, 1100, 230, ts); piece("pg-penrose", 1380, 1100, 250, ts - 0.3); }, { rate: 0.02, dx: 5 });
    tag("WATCHED THE WHOLE TIME", 900, 140, 0.02, pop(1.4, ts), 50);
    cross(560, 560, 200, sm(3.5, 4.5, ts));
  } },
  { shots: ["r3"], draw(ts, i, u, line) {
    cam(ts, () => { corridor(ts, 10); notes(330, 560, ts, { burst: 2.6 }); }, { from: 1.05, rate: 0.03, cx: 420, cy: 560 });
    tag("HEARD TWICE", 80, 100, -0.02, pop(0.3, ts), 50);
    if (line >= 1) { tag("SAME TUNE, FROM THE START", 820, 200, 0.03, 1, 50); tag("= A RECORD PUT ON AGAIN", 900, 320, -0.02, pop(3, u - window.CUT[window.SHOT_N].lines[0].dur), 46); }
  } },
  { shots: ["r4"], draw(ts, i, u, line, v) {
    if (line === 0) {
      paper("#2a2f3f");
      glow(960, 520, 700, ts, { a: 0.25, speed: 0.3 });
      bow(960, 560, 1500, ts);
      ring(960 + 1500 * 0.08, 560, 150, sm(0.6, 1.4, v));
      tag("NOBODY PLAYED THIS VIOLIN", 420, 160, -0.02, pop(0.4, v), 56);
      return;
    }
    // the gramophone plays to an empty room while Miss Vane slips out towards the wall next door
    cam(ts, () => {
      compartment(ts, 8);
      P("pc-may-hat", 1420, 700, 300, { shadow: 1 });
      glow(1350, 480, 260, ts, { a: 0.3, speed: 2 });
      notes(1300, 470, ts);
      piece("pg-vane", 640 - 700 * sm(1.5, 4, v), 1100, 250, v, { alpha: 1 - sm(3, 4, v) });
    }, { rate: 0.02, dx: -5 });
    tag("THE MUSIC: THE GRAMOPHONE", 80, 100, -0.02, pop(0.2, v), 50);
  } },
  { shots: ["r5", "kết"], draw(ts, i, u) {
    paper("#1d2333");
    glow(960, 560, 600, ts, { a: 0.2, speed: 0.3 });
    P("pc-hop-dan", 960, 900, 900, { shadow: 1 });
    // the pearls rise out of the torn lining
    const up = sm(1, 2.6, ts);
    if (up > 0) { glow(960, 640 - 200 * up, 300, ts, { a: 0.4 * up }); P("pc-ngoc", 960, 700 - 220 * up, 420 * (0.6 + 0.4 * up), { rot: 0.05 * Math.sin(ts * 2), alpha: Math.min(1, up * 2) }); }
    if (i === 0) tag("SEWN INTO THE LINING", 80, 100, -0.02, pop(0.6, ts), 52);
    stamp("CASE CLOSED", 560, 700, pop(i === 1 ? 0.2 : 99, u), RED, 64);
  } },
];

start({ plates: PLATES, cuts: CUTS, scenes: SCENES, card: ["Did you solve it?", "THE NIGHT TRAIN PEARLS", ""] });
