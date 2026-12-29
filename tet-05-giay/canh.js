// The scenes of "Tết này ba có về không?", episode 5. The engine is giay/may.js; the layers are listed in anh.js and the
// helpers are episode 1's. It is one road before dawn, and `sky` lets the light come up a little from scene to scene.
const PLATES = ["pl-xom"];
const CUTS = ["pg-noi", "pg-thao", "pc-den", "pc-non", "pg-na-chay", "pg-na-reo", "pg-na-nhin", "pg-noi-cho", "pg-noi-hoi", "pg-noi-mo", "pg-tu", "pg-tu-mat", "pg-tu-giau", "pg-om"];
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

// one road before dawn: everything on it is drawn, then `dusk` lays the same blue over all of it; `sky` 0 is four in the
// morning, 1 the first grey light
const road = (ts) => enlarged("pl-xom", ts, 1.08);
const mix = (a, b, k) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * k)).join(",")})`;
const dusk = (sky) => tint(mix([84, 94, 146], [176, 176, 200], sky));
// the storm lamp Thảo has set on the ground
const LAMP = [250, 1690];
function lamp(ts) {
  P("pc-den", ...LAMP, 100);
}
const glow = (ts, x = LAMP[0], y = LAMP[1] - 110, r = 640) => { light(x, y, r * flicker(ts), "255,176,84", 0.5); light(x, y, r * 0.2, "255,226,160", 0.7); };
const nearLamp = (ts, sky) => () => { dusk(sky + 0.75); light(60, 1500, 1100 * flicker(ts), "255,166,70", 0.24); };
const dark = (k, fn) => { out.save(); out.filter = `brightness(${k})`; fn(); out.restore(); };

// Nội and chú Tư face to face, the girls behind her
function gate(ts, sky, { child = 1 } = {}) {
  road(ts);
  if (child) face("pg-thao", 110, 1610, 700, 1);
  face("pg-noi", 330, 1690 + 2 * Math.sin(ts * 1.5), 860, 1);
  face("pg-tu", 800, 1690 + 2 * Math.sin(ts * 1.3 + 1), 960, -1);
  lamp(ts); dusk(sky); glow(ts);
}

// the ticket, for the bus of the 24th (30 January, a Sunday)
function ticket(x, y, rot) {
  const w = 600, h = 330;
  out.save(); out.translate(x, y); out.rotate(rot);
  out.shadowColor = "rgba(40,20,10,.5)"; out.shadowBlur = 18; out.shadowOffsetY = 9;
  out.fillStyle = "#f0dfae"; out.fillRect(-w / 2, -h / 2, w, h); out.shadowColor = "transparent";
  out.strokeStyle = "#4a3a30"; out.lineWidth = 4; out.strokeRect(-w / 2, -h / 2, w, h);
  out.lineWidth = 3; out.strokeStyle = "#8c3a34"; out.strokeRect(-w / 2 + 14, -h / 2 + 14, w - 28, h - 28);
  out.textAlign = "center"; out.textBaseline = "alphabetic";
  const write = (t, y, size, color, weight = 700) => { out.font = `${weight} ${size}px Georgia, serif`; out.fillStyle = color; out.fillText(t, 0, y); };
  write("VÉ XE KHÁCH", -92, 34, "#8c3a34"); write("BẾN TRE – SÀI GÒN", -18, 46, "#2a1c14", 900);
  write("Chủ Nhật, 30 – 1 – 2000", 48, 32, "#2b3a5e"); write("5 giờ sáng · Ghế 17", 104, 32, "#2b3a5e");
  out.restore();
}

const FRONT = { w: 1220, y: 1990 };
// larger than the others: the layer stops at his chest, and his mouth must stay above the captions
const MAN = { w: 1480, x: 560, y: 1925 };
const behind = (ts) => () => road(ts);
const SCENES = [
  // frame 0: Na shouting; then what she sees, a man in a hat far down the road
  { shots: ["mo"], draw(ts) {
    const cut = lineDur("mo", 0) * 0.5;
    if (ts < cut) closeUp("pg-na-reo", ts, behind(ts), { w: 1040, y: 1980 - Math.abs(22 * Math.sin(ts * 9)), blur: 6, zoom: 1.02 + 0.04 * ts, shade: nearLamp(ts, 0) });
    else { const t = ts - cut; view(560, 1230, 1.55 + 0.05 * t, () => { road(ts); dark(0.22, () => face("pg-tu", 560, 1430 + 10 * t - Math.abs(5 * Math.sin(t * 6)), 330, -1)); dusk(0); light(560, 1180, 420, "190,200,240", 0.22); }); }
  } },
  { shots: ["ngo"], draw(ts) {
    view(540, 1160, 1.18 - 0.07 * sm(0, 4, ts), () => {
      road(ts); dark(0.25, () => face("pg-tu", 690, 1400, 270, -1));
      face("pg-thao", 130, 1640, 760, 1); face("pg-noi-cho", 400 + 14 * ts, 1700 - Math.abs(6 * Math.sin(ts * 4)), 880, 1);
      lamp(ts); dusk(0.05); glow(ts);
    });
  } },
  { shots: ["om"], draw(ts, i, u, line, v) {
    const run = lineDur("om", 0) * 0.45;
    if (line === 0 && v < run) { const t = v / run; view(540, 1160, 1.15, () => {
      road(ts); dark(0.3, () => face("pg-tu", 800, 1560, 640, -1));
      face("pg-na-chay", 60 + 460 * t, 1690 - 60 * t - Math.abs(30 * Math.sin(t * 13)), 470, 1); dusk(0.1); light(150, 1500, 700, "255,176,84", 0.35);
    }); }
    else {
      const seen = line === 0 ? 0 : sm(0, 0.8, v), t = line === 0 ? v - run : v;
      view(540, 1300 - 330 * seen, 1.12 + 0.03 * t * (1 - seen) + 0.75 * seen, () => { road(ts); dark(0.45 + 0.55 * seen, () => P("pg-om", 540, 1720, wide("pg-om", 1130), { flip: 1 })); dusk(0.1 + 0.3 * seen); light(300, 1200, 900 * flicker(ts), "255,186,100", 0.12 + 0.28 * seen); });
    }
  } },
  { shots: ["tu"], draw(ts) {
    view(540, 1190, 1.1 + 0.03 * ts, () => gate(ts, 0.3));
  } },
  { shots: ["hoi"], draw(ts) {
    closeUp("pg-noi-hoi", ts, behind(ts), { ...FRONT, zoom: 1.02 + 0.03 * ts, shade: nearLamp(ts, 0.1) });
  } },
  { shots: ["nghi"], draw(ts) {
    closeUp("pg-tu-mat", ts, behind(ts), { ...MAN, zoom: 1.01 + 0.02 * ts, shade: nearLamp(ts, 0.1) });
  } },
  { shots: ["dau"], draw(ts, i, u, line, v) {
    if (line === 0) view(560, 1150, 1.22 + 0.03 * v, () => gate(ts, 0.45, { child: 0 }));
    else closeUp("pg-tu-mat", ts, behind(ts), { ...MAN, zoom: 1.1 + 0.04 * v, shade: nearLamp(ts, 0.2) });
  } },
  // the ticket that leads nowhere, then her
  { shots: ["ve"], draw(ts) {
    const cut = lineDur("ve", 0) * 0.4;
    if (ts < cut) view(540, 960, 1.35 + 0.05 * ts, () => { soft(9, () => road(ts)); ticket(540, 860, -0.06 + 0.012 * Math.sin(ts * 2)); nearLamp(ts, 0.1)(); });
    else closeUp("pg-noi-mo", ts, behind(ts), { dir: -1, zoom: 1.16 - 0.02 * (ts - cut), shade: nearLamp(ts, 0.2) });
  } },
  // Na looks up; then the hat, with its patch
  { shots: ["non"], draw(ts) {
    const cut = lineDur("non", 0) * 0.5;
    if (ts < cut) closeUp("pg-na-nhin", ts, behind(ts), { zoom: 1.03 + 0.04 * ts, shade: nearLamp(ts, 0.2) });
    else view(800, 790, 2.3 + 0.12 * (ts - cut), () => gate(ts, 0.8, { child: 0 }));
  } },
  // he has pulled it off and holds it behind him, and it still shows
  { shots: ["kết"], draw(ts) {
    const back = sm(0.1, 0.7, ts), slip = 4 * Math.sin(ts * 2.2);
    view(540, 1130, 1.1 - 0.05 * sm(0, 5, ts), () => {
      soft(5, () => road(ts));
      P("pc-non", 800 + slip - 90 * (1 - back), 1560 - 420 * (1 - back), 420, { rot: 0.35 + 0.4 * back });
      P("pg-tu-giau", 480 + (ts < 0.8 ? 6 * Math.sin(ts * 40) : 0), 1960, wide("pg-tu-giau", 1130));
      nearLamp(ts, 0.25)();
    });
  } },
];

start({ plates: PLATES, cuts: CUTS, scenes: SCENES, card: ["Tết này ba có về không?", "CÁI NÓN", "Tập 5"] });
