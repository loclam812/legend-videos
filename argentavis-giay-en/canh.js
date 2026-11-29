// The paper-cut scenes of the Argentavis short. The engine is giay/may.js; the layers are listed in anh.js.
// Hook format of the Megalodon Shorts: the bird and the claim are on screen at frame 0, no opening scene.
const PLATES = ["pl-nui"];
const CUTS = ["pg-argen-bay", "pg-argen-dung", "pg-nguoi", "pc-xe"];
// which way the generated pieces face, found by looking at them: 1 means the piece faces left as generated
const LEFT = { bay: 0, dung: 0, nguoi: 0, xe: 1 };
const FEET = 1760;

// the generated skies have a pale paper border: draw them enlarged so it falls outside the frame
const back = (t, total) => { out.save(); out.translate(540, 960); out.scale(1.16, 1.16); out.translate(-540, -960); plate("pl-nui", t, total, 0.5); out.restore(); };
const fly = (x, y, w, t, { left = 0, alpha = 1 } = {}) => P("pg-argen-bay", x, y + 18 * Math.sin(t * 1.1), w, { flip: left !== LEFT.bay, rot: 0.05 * Math.sin(t * 0.8), alpha, shadow: 0 });
const stand = (x, y, w, t, { left = 0, alpha = 1 } = {}) => P("pg-argen-dung", x, y, w, { flip: left !== LEFT.dung, rot: 0.015 * Math.sin(t * 1.6), alpha });
const man = (x, t, left = 1) => P("pg-nguoi", x, FEET + 3 * Math.sin(t * 2), 260, { flip: left !== LEFT.nguoi, rot: 0.01 * Math.sin(t * 1.5) });
// a dimension line with end ticks, drawn above something to show its length
function measure(x0, x1, y, k) {
  if (k <= 0) return;
  out.save(); out.strokeStyle = "#f6c453"; out.lineWidth = 9; out.lineCap = "round"; out.globalAlpha = Math.min(1, k);
  const x = x0 + (x1 - x0) * Math.min(1, k);
  out.beginPath(); out.moveTo(x0, y); out.lineTo(x, y); out.moveTo(x0, y - 30); out.lineTo(x0, y + 30); if (k >= 1) { out.moveTo(x1, y - 30); out.lineTo(x1, y + 30); } out.stroke();
  out.restore();
}

const SCENES = [
  { shots: ["hook"], draw(ts) {
    back(ts, 4);
    fly(-300 + 300 * ts, 870, 380, ts);
    man(290, ts, 0);
    stand(740, FEET, 520, ts, { left: 1 });
    tag("AS HEAVY AS", 110, 330, -0.03, 1, 104);
    tag("A GROWN MAN", 150, 510, 0.02, 1, 104);
  } },
  { shots: ["1"], draw(ts) {
    back(ts, 5);
    fly(-450 + 380 * ts, 1300, 1000, ts);
    tag("ARGENTAVIS", 150, 330, -0.03, pop(0.4, ts), 104);
    tag("ARGENTINA", 250, 500, 0.02, pop(1.4, ts), 76);
    tag("~6 MILLION YEARS AGO", 110, 650, -0.01, pop(2.4, ts), 54);
  } },
  { shots: ["2"], draw(ts) {
    back(ts, 5);
    fly(540 + 10 * Math.sin(ts), 1200, 1040, ts);
    P("pc-xe", 540, 1720, 620, { flip: 0 });
    measure(30, 1050, 640, sm(0.3, 1.8, ts));
    tag("~7 M WINGS", 260, 470, -0.03, pop(1.2, ts), 96);
    tag("LONGER THAN A CAR", 130, 1830, 0.02, pop(2.4, ts), 62);
  } },
  { shots: ["3"], draw(ts) {
    back(ts, 6);
    rays(540, 0, ts, 0.25);
    fly(540 + 260 * Math.sin(ts * 0.6), 1500 - 120 * ts, 760, ts);
    sparkles(540, 1650, 380, ts, 10);
    tag("TOO BIG TO FLAP", 150, 380, -0.03, pop(0.4, ts), 74);
    tag("RODE WARM AIR", 220, 540, 0.02, pop(2.4, ts), 76);
  } },
  { shots: ["4"], draw(ts) {
    back(ts, 4);
    const run = sm(0, 1.8, ts), up = sm(1.8, 2.8, ts);
    if (up < 1) stand(150 + 450 * run, FEET + hop(ts, 6, 18) - 700 * up, 480, ts, { left: 0, alpha: 1 - up });
    if (up > 0) fly(600 + 300 * sm(2.4, 4.5, ts), FEET - 400 - 500 * up, 520 + 480 * up, ts, { alpha: up });
    tag("TAKE-OFF", 260, 380, -0.03, pop(0.3, ts), 100);
    tag("RAN DOWNHILL", 230, 540, 0.02, pop(1.6, ts), 76);
    tag("OR JUMPED FROM A PERCH", 90, 690, -0.01, pop(3, ts), 54);
  } },
  { shots: ["kết"], draw(ts) {
    back(ts, 6);
    rays(540, 0, ts);
    fly(200 + 120 * ts, 1100, 800, ts * 0.7);
  } },
];

start({ plates: PLATES, cuts: CUTS, scenes: SCENES, card: ["Into Deep Time", "ARGENTAVIS", "70 KG FLIER"] });
