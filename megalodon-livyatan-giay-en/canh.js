// The paper-cut scenes of the Megalodon against Livyatan short. The engine is giay/may.js; the layers are listed in anh.js.
// Inside every scene the two animals share one scale in pixels per meter; the ruler and both teeth share PX pixels per centimeter
// and are drawn by code.
const PLATES = ["pl-bien"];
const CUTS = ["pg-meg", "pg-livyatan"];
// Megalodon faces right as generated, Livyatan left. Livyatan's length is a guess from its skull, and the picture says so.
const MEG = 15.5, LIVY = 14.5, PX = 24;
const INK = "#2a1608";

const back = (t, total) => { out.save(); out.translate(540, 960); out.scale(1.16, 1.16); out.translate(-540, -960); plate("pl-bien", t, total, 0.5); out.restore(); };
const swim = (name, m) => (x, y, s, t, o = {}) => P(name, x, y + 16 * Math.sin(t * 1.7), m * s, { shadow: 0, ...o, rot: (o.rot || 0) + 0.03 * Math.sin(t * 1.7 + 1) });
const meg = swim("pg-meg", MEG), livy = swim("pg-livyatan", LIVY);
function bubbles(t) {
  for (let n = 0; n < 8; n++) { const k = (t * 0.3 + n * 0.13) % 1; out.save(); out.globalAlpha = 0.7 * (1 - k); out.strokeStyle = "#dff3f5"; out.lineWidth = 4; out.beginPath(); out.arc(100 + n * 125, 1850 - 1600 * k, 8 + 10 * rnd(n, 3), 0, 7); out.stroke(); out.restore(); }
}
function measure(x0, x1, y, k, dashed) {
  if (k <= 0) return;
  const x = x0 + (x1 - x0) * Math.min(1, k);
  out.save(); out.lineCap = "round";
  for (const [c, w] of [[INK, 18], ["#f6c453", 10]]) {
    out.strokeStyle = c; out.lineWidth = w; out.beginPath(); out.setLineDash(dashed ? [36, 34] : []);
    out.moveTo(x0, y); out.lineTo(x, y); out.stroke();
    out.setLineDash([]); out.beginPath(); out.moveTo(x0, y - 24); out.lineTo(x0, y + 24); out.moveTo(x, y - 24); out.lineTo(x, y + 24); out.stroke();
  }
  out.restore();
}
function ruler(x, y) {
  out.save(); out.shadowColor = "rgba(10,20,40,.5)"; out.shadowBlur = 14; out.shadowOffsetY = 6; out.fillStyle = "#f2d16b"; out.fillRect(x, y, 30 * PX, 74); out.restore();
  out.save(); out.lineWidth = 6; out.strokeStyle = INK; out.strokeRect(x, y, 30 * PX, 74);
  out.lineWidth = 3;
  for (let c = 1; c < 30; c++) { const h = c % 10 === 0 ? 38 : c % 5 === 0 ? 28 : 16; out.beginPath(); out.moveTo(x + c * PX, y); out.lineTo(x + c * PX, y + h); out.stroke(); }
  out.fillStyle = INK; out.font = '800 28px "Avenir Next", Arial, sans-serif'; out.fillText("30 CM", x + 30 * PX - 108, y + 64);
  out.restore();
}
// a tooth lying flat, root at the left: `outline(l)` traces it for a length of l pixels, `root` is the darker share
function tooth(x, y, cm, k, root, outline) {
  if (k <= 0) return;
  const l = cm * PX * k;
  out.save(); out.translate(x, y); out.lineWidth = 7; out.strokeStyle = INK; out.lineJoin = "round";
  out.save(); out.shadowColor = "rgba(10,20,40,.5)"; out.shadowBlur = 14; out.shadowOffsetY = 6; out.fillStyle = "#f4ead2"; outline(l); out.fill(); out.restore();
  out.save(); out.beginPath(); out.rect(-10, -400, 10 + l * root, 800); out.clip(); out.fillStyle = "#c9a878"; outline(l); out.fill(); out.restore();
  outline(l); out.stroke(); out.restore();
}
const cone = (l) => { const h = l * 0.22; out.beginPath(); out.moveTo(0, -h / 2); out.quadraticCurveTo(l * 0.6, -h * 0.62, l, -h * 0.05); out.quadraticCurveTo(l * 0.6, h * 0.42, 0, h / 2); out.closePath(); };
const wedge = (l) => { const h = l * 0.76; out.beginPath(); out.moveTo(l * 0.1, 0); out.lineTo(0, -h / 2); out.lineTo(l * 0.24, -h / 2); out.quadraticCurveTo(l * 0.62, -h * 0.26, l, 0); out.quadraticCurveTo(l * 0.62, h * 0.26, l * 0.24, h / 2); out.lineTo(0, h / 2); out.closePath(); };

const SCENES = [
  { shots: ["hook"], draw(ts) {
    back(ts, 4); bubbles(ts);
    view(540, 960, 1 + 0.02 * ts, () => {
      meg(520 + 12 * ts, 740, 62, ts);
      livy(560 - 12 * ts, 1260, 62, ts + 2);
    });
    tag("WHO HAD BIGGER TEETH?", 60, 130, -0.02, 1, 66);
  } },
  { shots: ["1"], draw(ts, i, u, line, v) {
    back(ts, 8); bubbles(ts);
    const second = line >= 1 ? v : -1;
    livy(560 - 10 * ts, 560, 50, ts + 2);
    tooth(90, 720, 36, line >= 1 ? sm(0.3, 1.4, v) : 0, 0.42, cone);
    ruler(90, 850);
    tooth(90, 1120, 18, line >= 1 ? sm(3, 4, v) : 0, 0.24, wedge);
    tag("LIVYATAN: 36 CM", 200, 130, -0.02, pop(0.8, second), 74);
    tag("MEGALODON: 18 CM", 130, 1620, 0.02, pop(3.6, second), 74);
  } },
  { shots: ["2"], draw(ts, i, u, line, v) {
    back(ts, 8); bubbles(ts);
    const s = 60, x0 = 75, second = line >= 1 ? v : -1;
    meg(x0 + (MEG * s) / 2, 660, s, ts);
    livy(x0 + (LIVY * s) / 2, 1170, s, ts + 2);
    measure(x0, x0 + MEG * s, 720, sm(0.6, 2, ts));
    measure(x0, x0 + LIVY * s, 1240, second < 0 ? 0 : sm(1.2, 2.4, second), true);
    tag("MEGALODON: 15+ M", 150, 130, -0.02, pop(1, ts), 70);
    tag("LIVYATAN: A GUESS", 140, 1620, 0.015, pop(2, second), 70);
  } },
  { shots: ["3"], draw(ts) {
    back(ts, 6); bubbles(ts);
    view(540, 960, 1 + 0.025 * ts, () => {
      meg(330 + 34 * ts, 860, 46, ts * 1.3);
      livy(760 - 34 * ts, 1270, 46, ts * 1.3 + 2);
    });
    tag("SAME SEAS", 280, 130, -0.02, pop(0.9, ts), 80);
    tag("~9 MILLION YEARS AGO", 90, 1620, 0.02, pop(2.2, ts), 66);
  } },
  { shots: ["kết"], draw(ts) {
    back(ts, 6); rays(540, 0, ts); bubbles(ts);
    meg(290, 1290, 34, ts);
    livy(810, 1290, 34, ts + 2);
  } },
];

start({ plates: PLATES, cuts: CUTS, scenes: SCENES, card: ["Into Deep Time", "SHARK", "OR WHALE?"] });
