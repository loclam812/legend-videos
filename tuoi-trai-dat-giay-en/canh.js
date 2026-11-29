// The paper-cut scenes of the age-of-the-Earth short. The engine is giay/may.js; the layers are listed in anh.js.
// Hook format of the Megalodon Shorts: the claim is on screen at frame 0. The decay clock is drawn by code.
const PLATES = ["pl-lab"];
const CUTS = ["pg-pat", "pc-thien-thach", "pc-may"];
// which way the generated pieces face, found by looking at them: 1 means the piece faces left as generated
const LEFT = { pat: 1 };
const FEET = 1760;

// the generated skies have a pale paper border: draw them enlarged so it falls outside the frame
const back = (t, total) => { out.save(); out.translate(540, 960); out.scale(1.16, 1.16); out.translate(-540, -960); plate("pl-lab", t, total, 0.5); out.restore(); };
// darkens the backdrop so a diagram drawn by code reads over it
const dim = (a = 0.55) => { out.save(); out.globalAlpha = a; out.fillStyle = "#1d1a16"; out.fillRect(0, 0, 1080, 1920); out.restore(); };

const man = (x, t, left = 0) => P("pg-pat", x, FEET + 3 * Math.sin(t * 2), 290, { flip: left !== LEFT.pat, rot: 0.01 * Math.sin(t * 1.5) });
const rock = (x, y, w, t) => P("pc-thien-thach", x, y + 6 * Math.sin(t * 1.3), w, { rot: 0.03 * Math.sin(t * 0.9) });
// a grid of atoms: uranium (green) turns into lead (grey) one by one as k goes from 0 to 1
function clock(k) {
  const cols = 6, rows = 6, gap = 120, x0 = 540 - (cols - 1) * gap / 2, y0 = 900;
  for (let i = 0; i < cols * rows; i++) {
    const lead = rnd(i, 3) < k;
    out.save(); out.fillStyle = lead ? "#8a8f96" : "#7ac142"; out.strokeStyle = "#1d1a16"; out.lineWidth = 6;
    out.beginPath(); out.arc(x0 + (i % cols) * gap, y0 + Math.floor(i / cols) * gap, 40, 0, Math.PI * 2); out.fill(); out.stroke(); out.restore();
  }
}

const SCENES = [
  { shots: ["hook"], draw(ts) {
    back(ts, 4);
    dim(0.35);
    rays(540, 1200, ts, 0.2);
    rock(540, 1500, 620, ts);
    tag("4.5 BILLION YEARS", 110, 330, -0.03, 1, 82);
    tag("METEORITES TOLD US", 110, 500, 0.02, 1, 76);
  } },
  { shots: ["1"], draw(ts) {
    back(ts, 5);
    man(280, ts, 0);
    rock(780, 1210, 300, ts);
    tag("CLAIR PATTERSON", 130, 330, -0.03, pop(0.4, ts), 82);
    tag("1950s", 380, 490, 0.02, pop(1.2, ts), 84);
    tag("CANYON DIABLO METEORITE", 60, 640, -0.01, pop(2.4, ts), 54);
  } },
  { shots: ["2"], draw(ts) {
    back(ts, 5);
    dim();
    clock(sm(0.5, 5, ts) * 0.6);
    tag("URANIUM", 150, 330, -0.03, pop(0.4, ts), 84);
    tag("TURNS INTO LEAD", 240, 470, 0.02, pop(1.4, ts), 70);
    tag("A NATURAL CLOCK", 200, 1680, -0.01, pop(3, ts), 72);
  } },
  { shots: ["3"], draw(ts) {
    back(ts, 5);
    P("pc-may", 760, FEET, 520);
    man(280, ts, 0);
    sparkles(540, 1100, 420, ts, 14);
    tag("LEAD EVERYWHERE", 150, 330, -0.03, pop(0.4, ts), 84);
    tag("THE CLEANEST LABS OF HIS DAY", 40, 500, 0.02, pop(2.6, ts), 52);
  } },
  { shots: ["4"], draw(ts) {
    back(ts, 6);
    rays(540, 1300, ts, 0.18);
    rock(540, 1520, 440, ts);
    tag("1956", 400, 330, -0.03, pop(0.4, ts), 110);
    tag("~4.55 BILLION YEARS", 90, 520, 0.02, pop(1.6, ts), 70);
    tag("STILL HOLDS", 280, 680, -0.01, pop(3.4, ts), 76);
  } },
  { shots: ["kết"], draw(ts) {
    back(ts, 6);
    rays(540, 0, ts);
    man(300, ts, 0);
    rock(760, 1210, 300, ts);
  } },
];

start({ plates: PLATES, cuts: CUTS, scenes: SCENES, card: ["Into Deep Time", "EARTH'S AGE", "READ IN METEORITES"] });
