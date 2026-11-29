// The paper-cut scenes of the Paraceratherium short. The engine is giay/may.js; the layers are listed in anh.js.
// Hook format of the Megalodon Shorts: the animal and the claim are on screen at frame 0, no opening scene.
const PLATES = ["pl-rung-thua"];
const CUTS = ["pg-para", "pg-voi", "pc-cay"];
// which way the generated pieces face, found by looking at them: 1 means the piece faces left as generated
const LEFT = { para: 0, voi: 1 };
const FEET = 1780;

// the generated skies have a pale paper border: draw them enlarged so it falls outside the frame
const back = (t, total) => { out.save(); out.translate(540, 960); out.scale(1.16, 1.16); out.translate(-540, -960); plate("pl-rung-thua", t, total, 0.5); out.restore(); };
const giant = (x, w, t, { left = 0, alpha = 1, y = FEET } = {}) => P("pg-para", x, y + 4 * Math.sin(t * 2), w, { flip: left !== LEFT.para, rot: 0.01 * Math.sin(t * 1.4), alpha });
const elephant = (x, w, t, left = 0) => P("pg-voi", x, FEET, w, { flip: left !== LEFT.voi, rot: 0.01 * Math.sin(t * 1.7 + 1) });
const tree = (x, w, t, n = 0) => P("pc-cay", x, FEET + 20, w, { rot: 0.008 * Math.sin(t * 1.1 + n) });

const SCENES = [
  { shots: ["hook"], draw(ts) {
    back(ts, 4);
    giant(320, 680, ts, { left: 0 });
    elephant(960, 380, ts, 1); elephant(800, 380, ts, 1); elephant(640, 380, ts, 1);
    tag("THE BIGGEST:", 190, 300, -0.03, 1, 100);
    tag("3 ELEPHANTS", 140, 480, 0.02, 1, 112);
  } },
  { shots: ["1"], draw(ts) {
    back(ts, 5);
    tree(140, 520, ts, 1); tree(960, 560, ts, 2);
    giant(1400 - 300 * ts, 800, ts, { left: 1 });
    tag("PARACERATHERIUM", 60, 330, -0.03, pop(0.4, ts), 78);
    tag("NO HORN", 290, 490, 0.02, pop(1.2, ts), 84);
    tag("ASIA & EUROPE", 230, 640, 0.01, pop(2.4, ts), 62);
    tag("~30 MILLION YEARS AGO", 90, 780, -0.01, pop(3.4, ts), 52);
  } },
  { shots: ["2"], draw(ts) {
    back(ts, 5);
    giant(340, 700, ts * 0.4);
    elephant(820, 500, ts, 1);
    tag("~4.8 M AT THE SHOULDER", 60, 380, -0.03, pop(0.6, ts), 60);
    tag("TALLER THAN ANY ELEPHANT", 60, 540, 0.02, pop(2.2, ts), 56);
  } },
  { shots: ["3"], draw(ts) {
    back(ts, 5);
    tree(820, 760, ts, 1);
    giant(400, 840, ts * 0.5, { left: 0 });
    tag("TREE-TOP BROWSER", 120, 380, -0.03, pop(0.6, ts), 80);
  } },
  { shots: ["4"], draw(ts) {
    back(ts, 6);
    const k = sm(0.5, 3, ts);
    giant(540, 900 - 140 * k, ts * 0.4);
    tag("UP TO 15-20 TONNES", 70, 360, -0.03, pop(0.4, ts), 74);
    tag("NOT 30", 330, 520, 0.02, pop(2.2, ts), 90);
    tag("STILL A GIANT", 220, 680, -0.01, pop(3.6, ts), 76);
  } },
  { shots: ["kết"], draw(ts) {
    back(ts, 6);
    rays(540, 0, ts);
    tree(160, 520, ts, 1); tree(940, 560, ts, 2);
    giant(580 - 30 * ts, 820, ts * 0.6);
  } },
];

start({ plates: PLATES, cuts: CUTS, scenes: SCENES, card: ["Into Deep Time", '<span style="font-size:40px">PARACERATHERIUM</span>', "HORNLESS GIANT"] });
