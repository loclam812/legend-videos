// The paper-cut scenes of the weighing-dinosaurs short. The engine is giay/may.js; the layers are listed in anh.js.
// Hook format of the Megalodon Shorts: the claim is on screen at frame 0. The tape measure is drawn by code.
const PLATES = ["pl-bao-tang"];
const CUTS = ["pg-tri", "pg-trex", "pc-xuong", "pg-voi"];
// which way the generated pieces face, found by looking at them: 1 means the piece faces left as generated
const LEFT = { tri: 0, trex: 1, voi: 1 };
const FEET = 1760;

// the generated skies have a pale paper border: draw them enlarged so it falls outside the frame
const back = (t, total) => { out.save(); out.translate(540, 960); out.scale(1.16, 1.16); out.translate(-540, -960); plate("pl-bao-tang", t, total, 0.5); out.restore(); };
// darkens the backdrop so a diagram drawn by code reads over it
const dim = (a = 0.55) => { out.save(); out.globalAlpha = a; out.fillStyle = "#1d1a16"; out.fillRect(0, 0, 1080, 1920); out.restore(); };

const bone = (x, w, t) => P("pc-xuong", x, FEET, w, { rot: 0.01 * Math.sin(t * 1.2) });
const walker = (name, x, w, t, left) => P(name, x, FEET + 4 * Math.sin(t * 2), w, { flip: left !== LEFT[name.slice(3)], rot: 0.01 * Math.sin(t * 1.6) });
// a yellow tape wrapped around the bone's shaft at height y
function tape(x, y, rx, k) {
  if (k <= 0) return;
  out.save(); out.strokeStyle = "#f6c453"; out.lineWidth = 16; out.globalAlpha = Math.min(1, k);
  out.beginPath(); out.ellipse(x, y, rx, rx * 0.3, 0, 0, Math.PI * 2 * Math.min(1, k)); out.stroke(); out.restore();
}

const SCENES = [
  { shots: ["hook"], draw(ts) {
    back(ts, 3);
    bone(540, 340, ts);
    tape(540, 1250, 70, sm(0.3, 1.6, ts));
    tag("WEIGHING DINOSAURS", 80, 330, -0.03, 1, 72);
    tag("BY THEIR LEG BONES", 120, 500, 0.02, 1, 78);
  } },
  { shots: ["1"], draw(ts) {
    back(ts, 5);
    walker("pg-tri", 540, 920, ts * 0.4, 0);
    tag("FOUR LEGS: THIGH BONE", 70, 330, -0.03, pop(0.4, ts), 62);
    tag("+ UPPER ARM BONE", 130, 490, 0.02, pop(1.4, ts), 80);
    tag("CARRY THE WEIGHT", 140, 650, -0.01, pop(2.6, ts), 74);
  } },
  { shots: ["2"], draw(ts) {
    back(ts, 5);
    walker("pg-voi", 540, 700, ts * 0.4, 1);
    tag("LIVING ANIMALS", 180, 330, -0.03, pop(0.4, ts), 90);
    tag("~250 SPECIES WEIGHED", 110, 490, 0.02, pop(1.6, ts), 70);
  } },
  { shots: ["3"], draw(ts) {
    back(ts, 5);
    bone(330, 230, ts);
    bone(760, 380, ts);
    tape(330, 1330, 45, sm(0.3, 1.4, ts));
    tape(760, 1260, 78, sm(0.8, 1.9, ts));
    tag("THICKER BONE", 190, 330, -0.03, pop(0.4, ts), 88);
    tag("HEAVIER BODY", 210, 490, 0.02, pop(1.6, ts), 88);
    tag("ONE RULE, 2012", 220, 650, -0.01, pop(3.6, ts), 70);
  } },
  { shots: ["4"], draw(ts) {
    back(ts, 6);
    walker("pg-trex", 540, 880, ts * 0.6, 0);
    tag("TWO LEGS:", 300, 330, -0.03, pop(0.4, ts), 96);
    tag("A SEPARATE CONVERSION", 70, 490, 0.02, pop(1.4, ts), 60);
    tag("EVERY ESTIMATE ±", 150, 650, -0.01, pop(3.6, ts), 76);
  } },
  { shots: ["kết"], draw(ts) {
    back(ts, 6);
    rays(540, 0, ts);
    walker("pg-tri", 600, 860, ts * 0.4, 0);
  } },
];

start({ plates: PLATES, cuts: CUTS, scenes: SCENES, card: ["Into Deep Time", '<span style="font-size:44px">WEIGHING DINOSAURS</span>', "FROM LEG BONES"] });
