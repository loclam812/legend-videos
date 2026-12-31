// The paper-cut scenes of the Deinosuchus against T. rex short. The engine is giay/may.js; the layers are listed in anh.js.
// Inside a scene Deinosuchus and T. rex share one scale in pixels per meter; the bitten bone is drawn by code.
const PLATES = ["pl-dam", "pl-rung-thua"];
const CUTS = ["pg-trex", "pg-deino", "pg-hadro"];
// All three animals face left as generated; the layers span nose to tail.
const REX = 12.3, DEINO = 7.7, OLD = 12;
const INK = "#2a1608";

const back = (t, total) => { out.save(); out.translate(540, 960); out.scale(1.1, 1.1); out.translate(-540, -960); plate("pl-dam", t, total, 0.5); out.restore(); };
const step = (t, n = 0) => 5 * Math.sin(t * 5 + n);
const rex = (x, y, s, o = {}) => P("pg-trex", x, y, REX * s, o);
const deino = (x, y, s, o = {}) => P("pg-deino", x, y, DEINO * s, o);
function shelf(y) {
  out.save(); out.shadowColor = "rgba(40,20,10,.5)"; out.shadowBlur = 18; out.shadowOffsetY = 8;
  out.fillStyle = "#8a6a3c"; out.fillRect(-20, y - 6, 1120, 34); out.restore();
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
// a long bone with round pits; `k` runs from 0 to the number of pits shown
function bone(x, y, rot, k) {
  out.save(); out.translate(x, y); out.rotate(rot);
  const shape = () => {
    out.beginPath(); out.moveTo(-330, -48); out.lineTo(330, -48);
    out.arc(385, -58, 62, 2.6, 7.1); out.arc(385, 58, 62, -0.8, 3.7);
    out.lineTo(-330, 48); out.arc(-385, 58, 62, -0.55, 3.95); out.arc(-385, -58, 62, 2.35, 6.8); out.closePath();
  };
  out.lineWidth = 12; out.lineJoin = "round"; out.strokeStyle = INK; shape(); out.stroke();
  out.save(); out.shadowColor = "rgba(40,20,10,.6)"; out.shadowBlur = 22; out.shadowOffsetY = 12; out.fillStyle = "#efe2c2"; shape(); out.fill(); out.restore();
  for (let n = 0; n < 5; n++) {
    const g = sm(n, n + 1, k);
    if (g > 0) { out.fillStyle = "#6b4a2c"; out.beginPath(); out.ellipse(-190 + n * 95, n % 2 ? 14 : -12, 24 * g, 17 * g, 0.5, 0, 7); out.fill(); }
  }
  out.restore();
}
function half(name, y0, y1, t, fn) {
  out.save(); out.beginPath(); out.rect(0, y0, 1080, y1 - y0); out.clip();
  out.save(); out.translate(0, y0 - 330); plate(name, t, 8, 0.5); out.restore();
  fn(); out.restore();
}

const SCENES = [
  { shots: ["hook"], draw(ts) {
    back(ts, 4);
    view(540, 960, 1 + 0.02 * ts, () => {
      shelf(810); shelf(1270);
      rex(520 + 12 * ts, 810 + step(ts), 72, { flip: 1 });
      deino(560 - 12 * ts, 1270 + step(ts, 2), 72);
    });
    tag("WHICH WAS BIGGER?", 110, 130, -0.02, 1, 72);
    tag("DID THEY EVER FIGHT?", 90, 1620, 0.015, 1, 72);
  } },
  { shots: ["1"], draw(ts, i, u, line, v) {
    back(ts, 11);
    const s = 70, x0 = 90, second = line >= 1 ? v : -1;
    shelf(770); shelf(1180);
    rex(x0 + (REX * s) / 2, 770, s);
    deino(x0 + (DEINO * s) / 2, 1180, s);
    measure(x0, x0 + REX * s, 825, sm(0.8, 2, ts));
    measure(x0, x0 + OLD * s, 1240, sm(0.6, 2, second), 1);
    measure(x0, x0 + DEINO * s, 1290, sm(2.8, 3.8, second));
    tag("T. REX (SUE): ~12 M", 150, 130, -0.02, pop(1.2, ts), 66);
    tag("OLD CLAIM: UP TO 12 M", 300, 900, 0.015, pop(1.2, second), 54);
    tag("2025 STUDY: ~8 M", 130, 1620, -0.015, pop(3.2, second), 72);
  } },
  { shots: ["2"], draw(ts, i, u, line, v) {
    back(ts, 7);
    const k = line >= 1 ? v : -1;
    if (k < 0) {
      P("pg-hadro", 330, 1010, 560, { flip: 1, rot: 0.012 * Math.sin(ts * 1.5) });
      deino(800 - 60 * sm(0.3, 2.5, ts), 1290 + step(ts), 125);
      tag("IT ATE DINOSAURS", 120, 200, -0.02, pop(0.8, ts), 76);
    } else {
      view(540, 900, 1 + 0.03 * k, () => bone(540, 850, -0.12, k * 3));
      tag("TOOTH MARKS", 210, 420, -0.02, pop(0.5, k), 84);
      tag("HUNTER OR SCAVENGER?", 80, 1620, 0.015, pop(1.1, k), 62);
    }
  } },
  { shots: ["3"], draw(ts) {
    half("pl-dam", 0, 760, ts, () => deino(560 - 14 * ts, 700 + step(ts), 90));
    half("pl-rung-thua", 760, 1920, ts, () => rex(520 + 14 * ts, 1290 + step(ts, 1), 52, { flip: 1 }));
    out.save(); out.fillStyle = "#fbf3df"; out.shadowColor = "rgba(40,20,10,.6)"; out.shadowBlur = 20; out.fillRect(-20, 746, 1120, 28); out.restore();
    tag("GONE ~75 MILLION YEARS AGO", 24, 160, -0.02, pop(2.8, ts), 56);
    tag("THEY NEVER MET", 170, 760, -0.015, pop(1.8, ts), 72);
    tag("FROM ~68 MILLION YEARS AGO", 50, 1620, 0.015, pop(3.8, ts), 56);
  } },
  { shots: ["kết"], draw(ts) {
    back(ts, 6);
    rays(540, 700, ts);
    shelf(1290);
    rex(300, 1290 + step(ts), 44, { flip: 1 });
    deino(860, 1290 + step(ts, 2), 44);
  } },
];

start({ plates: PLATES, cuts: CUTS, scenes: SCENES, card: ["Into Deep Time", "CROCODILE", "OR TYRANT?"] });
