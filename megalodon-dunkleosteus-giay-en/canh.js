// The paper-cut scenes of the Megalodon against Dunkleosteus short. The engine is giay/may.js; the layers are listed in anh.js.
// Where the sizes are compared (hook, 1 and the end) the two animals share one scale in pixels per meter.
const PLATES = ["pl-bien"];
const CUTS = ["pg-meg", "pg-dunk"];
// Megalodon faces right as generated, Dunkleosteus left.
const MEG = 15.5, DUNK = 4.1, OLD = 10;
const INK = "#2a1608";

const back = (t, total) => { out.save(); out.translate(540, 960); out.scale(1.16, 1.16); out.translate(-540, -960); plate("pl-bien", t, total, 0.5); out.restore(); };
const swim = (name, m) => (x, y, s, t, o = {}) => P(name, x, y + 16 * Math.sin(t * 1.7), m * s, { shadow: 0, ...o, rot: (o.rot || 0) + 0.03 * Math.sin(t * 1.7 + 1) });
const meg = swim("pg-meg", MEG), dunk = swim("pg-dunk", DUNK);
function bubbles(t) {
  for (let n = 0; n < 8; n++) { const k = (t * 0.3 + n * 0.13) % 1; out.save(); out.globalAlpha = 0.7 * (1 - k); out.strokeStyle = "#dff3f5"; out.lineWidth = 4; out.beginPath(); out.arc(100 + n * 125, 1850 - 1600 * k, 8 + 10 * rnd(n, 3), 0, 7); out.stroke(); out.restore(); }
}
function measure(x0, x1, y, k, dashed) {
  if (k <= 0) return;
  const x = x0 + (x1 - x0) * Math.min(1, k);
  out.save(); out.lineCap = "round";
  for (const [c, w] of [[INK, 18], [dashed ? "#f3e3bd" : "#f6c453", 10]]) {
    out.strokeStyle = c; out.lineWidth = w; out.beginPath(); out.setLineDash(dashed ? [36, 34] : []);
    out.moveTo(x0, y); out.lineTo(x, y); out.stroke();
    out.setLineDash([]); out.beginPath(); out.moveTo(x0, y - 24); out.lineTo(x0, y + 24); out.moveTo(x, y - 24); out.lineTo(x, y + 24); out.stroke();
  }
  out.restore();
}
function half(y0, y1, t, fn) {
  out.save(); out.beginPath(); out.rect(0, y0, 1080, y1 - y0); out.clip();
  out.save(); out.translate(0, y0 - 200); plate("pl-bien", t, 8, 0.5); out.restore();
  fn(); out.restore();
}
const divider = () => { out.save(); out.fillStyle = "#fbf3df"; out.shadowColor = "rgba(40,20,10,.6)"; out.shadowBlur = 20; out.fillRect(-20, 746, 1120, 28); out.restore(); };

const SCENES = [
  { shots: ["hook"], draw(ts) {
    back(ts, 4); bubbles(ts);
    view(540, 960, 1 + 0.02 * ts, () => {
      meg(500 + 12 * ts, 820, 62, ts);
      dunk(640 - 12 * ts, 1190, 62, ts + 2);
    });
    tag("WHICH WAS BIGGER?", 110, 130, -0.02, 1, 72);
    tag("DID THEY EVER MEET?", 100, 1620, 0.015, 1, 72);
  } },
  { shots: ["1"], draw(ts, i, u, line, v) {
    back(ts, 9); bubbles(ts);
    const s = 60, x0 = 75, second = line >= 1 ? v : -1;
    meg(x0 + (MEG * s) / 2, 680, s, ts);
    dunk(x0 + (DUNK * s) / 2, 1120, s, ts + 2);
    measure(x0, x0 + MEG * s, 745, sm(0.8, 2, ts));
    measure(x0, x0 + OLD * s, 1185, sm(0.6, 2, second), 1);
    measure(x0, x0 + DUNK * s, 1250, sm(3.4, 4.4, second));
    tag("MEGALODON: 15+ M", 150, 130, -0.02, pop(1.2, ts), 70);
    tag("OLD CLAIM: 10 M", 400, 920, 0.015, pop(1.2, second), 58);
    tag("2023 STUDY: ~4 M", 130, 1620, -0.015, pop(3.8, second), 72);
  } },
  { shots: ["2"], draw(ts, i, u, line, v) {
    const second = line >= 1 ? v : -1;
    half(0, 760, ts, () => meg(130 + 10 * ts, 760, 90, ts));
    half(760, 1920, ts, () => dunk(1010 - 10 * ts, 1420, 370, ts + 2));
    divider();
    tag("ROWS OF TEETH", 60, 110, -0.02, pop(1.6, ts), 72);
    tag("BLADES OF BONE", 110, 1620, 0.015, pop(1.2, second), 76);
  } },
  { shots: ["3"], draw(ts) {
    half(0, 760, ts, () => dunk(560 - 14 * ts, 600, 100, ts + 2));
    half(760, 1920, ts, () => meg(520 + 14 * ts, 1290, 60, ts));
    divider();
    tag("~360 MILLION YEARS AGO", 90, 160, -0.02, pop(1, ts), 60);
    tag("300+ MILLION YEARS APART", 50, 760, -0.015, pop(2.2, ts), 60);
    tag("MEGALODON CAME LATER", 90, 1620, 0.02, pop(3.6, ts), 62);
  } },
  { shots: ["kết"], draw(ts) {
    back(ts, 6); rays(540, 0, ts); bubbles(ts);
    meg(370, 1290, 46, ts);
    dunk(930, 1250, 46, ts + 2);
  } },
];

start({ plates: PLATES, cuts: CUTS, scenes: SCENES, card: ["Into Deep Time", "TEETH", "OR BONE BLADES?"] });
