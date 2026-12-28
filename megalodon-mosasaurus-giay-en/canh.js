// The paper-cut scenes of the Megalodon against Mosasaurus short. The engine is giay/may.js; the layers are listed in anh.js.
// Inside every scene the two animals (and the bus) share one scale in pixels per meter.
const PLATES = ["pl-bien"];
const CUTS = ["pg-meg", "pg-mosa", "pc-xe-buyt"];
// Lengths drawn: both animals face right as generated.
const MEG = 15.5, MOSA = 13, BUS = 12;
const INK = "#2a1608";

const back = (t, total) => { out.save(); out.translate(540, 960); out.scale(1.16, 1.16); out.translate(-540, -960); plate("pl-bien", t, total, 0.5); out.restore(); };
const swim = (name, m) => (x, y, s, t, o = {}) => P(name, x, y + 16 * Math.sin(t * 1.7), m * s, { shadow: 0, ...o, rot: (o.rot || 0) + 0.03 * Math.sin(t * 1.7 + 1) });
const meg = swim("pg-meg", MEG), mosa = swim("pg-mosa", MOSA);
function bubbles(t) {
  for (let n = 0; n < 8; n++) { const k = (t * 0.3 + n * 0.13) % 1; out.save(); out.globalAlpha = 0.7 * (1 - k); out.strokeStyle = "#dff3f5"; out.lineWidth = 4; out.beginPath(); out.arc(100 + n * 125, 1850 - 1600 * k, 8 + 10 * rnd(n, 3), 0, 7); out.stroke(); out.restore(); }
}
function measure(x0, x1, y, k) {
  if (k <= 0) return;
  const x = x0 + (x1 - x0) * Math.min(1, k);
  out.save(); out.lineCap = "round";
  for (const [c, w] of [[INK, 18], ["#f6c453", 10]]) {
    out.strokeStyle = c; out.lineWidth = w; out.beginPath();
    out.moveTo(x0, y); out.lineTo(x, y); out.moveTo(x0, y - 24); out.lineTo(x0, y + 24); out.moveTo(x, y - 24); out.lineTo(x, y + 24); out.stroke();
  }
  out.restore();
}
// the sea surface seen from the side: pale sky above a wavy waterline at height y
function surface(t, y) {
  out.save(); out.shadowColor = "rgba(10,40,60,.5)"; out.shadowBlur = 18; out.shadowOffsetY = 8; out.fillStyle = "#f3e3bd";
  out.beginPath(); out.moveTo(-20, -20); out.lineTo(1100, -20);
  for (let x = 1100; x >= -20; x -= 20) out.lineTo(x, y + 14 * Math.sin(x / 70 + t * 1.5));
  out.closePath(); out.fill(); out.restore();
}
function half(y0, y1, t, fn) {
  out.save(); out.beginPath(); out.rect(0, y0, 1080, y1 - y0); out.clip();
  out.save(); out.translate(0, y0 - 200); plate("pl-bien", t, 8, 0.5); out.restore();
  fn(); out.restore();
}

const SCENES = [
  { shots: ["hook"], draw(ts) {
    back(ts, 4); bubbles(ts);
    view(540, 960, 1 + 0.02 * ts, () => {
      meg(520 + 12 * ts, 760, 62, ts);
      mosa(560 - 12 * ts, 1240, 62, ts + 2, { flip: 1 });
    });
    tag("WHICH WAS BIGGER?", 110, 130, -0.02, 1, 72);
  } },
  { shots: ["1"], draw(ts, i, u, line, v) {
    back(ts, 8); bubbles(ts);
    const s = 60, x0 = 75, second = line >= 1 ? v : -1;
    meg(x0 + (MEG * s) / 2, 610, s, ts);
    mosa(x0 + (MOSA * s) / 2, 970, s, ts + 2);
    P("pc-xe-buyt", x0 + (BUS * s) / 2, 1290, BUS * s, { shadow: 0, alpha: sm(0, 0.5, second) });
    measure(x0, x0 + MEG * s, 665, sm(0.8, 2.2, ts));
    tag("MEGALODON: 15+ M", 150, 130, -0.02, pop(1.2, ts), 70);
    tag("MOSASAURUS: ~12 M+", 90, 1620, 0.015, pop(0.5, second), 68);
  } },
  { shots: ["2"], draw(ts, i, u, line, v) {
    back(ts, 6);
    const k = line >= 1 ? sm(0.6, 3, v) : 0;
    surface(ts, 420);
    bubbles(ts);
    meg(520 + 10 * ts, 1260, 56, ts);
    mosa(480 + 60 * k, 870 - 250 * k, 56, ts + 2, { rot: -0.12 * k });
    tag("SHARK", 90, 1620, -0.02, pop(0.8, ts), 76);
    tag("SEA LIZARD", 440, 90, 0.02, pop(0.6, line >= 1 ? v : -1), 76);
    tag("BREATHES AIR", 80, 245, -0.01, pop(2.4, line >= 1 ? v : -1), 60);
  } },
  { shots: ["3"], draw(ts) {
    half(0, 760, ts, () => mosa(520 + 14 * ts, 660, 60, ts + 2));
    half(760, 1920, ts, () => meg(560 - 14 * ts, 1290, 60, ts, { flip: 1 }));
    out.save(); out.fillStyle = "#fbf3df"; out.shadowColor = "rgba(40,20,10,.6)"; out.shadowBlur = 20; out.fillRect(-20, 746, 1120, 28); out.restore();
    tag("GONE 66 MILLION YEARS AGO", 60, 160, -0.02, pop(1.6, ts), 58);
    tag("35+ MILLION YEARS APART", 60, 760, -0.015, pop(3, ts), 62);
    tag("MEGALODON CAME LATER", 90, 1620, 0.02, pop(4.4, ts), 62);
  } },
  { shots: ["kết"], draw(ts) {
    back(ts, 6); rays(540, 0, ts); bubbles(ts);
    meg(290, 1290, 34, ts);
    mosa(820, 1270, 34, ts + 2, { flip: 1 });
  } },
];

start({ plates: PLATES, cuts: CUTS, scenes: SCENES, card: ["Into Deep Time", "SHARK", "OR SEA LIZARD?"] });
