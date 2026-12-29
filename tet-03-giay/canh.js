// The scenes of "Tết này ba có về không?", episode 3. The engine is giay/may.js; the layers are listed in anh.js and the
// helpers are episode 1's. The calendar, the lamplight and the letters are drawn by code: the episode rests on what is
// written and stamped on their faces, which episode 1 shows only at night and too small to read.
const PLATES = ["pl-nha"];
const CUTS = ["pg-na", "pg-thao", "pc-mam", "pc-den", "pg-na-an", "pg-thao-an", "pg-noi-an", "pg-na-hoi", "pg-na-vui", "pg-thao-so", "pg-thao-thuong", "pg-thao-doc", "pg-noi-viet", "pg-thao-giau", "pg-hai-chi-em"];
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

// a tear-off calendar. 28 January 2000 was a Friday and the 22nd of the twelfth lunar month; the meal of episode 1 was two days before
function calendar(x, y, w, [day, week, lunar] = ["28", "Thứ Sáu", "22"]) {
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
  text(day, 0.52, 0.46, "#2a1c14", 900);
  text(week, 0.63, 0.1, "#5a4636");
  out.fillStyle = "#c9b994"; out.fillRect(-w * 0.4, h * 0.67, w * 0.8, 2);
  text(lunar, 0.85, 0.24, "#a8323a", 900);
  text("tháng Chạp", 0.95, 0.1, "#a8323a");
  out.restore();
}

// where Nội wrote to him, a different building site each time
const SITES = [["trường học", "Mỹ Tho"], ["cây cầu", "Vĩnh Long"], ["chợ mới", "Cần Thơ"], ["nhà máy", "Biên Hoà"], ["khách sạn", "Vũng Tàu"], ["bệnh viện", "Long An"], ["kho gạo", "Sài Gòn"]];
// the red stamp of the post office, in the same place as the unreadable one of episode 1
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

// drawn enlarged: the plate came back on a sheet of paper with a pale border
const enlarged = (name, ts, k) => { out.save(); out.translate(540, 960); out.scale(k, k); out.translate(-540, -960); plate(name, ts, 12); out.restore(); };
const house = (ts) => { enlarged("pl-nha", 0, 1.06); calendar(585, 700, 150); };
const MORNING = "rgb(255,232,200)";
const room = (ts) => { house(ts); tint(MORNING); };
const EVENING = "rgb(120,92,84)", NIGHT = "rgb(112,128,178)";

// the meal by the oil lamp: Thảo on the left, Nội on the right, Na behind the tray; `na` is how far down Na's eyes go
const LAMP = [540, 1290];
function meal(ts, { still = 0 } = {}) {
  enlarged("pl-nha", 0, 1.06); calendar(585, 700, 150, ["26", "Thứ Tư", "20"]);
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

// the sedge mat seen from above, with the seven letters: `back` shows the glued flaps, `landed(n)` is how far each has come
const SPOTS = [[300, 560, -0.22], [760, 520, 0.16], [540, 800, -0.05], [250, 1030, 0.14], [820, 1010, -0.17], [420, 1230, -0.1], [735, 1255, 0.09]];
function weave() {
  out.fillStyle = "#a88a62"; out.fillRect(-OW, -OH, OW * 3, OH * 3);
  out.save(); out.strokeStyle = "rgba(70,44,20,.28)"; out.lineWidth = 3;
  for (let k = 0; k < 60; k++) { out.beginPath(); out.moveTo(-60, k * 36); out.lineTo(1140, k * 36 + 14); out.stroke(); }
  out.strokeStyle = "rgba(150,50,50,.32)"; out.lineWidth = 16; for (const x of [70, 118, 960, 1008]) { out.beginPath(); out.moveTo(x, -20); out.lineTo(x + 8, 1940); out.stroke(); }
  out.restore();
}
function mat(spots, { back = 0, landed = () => 1 } = {}) {
  weave();
  spots.forEach(([x, y, rot], n) => { const k = landed(n); if (k > 0) letter(x, y - 260 * (1 - k), back ? 390 : 500, rot + 0.3 * (1 - k), { back, n, alpha: Math.min(1, k * 2) }); });
  light(300, 500, 900, "255,226,170", 0.22);
}
// face up they lie in a looser pile, so that every stamp shows
const FACES = [[290, 420, -0.1], [800, 520, 0.08], [280, 760, 0.07], [800, 860, -0.08], [290, 1090, -0.07], [800, 1190, 0.1], [520, 1450, -0.04]];

// one letter close, a second one lying over its stamp until `off` goes from 0 to 1
const ONE = { x: 540, y: 800, w: 980 };
function single(off) {
  weave();
  letter(ONE.x, ONE.y, ONE.w, 0, { n: 0 });
  if (off < 1) letter(240 - 900 * off, 985 + 260 * off, 640, -0.12 - 0.5 * off, { back: 1, n: 1 });
  light(300, 500, 900, "255,226,170", 0.18);
}

const STAMP = [0.015, 0.345];
const GIRL = { w: 1220, y: 1990 };
// Nội writing at night by the lamp
function writing(ts) {
  enlarged("pl-nha", 0, 1.06); tint("rgb(92,80,92)");
  P("pg-noi-viet", 540, 1660 + 2 * Math.sin(ts * 1.6), wide("pg-noi-viet", 860));
  P("pc-den", 215, 1660, 120);
  light(215, 1530, 820 * flicker(ts), "255,176,84", 0.5); light(215, 1545, 170 * flicker(ts), "255,226,160", 0.75);
}

const SCENES = [
  // frame 0: Na holds a letter up; Thảo stands behind her
  { shots: ["mo"], draw(ts) {
    closeUp("pg-na-hoi", ts, () => { room(ts); face("pg-thao", 850, 1560, 960, -1); }, { w: 1040, y: 2190 + 50 * (1 - pop(-0.1, ts, 0.4)), blur: 5, zoom: 1.02 + 0.03 * ts });
  } },
  // that night, only the glued flaps; then by daylight
  { shots: ["sang"], draw(ts) {
    const cut = lineDur("sang", 0) * 0.6;
    if (ts < cut) view(540, 860, 1.04 + 0.05 * ts, () => { mat(SPOTS, { back: 1 }); tint(NIGHT); });
    else closeUp("pg-thao-doc", ts, () => room(ts), { dir: -1, zoom: 1.02 + 0.04 * (ts - cut), shade: () => light(80, 500, 800, "255,236,190", 0.3) });
  } },
  { shots: ["ten"], draw(ts, i, u, line, v) {
    if (line === 0) view(785, 1000, 2 + 0.06 * v, () => single(0));
    else view(300, 650, 2.15 + 0.06 * v, () => single(0));
  } },
  // the upper letter slides away and the stamp shows; then what it does to her
  { shots: ["dau"], draw(ts) {
    const cut = lineDur("dau", 0) + 0.35, go = sm(0.15, 0.9, ts);
    if (ts < cut) view(540 - 200 * go, 900 + 60 * go, 1 + 0.75 * go + 0.05 * ts, () => single(sm(0, 0.45, ts)));
    else closeUp("pg-thao-so", ts, () => room(ts), { dir: -1, zoom: 1.04 + 0.05 * (ts - cut) });
  } },
  { shots: ["bay"], draw(ts, i, u, line, v) {
    if (line === 0) view(540, 930, 1.02 + 0.02 * v, () => mat(FACES, { landed: (n) => pop(-0.2 + n * 0.26, v, 0.32) }));
    else view(330, 560 + 230 * v, 1.7, () => mat(FACES));
  } },
  // the meal of episode 1 again, as a memory
  { shots: ["that"], draw(ts) {
    const cut = lineDur("that", 0) * 0.42, old = () => { meal(ts, { still: 1 }); tint("rgb(236,206,164)"); };
    if (ts < cut) view(540, 1200, 1.1 + 0.03 * ts, old); else view(850, 1250, 1.8 + 0.04 * (ts - cut), old);
  } },
  { shots: ["tim"], draw(ts) {
    view(540, 1290 - 60 * sm(0, 3, ts), 1.5 - 0.1 * sm(0, 4, ts), () => writing(ts));
  } },
  { shots: ["hoi"], draw(ts) {
    closeUp("pg-na-vui", ts, () => room(ts), { zoom: 1.03 + 0.04 * ts });
  } },
  // she smiles at her sister; behind her back is the letter
  { shots: ["doi"], draw(ts) {
    const cut = lineDur("doi", 0) + 0.25;
    if (ts < cut) closeUp("pg-thao-thuong", ts, () => room(ts), { ...GIRL, zoom: 1.02 + 0.03 * ts });
    else { const k = sm(cut + 0.35, cut + 1.35, ts); view(560 + 100 * k, 1100 + 290 * k, 1.05 + 0.85 * k, () => {
      enlarged("pl-nha", 0, 1.06); tint(MORNING); face("pg-na", 250, 1690, 620, 1);
      const h = 1300, w = wide("pg-thao-giau", h);
      P("pg-thao-giau", 660, 1960, w);
      // the stamp on the sheet below her hands, in fractions of the cropped figure
      const sw = w * 0.92, sh = sw * 0.62;
      out.save(); out.translate(660 + w * STAMP[0] + sw * 0.25, 1960 - h * STAMP[1] - sh * 0.16); returned(sw, sh, 0); out.restore();
    }); }
  } },
  { shots: ["kết"], draw(ts) {
    view(540, 1200, 1.12 - 0.08 * sm(0, 5, ts), () => { enlarged("pl-nha", 0, 1.06); tint(MORNING); P("pg-hai-chi-em", 540, 1700 + 2 * Math.sin(ts * 1.7), wide("pg-hai-chi-em", 860)); });
  } },
];

start({ plates: PLATES, cuts: CUTS, scenes: SCENES, card: ["Tết này ba có về không?", "NGƯỜI GỬI", "Tập 3"] });
