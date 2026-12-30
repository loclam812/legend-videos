// The scenes of "Tết này ba có về không?", episode 6. The engine is giay/may.js; the layers are listed in anh.js and the
// helpers are episode 1's. The late light through the door, the dust and the lamp are drawn by code. The fall is never
// shown: only the empty scaffold and the hat on the ground.
const PLATES = ["pl-nha", "pl-xom", "pl-gian-giao"];
const CUTS = ["pg-na", "pg-noi", "pc-non", "pc-non-lanh", "pc-non-rach", "pg-noi-non", "pg-noi-hoi", "pg-noi-lang", "pg-na-buon", "pg-thao-cui", "pg-tu-cua", "pg-tu-cui"];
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

// drawn enlarged: the plate came back on a sheet of paper with a pale border
const enlarged = (name, ts, k) => { out.save(); out.translate(540, 960); out.scale(k, k); out.translate(-540, -960); plate(name, ts, 12); out.restore(); };
const house = (ts) => { enlarged("pl-nha", 0, 1.06); calendar(585, 700, 150); };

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


const MORNING = "rgb(255,232,200)", LATE = "rgb(236,190,150)";
const room = () => enlarged("pl-nha", 0, 1.06);
// the sun low in the doorway on the right
const door = (ts, a = 0.34) => light(1080, 900, 1100, "255,170,90", a + 0.02 * Math.sin(ts * 1.3));
const inside = () => { room(); tint(LATE); };
const lateSun = (ts) => () => { tint("rgb(250,222,200)"); door(ts, 0.26); };
const shadow = (x, y, w, a = 0.3) => { out.save(); out.fillStyle = `rgba(40,20,10,${a})`; out.beginPath(); out.ellipse(x, y, w, w * 0.13, 0, 0, 7); out.fill(); out.restore(); };
const fade = (a, fn) => { out.save(); out.globalAlpha = a; fn(); out.restore(); };

// where Nội wrote to him, a different building site each time
const SITES = [["trường học", "Mỹ Tho"], ["cây cầu", "Vĩnh Long"], ["chợ mới", "Cần Thơ"], ["nhà máy", "Biên Hoà"], ["khách sạn", "Vũng Tàu"], ["bệnh viện", "Long An"], ["kho gạo", "Sài Gòn"]];
// the red stamp of the post office
function returned(w, h, n) {
  out.save(); out.translate(-w * 0.25, h * 0.16); out.rotate(-0.16 + 0.05 * (n % 3)); out.globalCompositeOperation = "multiply";
  out.strokeStyle = out.fillStyle = "#c2232c"; out.lineWidth = w * 0.009; out.strokeRect(-w * 0.2, -h * 0.15, w * 0.4, h * 0.3);
  out.textAlign = "center"; out.textBaseline = "middle"; out.font = `900 ${w * 0.044}px Georgia, serif`;
  out.fillText("KHÔNG CÓ", 0, -h * 0.06); out.fillText("NGƯỜI NHẬN", 0, h * 0.055);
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
    out.textAlign = "left"; out.textBaseline = "alphabetic";
    const write = (t, x, y, size, color, style) => { out.font = `${style} ${w * size}px Georgia, serif`; out.fillStyle = color; out.fillText(t, w * x, h * y); };
    write("NGƯỜI GỬI", -0.455, -0.31, 0.027, "#8a6a50", "700"); write("Trần Thị Sáu", -0.455, -0.215, 0.047, "#2b3a5e", "italic 700"); write("Ấp 4, Bến Tre", -0.455, -0.13, 0.034, "#2b3a5e", "italic 400");
    write("NGƯỜI NHẬN", 0.02, 0.06, 0.027, "#8a6a50", "700"); write("Nguyễn Văn Hải", 0.02, 0.165, 0.052, "#2b3a5e", "italic 700");
    write(`Công trình ${SITES[n][0]}`, 0.02, 0.27, 0.038, "#2b3a5e", "italic 400"); write(SITES[n][1], 0.02, 0.36, 0.038, "#2b3a5e", "italic 400");
    out.fillStyle = "#b8655a"; out.fillRect(w * 0.29, -h * 0.4, w * 0.14, h * 0.3); out.strokeRect(w * 0.29, -h * 0.4, w * 0.14, h * 0.3);
    out.globalAlpha = 0.5 * alpha; for (const r of [0.075, 0.055]) { out.beginPath(); out.arc(w * 0.27, -h * 0.17, w * r, 0, 7); out.stroke(); }
    out.globalAlpha = alpha; returned(w, h, n);
  }
  out.restore();
  out.lineWidth = w * 0.008; out.strokeRect(-w / 2, -h / 2, w, h);
  out.restore();
}

// the sedge mat from above, with the seven letters of episode 3
function weave() {
  out.fillStyle = "#a88a62"; out.fillRect(-OW, -OH, OW * 3, OH * 3);
  out.save(); out.strokeStyle = "rgba(70,44,20,.28)"; out.lineWidth = 3;
  for (let k = 0; k < 60; k++) { out.beginPath(); out.moveTo(-60, k * 36); out.lineTo(1140, k * 36 + 14); out.stroke(); }
  out.strokeStyle = "rgba(150,50,50,.32)"; out.lineWidth = 16; for (const x of [70, 118, 960, 1008]) { out.beginPath(); out.moveTo(x, -20); out.lineTo(x + 8, 1940); out.stroke(); }
  out.restore();
}
const FACES = [[290, 420, -0.1], [800, 520, 0.08], [280, 760, 0.07], [800, 860, -0.08], [290, 1090, -0.07], [800, 1190, 0.1], [520, 1450, -0.04]];

// the hat close: sewn (`pc-non`), or still whole (`pc-non-lanh`) as it was when Ba left
function hat(ts, name = "pc-non") {
  soft(10, inside);
  out.save(); out.translate(480, 1330); out.rotate(0.02 * Math.sin(ts * 1.4)); out.translate(-480, -1330);
  P(name, 480, 1330, 1500);
  out.restore();
}

// the four of them: chú Tư by the door, nobody looking at Na
function silent(ts) {
  room();
  face("pg-tu-cua", 890, 1790 + 2 * Math.sin(ts * 1.2), 880, -1);
  face("pg-noi", 650, 1780 + 2 * Math.sin(ts * 1.5), 790, 1);
  face("pg-thao-cui", 170, 1800 + 2 * Math.sin(ts * 1.4 + 1), 700, -1);
  face("pg-na", 410, 1770, 530, 1);
  tint(LATE); door(ts, 0.3);
}

const FRONT = { w: 1220, y: 1990 };
const MAN = { w: 1400, y: 1960 };
const SCENES = [
  // frame 0: Nội with the hat; then the patch
  { shots: ["mo"], draw(ts) {
    const cut = lineDur("mo", 0) * 0.45;
    if (ts < cut) closeUp("pg-noi-non", ts, () => { room(); tint(MORNING); }, { dir: -1, zoom: 1.03 + 0.05 * ts });
    else view(700, 930, 1.15 + 0.35 * sm(0, 1.8, ts - cut), () => hat(ts));
  } },
  // the day before: he goes, bareheaded, and the hat stays on the road
  { shots: ["hom"], draw(ts) {
    view(540, 1180, 1.2 - 0.03 * ts, () => {
      enlarged("pl-xom", ts, 1.08);
      const far = sm(0.2, 5, ts);
      face("pg-tu-cua", 540 + 80 * far, 1560 - 210 * far - Math.abs(8 * Math.sin(ts * 7)), 760 - 470 * far, 1);
      shadow(400, 1705, 150); P("pc-non", 400, 1712, 290, { rot: -0.06 });
      tint("rgb(226,204,176)");
    });
  } },
  // the same hat when he left
  { shots: ["lanh"], draw(ts) {
    view(560, 1000 - 20 * ts, 1.25 + 0.05 * ts, () => { hat(ts, "pc-non-lanh"); tint("rgb(240,212,168)"); });
  } },
  { shots: ["cua"], draw(ts) {
    const cut = lineDur("cua", 0) * 0.42;
    if (ts < cut) view(540, 1140, 1.12 + 0.02 * ts, () => { enlarged("pl-xom", ts, 1.08); face("pg-tu-cua", 640 - 60 * ts, 1650 - Math.abs(6 * Math.sin(ts * 5)), 780, -1); tint("rgb(255,204,164)"); });
    else view(560 + 60 * (ts - cut) / 3, 1130, 1.35 + 0.05 * (ts - cut), () => { enlarged("pl-xom", 0, 1.08); shadow(500, 1650, 170); face("pg-tu-cua", 500, 1650 + 2 * Math.sin(ts * 1.6), 900, -1); tint("rgb(246,186,146)"); light(60, 700, 900, "255,176,96", 0.3); });
  } },
  { shots: ["hoi"], draw(ts) {
    closeUp("pg-noi-hoi", ts, inside, { ...FRONT, zoom: 1.02 + 0.03 * ts, shade: lateSun(ts) });
  } },
  // his answer, then the scaffold with nobody on it and the hat below, torn and not yet sewn
  { shots: ["te"], draw(ts) {
    const cut = lineDur("te", 0) * 0.34;
    if (ts < cut) closeUp("pg-tu-cui", ts, inside, { ...MAN, zoom: 1.01 + 0.02 * ts, shade: lateSun(ts) });
    else { const t = ts - cut, k = sm(0.3, 3.4, t), near = sm(3.3, 4.8, t); view(540 + 40 * near, 620 + 760 * k + 230 * near, 1.45 + 0.85 * near, () => {
      enlarged("pl-gian-giao", 0, 1.06); shadow(540, 1705, 210); P("pc-non-rach", 540, 1712, 400, { rot: 0.09 }); tint("rgb(214,186,150)");
    }); }
  } },
  { shots: ["gay"], draw(ts) {
    closeUp("pg-tu-cui", ts, inside, { ...MAN, zoom: 1.12 + 0.04 * ts, shade: lateSun(ts) });
  } },
  // the letters of episode 3, one falling after another
  { shots: ["thu"], draw(ts) {
    view(540, 930, 1.02 + 0.03 * ts, () => {
      weave();
      FACES.forEach(([x, y, rot], n) => { const k = pop(-0.1 + n * 0.24, ts, 0.32); if (k > 0) letter(x, y - 260 * (1 - k), 500, rot + 0.3 * (1 - k), { n, alpha: Math.min(1, k * 2) }); });
      light(300, 500, 900, "255,226,170", 0.22);
    });
  } },
  { shots: ["giau"], draw(ts) {
    closeUp("pg-noi-lang", ts, inside, { ...FRONT, zoom: 1.03 + 0.03 * ts, shade: lateSun(ts) });
  } },
  { shots: ["khoe"], draw(ts) {
    closeUp("pg-na-buon", ts, () => { inside(); face("pg-noi", 880, 1560, 1060, 1); }, { w: 1150, blur: 6, zoom: 1.02 + 0.03 * ts, shade: lateSun(ts) });
  } },
  { shots: ["kết"], draw(ts) {
    view(540, 1130, 1.12 - 0.08 * sm(0, 7, ts), () => silent(ts));
  } },
];

start({ plates: PLATES, cuts: CUTS, scenes: SCENES, card: ["Tết này ba có về không?", "MIẾNG VÁ", "Tập 6"] });
