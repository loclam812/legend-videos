// The scenes of "Tết này ba có về không?", episode 4. The engine is giay/may.js; the layers are listed in anh.js and the
// helpers are episode 1's. The earrings, the bus ticket, the incense smoke and the lamplight are drawn by code: the
// episode rests on what lies in the handkerchief.
const PLATES = ["pl-bep", "pl-nha", "pl-xom"];
const CUTS = ["pg-noi", "pc-den", "pc-cung", "pc-khan", "pg-na-khan", "pg-na-quy", "pg-na-vui", "pg-noi-mo", "pg-noi-cho", "pg-noi-quyet", "pg-noi-di", "pg-thao-hoi"];
// the pieces that face right as generated, found by looking at them; the others face left
const RIGHT = new Set([]);

const wide = (name, height) => (height * L[name].w) / L[name].h;
// a piece of this height facing `dir` (1 right, -1 left)
const face = (name, x, y, height, dir, opts = {}) => P(name, x, y, wide(name, height), { ...opts, flip: RIGHT.has(name) === (dir > 0) ? 0 : 1 });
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
const road = (ts) => enlarged("pl-xom", ts, 1.08);
const kitchen = (ts) => enlarged("pl-bep", ts, 1.06);
const MORNING = "rgb(255,232,200)", COLD = "rgb(226,226,226)", EVENING = "rgb(150,116,100)", NIGHT = "rgb(132,112,114)";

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

// the sedge mat seen from above
function weave() {
  out.fillStyle = "#a88a62"; out.fillRect(-OW, -OH, OW * 3, OH * 3);
  out.save(); out.strokeStyle = "rgba(70,44,20,.28)"; out.lineWidth = 3;
  for (let k = 0; k < 60; k++) { out.beginPath(); out.moveTo(-60, k * 36); out.lineTo(1140, k * 36 + 14); out.stroke(); }
  out.strokeStyle = "rgba(150,50,50,.32)"; out.lineWidth = 16; for (const x of [70, 118, 960, 1008]) { out.beginPath(); out.moveTo(x, -20); out.lineTo(x + 8, 1940); out.stroke(); }
  out.restore();
}

// incense smoke rising from (x, y)
function smoke(ts, x, y, a = 0.3) {
  soft(7, () => {
    out.save(); out.strokeStyle = `rgba(244,240,232,${a})`; out.lineCap = "round";
    for (let s = 0; s < 3; s++) {
      out.lineWidth = 8 + s * 4; out.beginPath();
      for (let k = 0; k <= 30; k++) {
        const up = k / 30, sway = (12 + 70 * up) * Math.sin(up * 5 + s * 2.1 - ts * 1.1);
        out[k ? "lineTo" : "moveTo"](x + (s - 1) * 12 + sway * up, y - up * 520);
      }
      out.stroke();
    }
    out.restore();
  });
}

// the offering before the stove: Na kneels to it, Nội stands behind her
function offering(ts) {
  kitchen(ts); tint(COLD);
  face("pg-noi", 215, 1600 + 2 * Math.sin(ts * 1.5), 1000, 1);
  face("pg-na-quy", 505, 1700 + 3 * Math.sin(ts * 2.1), 560, 1);
  P("pc-cung", 850, 1740, 400);
  smoke(ts, 850, 1500);
  light(850, 1500, 520, "255,206,130", 0.22 * flicker(ts));
}

// one gold earring: a hook, a small flower and a drop hanging from it
function earring(x, y, r, rot) {
  const gold = (fill, width) => { out.fillStyle = fill; out.fill(); out.lineWidth = width; out.strokeStyle = "#4a3010"; out.stroke(); };
  out.save(); out.translate(x, y); out.rotate(rot); out.lineCap = "round"; out.shadowColor = "rgba(50,30,10,.5)"; out.shadowBlur = 10; out.shadowOffsetY = 6;
  for (const [w, c] of [[0.24, "#4a3010"], [0.12, "#dba53a"]]) { out.lineWidth = r * w; out.strokeStyle = c; out.beginPath(); out.moveTo(0, -r * 0.5); out.lineTo(0, -r * 1.3); out.arc(r * 0.45, -r * 1.3, r * 0.45, Math.PI, Math.PI * 2.15); out.stroke(); }
  out.beginPath(); out.moveTo(0, r * 0.6); out.bezierCurveTo(r * 0.3, r * 1.3, r * 0.62, r * 1.7, r * 0.5, r * 2.1); out.arc(0, r * 2.1, r * 0.5, 0, Math.PI); out.bezierCurveTo(-r * 0.62, r * 1.7, -r * 0.3, r * 1.3, 0, r * 0.6); gold("#e0a93c", r * 0.09);
  out.shadowColor = "transparent";
  for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3; out.beginPath(); out.arc(r * 0.42 * Math.cos(a), r * 0.42 * Math.sin(a), r * 0.32, 0, 7); gold("#e6b548", r * 0.08); }
  out.beginPath(); out.arc(0, 0, r * 0.3, 0, 7); gold("#fbe08c", r * 0.08);
  out.restore();
}
function glint(x, y, r, a) {
  out.save(); out.translate(x, y); out.globalAlpha = a; out.fillStyle = "#fffbe6"; out.beginPath();
  for (let k = 0; k < 8; k++) { const q = k * Math.PI / 4, d = k % 2 ? r * 0.16 : r; out.lineTo(d * Math.cos(q), d * Math.sin(q)); }
  out.closePath(); out.fill(); out.restore();
}

const CLOTH = [540, 860];
function cloth() {
  weave();
  const w = 940, h = (w * L["pc-khan"].h) / L["pc-khan"].w;
  P("pc-khan", CLOTH[0], CLOTH[1] + h / 2, w);
}

// the ticket, for the bus of the 24th (30 January, a Sunday); `turn` goes from 0 (its blank back) to 1
function ticket(turn) {
  const w = 600, h = 330, k = Math.cos(Math.PI * (1 - turn));
  out.save(); out.translate(...CLOTH); out.rotate(-0.07); out.scale(Math.max(0.02, Math.abs(k)), 1);
  out.shadowColor = "rgba(40,20,10,.5)"; out.shadowBlur = 18; out.shadowOffsetY = 9;
  out.fillStyle = k > 0 ? "#f0dfae" : "#d9cba4"; out.fillRect(-w / 2, -h / 2, w, h); out.shadowColor = "transparent";
  out.strokeStyle = "#4a3a30"; out.lineWidth = 4; out.strokeRect(-w / 2, -h / 2, w, h);
  if (k > 0) {
    out.lineWidth = 3; out.strokeStyle = "#8c3a34"; out.strokeRect(-w / 2 + 14, -h / 2 + 14, w - 28, h - 28);
    out.textAlign = "center"; out.textBaseline = "alphabetic";
    const write = (t, y, size, color, weight = 700) => { out.font = `${weight} ${size}px Georgia, serif`; out.fillStyle = color; out.fillText(t, 0, y); };
    write("VÉ XE KHÁCH", -92, 34, "#8c3a34"); write("BẾN TRE – SÀI GÒN", -18, 46, "#2a1c14", 900);
    write("Chủ Nhật, 30 – 1 – 2000", 48, 32, "#2b3a5e"); write("5 giờ sáng · Ghế 17", 104, 32, "#2b3a5e");
  }
  out.restore();
}

// the night before: Nội beside her bundle, the lamp in front of her
function packed(ts) {
  enlarged("pl-nha", 0, 1.06); tint(NIGHT);
  P("pg-noi-di", 590, 1680 + 2 * Math.sin(ts * 1.5), wide("pg-noi-di", 720));
  P("pc-den", 170, 1690, 120);
  light(170, 1560, 820 * flicker(ts), "255,176,84", 0.5); light(170, 1575, 170 * flicker(ts), "255,226,160", 0.75);
}
const evening = (ts) => { enlarged("pl-nha", 0, 1.06); tint(EVENING); light(900, 900, 700 * flicker(ts), "255,176,84", 0.35); };
const lamplit = (ts) => () => light(120, 900, 900 * flicker(ts), "255,186,100", 0.28);

const OLD = { w: 1220, y: 1990 };
const SCENES = [
  // frame 0: Na praying, smoke across her
  { shots: ["mo"], draw(ts) {
    closeUp("pg-na-khan", ts, () => { kitchen(ts); tint(COLD); }, { w: 1040, y: 1980, blur: 6, zoom: 1.02 + 0.02 * ts, shade: () => { smoke(ts, 130, 1500, 0.4); light(130, 1500, 700, "255,206,130", 0.25 * flicker(ts)); } });
  } },
  { shots: ["tao"], draw(ts, i, u, line, v) {
    if (line === 0) view(540, 1180, 1.08 + 0.02 * v, () => offering(ts));
    else view(300, 1000, 1.75 + 0.06 * v, () => offering(ts));
  } },
  { shots: ["khan"], draw(ts, i, u, line, v) {
    if (line === 0) closeUp("pg-noi-mo", ts, () => { enlarged("pl-nha", 0, 1.06); tint(MORNING); }, { dir: -1, zoom: 1.02 + 0.03 * v, shade: () => light(80, 500, 800, "255,236,190", 0.25) });
    else view(540, 880, 1.05 + 0.75 * sm(0.1, 1.6, v) + 0.04 * v, () => {
      cloth(); earring(465, 800, 42, 0.2); earring(615, 815, 42, -0.24);
      glint(462, 786, 46, Math.max(0, Math.sin(v * 2.6 - 1)) * 0.9); glint(620, 802, 38, Math.max(0, Math.sin(v * 2.6 - 2.2)) * 0.9);
      light(300, 500, 900, "255,226,170", 0.22);
    });
  } },
  { shots: ["cho"], draw(ts, i, u, line, v) {
    if (line === 0) view(540, 1080, 1.1, () => { road(ts); tint("rgb(255,214,180)"); face("pg-noi-cho", 760 - 110 * v, 1650 - Math.abs(8 * Math.sin(v * 5)), 680, -1); });
    else view(400, 790, 1.42 + 0.06 * v, () => closeUp("pg-noi-mo", ts, () => evening(ts), { dir: -1, shade: () => { tint("rgb(226,196,176)"); lamplit(ts)(); } }));
  } },
  { shots: ["ao"], draw(ts) {
    closeUp("pg-na-vui", ts, () => { evening(ts); face("pg-noi", 880, 1560, 1060, -1); }, { blur: 5, zoom: 1.03 + 0.03 * ts, shade: lamplit(ts) });
  } },
  { shots: ["gia"], draw(ts) {
    view(540, 640, 1.3 + 0.02 * ts, () => closeUp("pg-noi-mo", ts, () => evening(ts), { dir: -1, shade: lamplit(ts) }));
  } },
  // the ticket lies face down, then turns
  { shots: ["ve"], draw(ts, i, u, line, v) {
    const turn = line === 0 ? 0 : sm(0, 0.5, v);
    view(540, 870, line === 0 ? 1.02 + 0.04 * v : 1.16 + 0.4 * sm(0, 1, v) + 0.02 * v, () => { cloth(); ticket(turn); tint("rgb(232,206,184)"); light(200, 500, 900 * flicker(ts), "255,196,120", 0.3); });
  } },
  { shots: ["hoi"], draw(ts) {
    closeUp("pg-thao-hoi", ts, () => { evening(ts); tint("rgb(170,158,176)"); }, { ...OLD, zoom: 1.03 + 0.03 * ts, shade: lamplit(ts) });
  } },
  { shots: ["toi"], draw(ts) {
    closeUp("pg-noi-quyet", ts, () => { evening(ts); tint("rgb(170,158,176)"); }, { ...OLD, zoom: 1.1 + 0.05 * ts, shade: lamplit(ts) });
  } },
  { shots: ["kết"], draw(ts) {
    view(540, 1100, 1.28 - 0.16 * sm(0, 7, ts), () => packed(ts)); // her head stays below the title
  } },
];

start({ plates: PLATES, cuts: CUTS, scenes: SCENES, card: ["Tết này ba có về không?", "ĐÔI BÔNG TAI", "Tập 4"] });
