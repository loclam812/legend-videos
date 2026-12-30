// The scenes of "Tết này ba có về không?", episode 7. The engine is giay/may.js; the layers are listed in anh.js and the
// helpers are episode 1's. The morning light, the dust and the sign on the bus are drawn by code. Ba is seen only from behind.
const PLATES = ["pl-nha", "pl-xom", "pl-ben-xe"];
const CUTS = ["pg-na-ao", "pg-na-chat", "pg-na-mac", "pg-thao-ao", "pg-noi", "pg-noi-ao", "pg-noi-hoi", "pg-tu-boc", "pg-tu-cua", "pg-tu-cui", "pg-ba-nang", "pc-boc", "pc-xe"];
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

const morning = (ts) => () => { tint("rgb(255,238,214)"); door(ts, 0.22); };
const day = () => { room(); tint(MORNING); };

const yard = (ts) => enlarged("pl-ben-xe", ts, 1.08);
// the bus for home, its sign lettered by code; (x, y) is the middle of its wheels' line
function bus(x, y, w, ts) {
  const h = (w * L["pc-xe"].h) / L["pc-xe"].w;
  shadow(x, y - 6, w * 0.47, 0.28);
  out.save(); out.translate(x, y - Math.abs(3 * Math.sin(ts * 11)));
  P("pc-xe", 0, 0, w);
  out.fillStyle = "#f3e7c4"; out.strokeStyle = "#3a2a20"; out.lineWidth = w * 0.004;
  out.fillRect(-w * 0.16, -h * SIGN, w * 0.32, h * 0.115); out.strokeRect(-w * 0.16, -h * SIGN, w * 0.32, h * 0.115);
  out.fillStyle = "#a3262a"; out.font = `900 ${w * 0.05}px Georgia, serif`; out.textAlign = "center"; out.textBaseline = "middle";
  out.fillText("BẾN TRE", 0, -h * (SIGN - 0.06));
  out.restore();
}
// the height of the sign's top edge on the bus, as a share of the bus
const SIGN = 0.445;
function dust(x, y, t) {
  for (let k = 0; k < 7; k++) { const a = Math.max(0, 0.34 - 0.09 * t); out.save(); out.fillStyle = `rgba(214,190,150,${a})`; out.beginPath(); out.arc(x + k * 46 - 20 * t, y - 26 - (k % 3) * 22 - 16 * t, 44 + 26 * t + (k % 2) * 18, 0, 7); out.fill(); out.restore(); }
}
// the lottery tickets fanned in the free hand of `pg-ba-nang` standing at (x, y), as fractions of its height
const TICKETS = [-0.145, -0.42];
function tickets(x, y, h) {
  out.save(); out.translate(x + TICKETS[0] * h, y + TICKETS[1] * h);
  for (let k = 0; k < 5; k++) {
    out.save(); out.rotate(-0.4 + k * 0.2); out.fillStyle = ["#f0b8b0", "#f3dc9a", "#bcd6e6"][k % 3]; out.strokeStyle = "#3a2a20"; out.lineWidth = h * 0.002;
    out.fillRect(-h * 0.018, -h * 0.004, h * 0.036, h * 0.075); out.strokeRect(-h * 0.018, -h * 0.004, h * 0.036, h * 0.075);
    out.fillStyle = "#a3262a"; out.fillRect(-h * 0.012, h * 0.045, h * 0.024, h * 0.006); out.fillRect(-h * 0.012, h * 0.057, h * 0.024, h * 0.006);
    out.restore();
  }
  out.restore();
}
// he limps: a dip on the bad leg at each step
const limp = (t) => Math.abs(Math.sin(t * 3.1));

const FRONT = { w: 1220, y: 1990 };
const MAN = { w: 1400, y: 1960 };
const SCENES = [
  // frame 0: Na with the new shirt
  { shots: ["mo"], draw(ts) {
    closeUp("pg-na-ao", ts, day, { w: 860, y: 1990 - 26 * Math.abs(Math.sin(ts * 5)), zoom: 1.02 + 0.03 * ts, shade: morning(ts) });
  } },
  // how it came: chú Tư at the door with the parcel, then the parcel open
  { shots: ["boc"], draw(ts) {
    const cut = lineDur("boc", 0) * 0.55;
    if (ts < cut) view(540, 1150, 1.14 + 0.02 * ts, () => { enlarged("pl-xom", ts, 1.08); const x = 640 - 45 * ts; shadow(x, 1650, 170); face("pg-tu-boc", x, 1655 - Math.abs(6 * Math.sin(ts * 5)), 860, -1); tint("rgb(255,236,206)"); });
    else { const t = ts - cut; view(540, 960, 1.05 + 0.05 * t, () => { soft(10, day); shadow(540, 1330, 440); P("pc-boc", 540, 1370, 1000); morning(ts)(); }); }
  } },
  { shots: ["goi"], draw(ts) {
    closeUp("pg-tu-cui", ts, day, { ...MAN, zoom: 1.01 + 0.02 * ts, shade: morning(ts) });
  } },
  { shots: ["dau"], draw(ts) {
    closeUp("pg-noi-hoi", ts, day, { ...FRONT, zoom: 1.04 + 0.04 * ts, shade: morning(ts) });
  } },
  // the bus station: he comes on his crutch, then closer, the tickets in his free hand
  { shots: ["tro"], draw(ts) {
    const cut = lineDur("tro", 0) * 0.6;
    if (ts < cut) view(540, 1130, 1.1 + 0.02 * ts, () => { yard(ts); const k = ts / cut, x = 800 - 260 * k; shadow(x, 1690, 170); face("pg-ba-nang", x, 1700 - 12 * limp(ts), 820, -1); tickets(x, 1700 - 12 * limp(ts), 820); tint("rgb(248,226,192)"); });
    else view(500, 1210, 1.75 + 0.05 * (ts - cut), () => { soft(5, () => yard(0)); face("pg-ba-nang", 540, 1700, 820, -1); tickets(540, 1700, 820); tint("rgb(248,226,192)"); });
  } },
  // the bus for home goes; he stands, then turns back
  { shots: ["xe"], draw(ts) {
    const end = lineDur("xe", 0), go = sm(0.7, end * 0.72, ts), back = Math.max(0, ts - end * 0.76);
    view(540, 1080, 1.05 + 0.012 * ts, () => {
      yard(ts);
      const x = 660 + 1300 * go * go;
      if (x < 1700) { bus(x, 1420, 940, ts); if (go > 0.05) dust(x - 640, 1420, go * 2.4); }
      const bx = 290 - 75 * back, by = 1780 - 20 * back - (back ? 12 * limp(back) : 0);
      shadow(bx, 1770, 160); face("pg-ba-nang", bx, by, 800, -1); tickets(bx, by, 800);
      tint("rgb(248,218,180)");
    });
  } },
  { shots: ["sao"], draw(ts) {
    closeUp("pg-noi-ao", ts, day, { w: 1010, y: 1980, dir: -1, zoom: 1.02 + 0.04 * ts, shade: morning(ts) });
  } },
  { shots: ["ganh"], draw(ts) {
    const cut = lineDur("ganh", 0) * 0.5;
    if (ts < cut) closeUp("pg-tu-cui", ts, day, { ...MAN, zoom: 1.14 + 0.03 * ts, shade: morning(ts) });
    else { const t = ts - cut; view(540, 1230, 1.42 - 0.09 * t, () => { yard(0); shadow(540, 1690, 150); face("pg-ba-nang", 540, 1700, 760, -1); tickets(540, 1700, 760); tint("rgb(236,204,168)"); }); }
  } },
  { shots: ["chat"], draw(ts) {
    closeUp("pg-na-chat", ts, day, { w: 1120, y: 1970, zoom: 1.02 + 0.035 * ts, shade: morning(ts) });
  } },
  // the two of them with last year's sizes, Nội and chú Tư looking on
  { shots: ["kết"], draw(ts) {
    view(540, 1130, 1.12 - 0.08 * sm(0, 7, ts), () => {
      room();
      face("pg-tu-cua", 930, 1780 + 2 * Math.sin(ts * 1.2), 860, -1);
      face("pg-noi", 700, 1780 + 2 * Math.sin(ts * 1.5), 780, -1);
      face("pg-thao-ao", 190, 1800 + 2 * Math.sin(ts * 1.4 + 1), 720, 1);
      face("pg-na-mac", 440, 1890 + 2 * Math.sin(ts * 1.7), 740, 1);
      tint(MORNING); door(ts, 0.26);
    });
  } },
];

start({ plates: PLATES, cuts: CUTS, scenes: SCENES, card: ["Tết này ba có về không?", "ÁO MỚI", "Tập 7"] });
