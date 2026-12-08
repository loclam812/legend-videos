// The paper-cut scenes of "Checkmate for the Wrong Man". Wide frame: 1920x1080. The engine is giay/may.js; the layers are
// listed in anh.js. Built like co-dau-giay-en/canh.js: every scene moves (entrances, talking puppets, rain, a board turned
// round, the castling move). The wall of photographs, the close-up board and the small top-down board are drawn by code: the twist
// rests on who holds white, and the model does not draw chess positions on request. Captions sit at about 900 to 1040 px.
const PLATES = ["pl-cau-lac-bo", "pl-phong-dau", "pl-tuong", "pl-quay", "pl-hanh-lang"];
const CUTS = ["pc-vua-trang", "pc-xe-trang", "pc-binh", "pc-khan", "pc-bien-ban", "pg-lund", "pg-felix", "pg-felix-viet", "pg-pell", "pg-moss", "pg-boi", "pg-vance"];
// which way the generated pieces face, found by looking at them: 1 means the piece faces left (or the viewer) as generated
const LEFT = { lund: 1, felix: 1, "felix-viet": 0, pell: 1, moss: 1, boi: 1, vance: 1 };
const RED = "#c8402f", NIGHT = "#0b1020";
// the chess table in pl-phong-dau on the 1920x1080 frame, found by looking at it
const TABLE = [948, 770];
// the close-up board is drawn by code (the generated one came back as a shapeless octagon): a perspective board whose far
// edge is at FAR_Y and near edge at NEAR_Y; E1 and H1 are the centres of the two squares the castling move starts from
const FAR_Y = 200, NEAR_Y = 860;
const E1 = [1052, 819], H1 = [1609, 819], SQ = 186;
// the generated plates came back with pale paper borders, so these are drawn larger
const ZOOM = { "pl-tuong": 1.22, "pl-cau-lac-bo": 1.22 };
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
const face = (name, right) => (LEFT[name.slice(3)] === 1) === !!right;
// one framed photograph of a past final, tinted sepia, with a brass plaque naming the year and who held white
function print(x, y, w, year, rival, k = 1) {
  if (k <= 0) return;
  const h = w * 0.75;
  out.save(); out.translate(x, y); out.scale(k, k);
  out.shadowColor = "rgba(0,0,0,0.6)"; out.shadowBlur = 24; out.shadowOffsetY = 10;
  out.fillStyle = "#5e4520"; out.fillRect(-w / 2 - 20, -h / 2 - 20, w + 40, h + 40);
  out.shadowColor = "transparent"; out.fillStyle = "#e9dfc6"; out.fillRect(-w / 2 - 8, -h / 2 - 8, w + 16, h + 16);
  out.save(); out.beginPath(); out.rect(-w / 2, -h / 2, w, h); out.clip();
  out.filter = "sepia(0.85) contrast(1.05)";
  out.drawImage(L["pl-phong-dau"], -w * 0.9, -h * 0.8, w * 1.8, h * 1.8);
  P("pg-lund", -w * 0.24, h / 2 + h * 0.1, w * 0.3, { flip: face("pg-lund", 1), shadow: 0 });
  P(rival ? "pg-pell" : "pg-felix", w * 0.24, h / 2 + h * 0.1, w * 0.24, { flip: face(rival ? "pg-pell" : "pg-felix", 0), shadow: 0, alpha: rival ? 1 : 0 });
  out.fillStyle = "#3b2a17"; out.fillRect(-w * 0.12, h * 0.12, w * 0.24, h * 0.06);
  out.restore();
  out.fillStyle = "#b8923f"; out.fillRect(-w * 0.44, h / 2 + 34, w * 0.88, 74);
  out.fillStyle = "#2a1d0e"; out.textAlign = "center"; out.textBaseline = "middle";
  out.font = `700 ${Math.round(w * 0.065)}px "Avenir Next", "Helvetica Neue", Arial, sans-serif`;
  out.fillText(`${year} FINAL`, 0, h / 2 + 54);
  out.fillText(rival ? "LUND (WHITE) v PELL" : "LUND (WHITE)", 0, h / 2 + 88);
  out.restore();
}
const FINALS = [[260, 1918, 1], [620, 1923, 0], [980, 1928, 0], [1340, 1933, 0], [1700, 1937, 0]];
function wall(t, { appear = 0 } = {}) {
  back("pl-tuong", t, 10); dark(0.15);
  FINALS.forEach(([x, year, rival], j) => print(x, 400, 290, year, rival, appear ? pop(0.4 + 0.35 * j, appear) : 1));
}
// a small top-down board: white discs start on Lund's side (bottom) and `turn` 0..1 spins the board half round
function miniBoard(x, y, s, turn, k = 1) {
  if (k <= 0) return;
  const q = s / 8;
  out.save(); out.globalAlpha = Math.min(1, k * 2);
  out.fillStyle = "rgba(10,14,28,0.75)"; out.fillRect(x - s / 2 - 70, y - s / 2 - 90, s + 140, s + 180);
  out.font = `800 34px "Avenir Next", "Helvetica Neue", Arial, sans-serif`; out.textAlign = "center"; out.fillStyle = "#f3ecdd";
  out.fillText("FELIX", x, y - s / 2 - 40); out.fillText("LUND", x, y + s / 2 + 64);
  out.translate(x, y); out.rotate(Math.PI * sm(0, 1, turn)); out.translate(-s / 2, -s / 2);
  for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) { out.fillStyle = (r + c) % 2 ? "#5b4126" : "#d9c39a"; out.fillRect(c * q, r * q, q, q); }
  for (let c = 0; c < 8; c++) for (const [r, col] of [[6, "#fbf6ea"], [7, "#fbf6ea"], [0, "#1a1a1a"], [1, "#1a1a1a"]]) {
    out.fillStyle = col; out.strokeStyle = "#7a6a50"; out.lineWidth = 2;
    out.beginPath(); out.arc(c * q + q / 2, r * q + q / 2, q * 0.32, 0, 7); out.fill(); out.stroke();
  }
  out.restore();
}
// the castling move on the close-up board: `k` 0..1 slides the king two squares right, then lifts the rook over it
function castle(k, { glowKing = 0, t = 0 } = {}) {
  const kingX = E1[0] + 2 * SQ * sm(0, 0.5, k), rookX = H1[0] - 2 * SQ * sm(0.5, 1, k), lift = 60 * Math.sin(Math.PI * sm(0.5, 1, k));
  P("pc-xe-trang", rookX, H1[1] + 25 - lift, SQ * 0.75, { shadow: 1 });
  if (glowKing) glow(kingX, E1[1] - SQ * 0.4, 220, t, { color: "140,230,120", a: 0.35 * glowKing, speed: 0.4 });
  P("pc-vua-trang", kingX, E1[1] + 25, SQ * 0.8, { shadow: 1 });
}
// the corner of a square on the perspective board: c 0..8 from a-file to h-file, r 0..8 from the far rank to the near one
function corner(c, r) { const k = r / 8, hw = 480 + 280 * k; return [960 - hw + (2 * hw * c) / 8, FAR_Y + (NEAR_Y - FAR_Y) * k]; }
// a few pawns left on the board at move twenty: [file, rank from the far side, white]
const PAWNS = [[0, 1, 0], [1, 1, 0], [5, 2, 0], [6, 1, 0], [7, 1, 0], [3, 3, 0], [4, 4, 1], [0, 6, 1], [1, 6, 1], [5, 6, 1], [6, 6, 1], [7, 6, 1], [2, 5, 1]];
function board(t) {
  const g = out.createLinearGradient(0, 0, 0, OH); g.addColorStop(0, "#1b130c"); g.addColorStop(1, "#3a2817");
  out.fillStyle = g; out.fillRect(0, 0, OW, OH);
  const [ax, ay] = corner(0, 0), [bx] = corner(8, 0), [cx, cy] = corner(8, 8), [dx] = corner(0, 8);
  out.save(); out.shadowColor = "rgba(0,0,0,0.6)"; out.shadowBlur = 40; out.shadowOffsetY = 18; out.fillStyle = "#4a3320";
  out.beginPath(); out.moveTo(ax - 30, ay - 24); out.lineTo(bx + 30, ay - 24); out.lineTo(cx + 46, cy + 34); out.lineTo(dx - 46, cy + 34); out.closePath(); out.fill(); out.restore();
  for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
    const q = [corner(c, r), corner(c + 1, r), corner(c + 1, r + 1), corner(c, r + 1)];
    out.fillStyle = (r + c) % 2 ? "#5b4126" : "#d9c39a";
    out.beginPath(); q.forEach(([x, y], j) => (j ? out.lineTo(x, y) : out.moveTo(x, y))); out.closePath(); out.fill();
  }
  for (const [c, r, white] of PAWNS) {
    const [x0, y0] = corner(c + 0.5, r + 0.5), s = 0.55 + 0.45 * (r / 8);
    out.fillStyle = white ? "#f3ecdd" : "#1c1c22"; out.strokeStyle = white ? "#8a7a60" : "#000"; out.lineWidth = 2;
    out.beginPath(); out.moveTo(x0 - 34 * s, y0 + 10 * s); out.lineTo(x0 + 34 * s, y0 + 10 * s); out.lineTo(x0 + 14 * s, y0 - 50 * s); out.lineTo(x0 - 14 * s, y0 - 50 * s); out.closePath(); out.fill(); out.stroke();
    out.beginPath(); out.arc(x0, y0 - 62 * s, 20 * s, 0, 7); out.fill(); out.stroke();
  }
  glow(960, 120, 700, t, { a: 0.12, speed: 0.2 });
}
const hallLit = (t, a = 0) => { back("pl-phong-dau", t, 10); dark(a); glow(TABLE[0], TABLE[1] - 300, 380, t, { a: 0.18, speed: 0.3 }); };
const street = (t) => { back("pl-cau-lac-bo", t, 8); rain(t, 0.8); };
const bar = (t) => { back("pl-quay", t, 10); };
const corridor = (t) => { back("pl-hanh-lang", t, 10); rain(t, 0.08, 0.1); };
const writer = (x, y, w, t, o = {}) => P("pg-felix-viet", x, y + 2 * Math.sin(t * 1.5), w, { flip: face("pg-felix-viet", 1), shadow: 1, ...o });
const four = [["pg-lund", 330, 1000, 260, "THE CHAMPION"], ["pg-moss", 770, 1000, 220, "THE COACH"], ["pg-pell", 1170, 1000, 210, "THE SECRETARY"], ["pg-boi", 1590, 1000, 210, "THE WAITER"]];
// the four people in a row; `lit` lists which of them stand in the light (all by default)
function lineup(ts, { lit = [0, 1, 2, 3], enter = 0, labels = 0 } = {}) {
  four.forEach(([name, x, y, w, label], j) => {
    const on = lit.includes(j);
    spot(x, y - 40, on ? 1 : 0.12);
    piece(name, x, y, w, ts - 0.35 * j, { enter: enter ? (j < 2 ? -900 : 900) : 0, alpha: on ? 1 : 0.35 });
    if (labels) tag(label, x - 150, 820, 0.02 * (j - 1.5), pop(0.3 + 0.3 * j, ts), 40);
  });
}
const players = (t, { talk = -1, enter = 0 } = {}) => {
  piece("pg-lund", TABLE[0] - 420, 1100, 330, t, { right: 1, enter: enter ? -700 : 0, talk: talk === 0 });
  piece("pg-felix", TABLE[0] + 420, 1100, 260, t - 0.3, { enter: enter ? 700 : 0, talk: talk === 1 });
};

const SCENES = [
  { shots: ["h1"], draw(ts, i, u, line, v) {
    if (line === 0) {
      const fall = sm(5.5, 6.6, v);
      cam(ts, () => { hallLit(ts); writer(TABLE[0] + 40 * fall, TABLE[1] + 330 + 60 * fall, 560, v, { rot: 0.55 * fall, alpha: 1 - 0.6 * fall }); }, { rate: 0.015, cx: TABLE[0], cy: TABLE[1] });
      tag("THE CLUB FINAL", 80, 110, -0.03, pop(0.3, v), 58);
      tag("MOVE 20", 1350, 230, 0.03, pop(4.2, v), 60);
      return;
    }
    cam(ts, () => { bar(ts); P("pc-binh", 960, 980, 520, { shadow: 1 }); }, { from: 1.05, rate: 0.02, cy: 700 });
    tag("POISON", 80, 110, -0.02, pop(0.3, v), 64);
    stamp("GLASS: CLEAN", 1350, 300, pop(2.6, v), RED, 60);
  } },
  { shots: ["h2"], draw(ts, i, u, line, v) {
    if (line === 0) {
      cam(ts, () => hallLit(ts, 0.1), { rate: 0.02, dx: -5 });
      tag("FORTY PEOPLE WATCHING", 80, 110, -0.02, pop(0.6, v), 54);
      tag("NOBODY SAW HOW", 1150, 230, 0.03, pop(2.8, v), 52);
      return;
    }
    paper("#1d2333"); spot(960, 980, 0.6);
    piece("pg-felix", 960, 1060, 280, v, { alpha: 0.4 + 0.5 * sm(0.3, 1.5, v) });
    tag("FELIX HART: ALIVE, JUST", 80, 110, -0.02, pop(0.5, v), 54);
  } },
  { shots: ["h3"], draw(ts, i, u, line, v) {
    if (line === 0) {
      cam(ts, () => { street(ts); piece("pg-vance", 1380, 1100, 300, v, { enter: 700, talk: 1 }); }, { rate: 0.01 });
      tag("INSPECTOR ADA VANCE", 80, 110, -0.02, pop(0.3, v), 54);
      return;
    }
    paper("#1d2333");
    lineup(v, { lit: line === 1 ? [] : [0, 1, 2, 3], enter: line === 1 });
    if (line === 1) tag("EVERY CLUE IS ON SCREEN", 560, 120, -0.02, pop(0.3, v), 56);
    if (line === 2) tag("WHO IS THE POISONER?", 600, 120, -0.02, pop(0.3, v), 64);
  } },
  { shots: ["w1"], draw(ts, i, u, line, v) {
    if (line === 0) {
      cam(ts, () => wall(ts, { appear: v }), { rate: 0.01, dx: -3 });
      tag("TWENTY YEARS OF FINALS", 80, 110, -0.02, pop(0.3, v), 54);
      tag("LUND PLAYS WHITE, EVERY TIME", 760, 860 - 120, 0.02, pop(4, v), 48);
      return;
    }
    cam(ts, () => wall(ts), { from: 1.5, rate: 0.02, cx: FINALS[0][0], cy: 460 });
    tag("1918: LUND BEAT ARTHUR PELL", 760, 110, 0.02, pop(1.2, v), 52);
  } },
  { shots: ["w2"], draw(ts, i, u, line, v) {
    cam(ts, () => { hallLit(ts, 0.3); piece("pg-pell", TABLE[0] + 260, 1060, 230, ts, { enter: line === 0 ? 700 : 0, talk: line === 1 }); }, { rate: 0.015, cx: TABLE[0], cy: TABLE[1] });
    if (line === 0) { tag("MR PELL, THE SECRETARY", 80, 110, -0.02, pop(0.3, v), 52); tag("SETS THE PIECES ALONE", 80, 230, 0.02, pop(3.4, v), 48); tag("AN HOUR EARLY", 1250, 330, 0.03, pop(5, v), 48); }
    if (line === 1) nameTag(line, v, 80, 110);
  } },
  { shots: ["w3"], draw(ts, i, u, line, v) {
    if (line === 0) {
      cam(ts, () => { hallLit(ts); players(ts, { enter: 1 }); }, { rate: 0.012, cx: TABLE[0], cy: TABLE[1] });
      miniBoard(960, 420, 360, sm(4.5, 6.5, v), sm(3.5, 4, v));
      tag("TONIGHT", 80, 110, -0.02, pop(0.3, v), 56);
      if (v > 6.5) tag("WHITE FOR FELIX", 1300, 230, 0.03, pop(6.6, v), 52);
      return;
    }
    cam(ts, () => { hallLit(ts); players(ts, { talk: 0 }); }, { rate: 0.012, cx: TABLE[0], cy: TABLE[1] });
    nameTag(line, v, 80, 110);
    tag("A GIFT", 1350, 230, 0.03, pop(1, v), 60);
  } },
  { shots: ["k1"], draw(ts, i, u, line, v) {
    cam(ts, () => { bar(ts); piece("pg-boi", 560, 1100, 260, ts, { right: 1, enter: line === 0 ? -700 : 0 }); P("pc-binh", 1350, 1000, 480, { shadow: 1 }); }, { rate: 0.015 });
    if (line === 0) tag("THE SAME JUG FOR BOTH", 80, 110, -0.02, pop(0.6, v), 54);
    if (line === 1) { ring(1350, 780, 260, sm(0.6, 1.4, v)); stamp("BOTH CLEAN", 1000, 260, pop(2.6, v), RED, 60); }
  } },
  { shots: ["k2"], draw(ts, i, u, line, v) {
    cam(ts, () => {
      corridor(ts);
      piece("pg-moss", 760, 1100, 280, ts, { right: 1, enter: line === 0 ? -700 : 0, talk: line === 1 });
      if (line === 0) piece("pg-felix", 1350 + 300 * sm(4, 7, v), 1100, 250, v, { right: 1, alpha: 1 - sm(6, 7, v) });
    }, { rate: 0.015 });
    tag("IRENE MOSS, THE COACH", 80, 100, -0.02, pop(0.2, ts), 46);
    if (line === 0) tag("FELIX WAS LEAVING HER", 80, 220, 0.02, pop(3.4, v), 48);
  } },
  { shots: ["k3"], draw(ts, i, u, line, v) {
    if (line === 0) {
      cam(ts, () => { hallLit(ts, 0.2); writer(1000, 1040, 640, v); P("pc-bien-ban", 340, 1040, 380, { shadow: 1, rot: -0.08 }); }, { from: 1.0, rate: 0.015, cy: 520 });
      tag("HIS HABIT", 80, 110, -0.02, pop(0.3, v), 56);
      tag("LICKS HIS THUMB BEFORE EVERY MOVE", 560, 230, 0.02, pop(3.4, v), 46);
      return;
    }
    cam(ts, () => { board(ts); castle(sm(0.8, 3.4, v)); }, { from: 1.05, rate: 0.015, cx: (E1[0] + H1[0]) / 2, cy: E1[1] });
    tag("MOVE 20: HE CASTLES", 80, 110, -0.02, pop(0.4, v), 54);
    if (v > 3) tag("HIS KING, TOUCHED FOR THE FIRST TIME", 560, 230, 0.02, pop(3.2, v), 44);
    dark(0.85 * sm(6.2, 7.2, v));
  } },
  { shots: ["k4"], draw(ts, i, u, line, v) {
    if (line === 0) {
      cam(ts, () => { hallLit(ts, 0.15); piece("pg-pell", TABLE[0] + 200, 1060, 240, ts); }, { rate: 0.02, cx: TABLE[0], cy: TABLE[1] });
      tag("PELL TIDIES THE BOARD", 80, 110, -0.02, pop(0.4, v), 52);
      if (v > 3.5) tag("ONE PIECE, POLISHED", 1200, 230, 0.03, pop(3.6, v), 48);
      return;
    }
    paper("#1d2333"); spot(960, 980, 1);
    P("pc-khan", 700, 860, 380, { shadow: 1, rot: -0.1 });
    P("pc-vua-trang", 1150, 860, 220, { shadow: 1, rot: 0.04 * Math.sin(v * 6) });
    sparkles(1150, 640, 160, v);
    tag("ONLY THE WHITE KING", 80, 110, -0.02, pop(0.4, v), 58);
  } },
  { shots: ["p1", "p2"], draw(ts, i, u, line, v) {
    paper("#1d2333");
    const n = i === 0 && line === 1 ? Math.min(4, Math.floor(v / 0.9) + 1) : 4;
    lineup(ts, { lit: [0, 1, 2, 3].slice(0, n), labels: 1 });
    if (i === 0) tag("WHO POISONED FELIX?", 560, 100, -0.02, pop(0.2, ts), 58);
    if (i === 0 && line === 1) tag("AND WHO WAS IT FOR?", 640, 210, 0.02, pop(2.4, v), 52);
    if (i === 1) { tag("PAUSE NOW", 760, 120, -0.02, 1, 64); const left = Math.max(1, 4 - Math.floor(u)); tag(String(left), 920, 330, 0.03, pop(Math.floor(u), u, 0.3), 110); }
  } },
  { shots: ["r1"], draw(ts, i, u, line, v) {
    if (line === 0) {
      cam(ts, () => { board(ts); castle(0, { glowKing: sm(3, 4.5, v), t: ts }); }, { from: 1.1, rate: 0.02, cx: E1[0], cy: E1[1] - 60 });
      P("pc-binh", 1500, 420, 200, { shadow: 1, alpha: 0.9 });
      cross(1500, 320, 110, sm(0.8, 1.6, v));
      tag("NOT IN THE GLASS", 80, 110, -0.02, pop(0.4, v), 54);
      if (v > 3) tag("ON A CHESS PIECE", 80, 230, 0.02, pop(3.2, v), 52);
      return;
    }
    if (v < 3.5) cam(ts, () => { board(ts); castle(sm(0.4, 2.6, v), { glowKing: 1, t: ts }); }, { from: 1.05, rate: 0.015, cx: (E1[0] + H1[0]) / 2, cy: E1[1] });
    else cam(ts, () => { hallLit(ts, 0.2); writer(1000, 1040, 640, v); }, { from: 1.0, rate: 0.015, cy: 520 });
    tag("THE WHITE KING", 80, 110, -0.02, pop(0.3, v), 54);
    if (v > 3.5) tag("THEN THE THUMB", 1250, 230, 0.03, pop(3.7, v), 52);
  } },
  { shots: ["r2"], draw(ts, i, u, line, v) {
    if (line === 0) {
      paper("#1d2333");
      lineup(v, { lit: v < 4 ? [0, 1, 2, 3] : [2] });
      if (v >= 4) tag("ONLY PELL TOUCHED THE PIECES", 520, 120, 0.02, pop(4.2, v), 52);
      return;
    }
    paper("#1d2333"); spot(960, 980, 1);
    piece("pg-pell", 700, 1060, 240, v);
    P("pc-vua-trang", 1200, 860, 200, { shadow: 1 });
    P("pc-khan", 1200 + 60 * Math.sin(v * 5), 790, 200 * sm(0.5, 1.2, v) || 1, { shadow: 1, rot: 0.3 * Math.sin(v * 5) });
    tag("WIPED CLEAN", 1100, 230, 0.03, pop(2.4, v), 58);
  } },
  { shots: ["r3"], draw(ts, i, u, line, v) {
    if (line === 0) {
      cam(ts, () => wall(ts), { rate: 0.012 });
      FINALS.forEach(([x], j) => ring(x, 400 + 290 * 0.375 + 71, 140, sm(3 + 0.4 * j, 3.6 + 0.4 * j, v)));
      tag("NOTHING AGAINST FELIX", 80, 110, -0.02, pop(0.6, v), 52);
      return;
    }
    cam(ts, () => { hallLit(ts, 0.25); players(ts); }, { rate: 0.012, cx: TABLE[0], cy: TABLE[1] });
    miniBoard(960, 420, 360, sm(4.5, 6.5, v), sm(3.6, 4.1, v));
    tag("THE POISON WAS FOR LUND", 80, 110, -0.02, pop(1.2, v), 54);
  } },
  { shots: ["r4"], draw(ts, i, u, line, v) {
    if (line === 0) {
      cam(ts, () => { hallLit(ts); players(ts); }, { rate: 0.012, cx: TABLE[0], cy: TABLE[1] });
      tag("THE GIFT SAVED LUND", 80, 110, -0.02, pop(0.6, v), 54);
      return;
    }
    if (line === 1) {
      paper("#1d2333"); spot(960, 980, 1);
      piece("pg-felix", 960, 1060, 280, v, { enter: 600 });
      tag("PELL HAS CONFESSED", 80, 110, -0.02, pop(0.3, v), 54);
      tag("FELIX WILL PLAY AGAIN", 1100, 230, 0.03, pop(1.8, v), 50);
      return;
    }
    cam(ts, () => { hallLit(ts, 0.2); piece("pg-vance", 1250, 1100, 300, ts, { talk: 1 }); piece("pg-pell", 560, 1080, 230, ts, { right: 1, alpha: 0.6 }); }, { rate: 0.015 });
    stamp("CHECKMATE", 860, 300, pop(2, v), RED, 70);
  } },
  { shots: ["kết"], draw(ts) {
    street(ts);
    dark(0.15);
    stamp("CASE CLOSED", 560, 700, pop(0.2, ts), RED, 64);
  } },
];

start({ plates: PLATES, cuts: CUTS, scenes: SCENES, card: ["Did you solve it?", "CHECKMATE FOR THE WRONG MAN", ""] });
