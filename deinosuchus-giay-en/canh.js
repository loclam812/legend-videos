// The paper-cut scenes of the Deinosuchus short. The engine is giay/may.js; the layers are listed in anh.js.
// Hook format of the Megalodon Shorts: the crocodile and the claim are on screen at frame 0, no opening scene.
const PLATES = ["pl-dam"];
const CUTS = ["pg-deino", "pg-hadro", "pc-chuoi", "pc-co", "pc-xe"];
// which way the generated pieces face, found by looking at them: 1 means the piece faces left as generated
const LEFT = { deino: 1, hadro: 1, xe: 1 };

// the generated skies have a pale paper border: draw them enlarged so it falls outside the frame
const back = (t, total) => { out.save(); out.translate(540, 960); out.scale(1.16, 1.16); out.translate(-540, -960); plate("pl-dam", t, total, 0.5); out.restore(); };
const croc = (x, y, w, t, { left = 1, alpha = 1 } = {}) => P("pg-deino", x, y + 6 * Math.sin(t * 3), w, { flip: left !== LEFT.deino, rot: 0.012 * Math.sin(t * 3), alpha, shadow: 0 });
const dino = (x, y, w, t, left = 0) => P("pg-hadro", x, y, w, { flip: left !== LEFT.hadro, rot: 0.012 * Math.sin(t * 1.5) });
const reeds = (t) => { P("pc-co", 90, 1960, 520, { rot: 0.01 * Math.sin(t) }); P("pc-co", 1000, 1960, 560, { rot: 0.01 * Math.sin(t + 2), flip: 1 }); };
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
    back(ts, 3);
    dino(330, 1360, 560, ts, 0);
    croc(820 - 60 * sm(0.5, 2.5, ts), 1720, 1000, ts, { left: 1 });
    tag("IT ATE", 300, 330, -0.03, 1, 130);
    tag("DINOSAURS", 170, 530, 0.02, 1, 130);
  } },
  { shots: ["1"], draw(ts) {
    back(ts, 5);
    croc(1500 - 330 * ts, 1600, 1080, ts);
    reeds(ts);
    tag("DEINOSUCHUS", 120, 330, -0.03, pop(0.4, ts), 96);
    tag("NORTH AMERICA", 170, 500, 0.02, pop(1.4, ts), 72);
    tag("75-82 MILLION YEARS AGO", 90, 640, -0.01, pop(2.4, ts), 52);
  } },
  { shots: ["2"], draw(ts) {
    back(ts, 5);
    croc(540, 1300, 1060, ts * 0.4);
    P("pc-xe", 300, 1740, 460, { flip: 0 }); P("pc-xe", 780, 1740, 460, { flip: 0 });
    measure(20, 1060, 1000, sm(0.4, 2, ts));
    tag("UP TO ~10 M", 250, 820, -0.03, pop(1.4, ts), 96);
    tag("2 CARS LONG", 280, 1840, 0.02, pop(2.6, ts), 66);
  } },
  { shots: ["3"], draw(ts) {
    back(ts, 4);
    out.save(); out.translate(540, 1500); out.scale(1 + 0.06 * sm(0, 3, ts), 1 + 0.06 * sm(0, 3, ts)); out.translate(-540, -1500);
    P("pg-deino", 1350, 1700, 2400, { flip: 1 !== LEFT.deino, shadow: 0 });
    out.restore();
    P("pc-chuoi", 540, 1050, 520 * pop(1.2, ts), { rot: -0.2 + 0.05 * Math.sin(ts * 2) });
    tag("\"TEETH THE SIZE", 150, 360, -0.03, pop(0.3, ts), 86);
    tag("OF BANANAS\"", 220, 520, 0.02, pop(1.2, ts), 96);
  } },
  { shots: ["4"], draw(ts) {
    back(ts, 5);
    const lunge = sm(1, 1.8, ts);
    dino(300, 1380, 560, ts, 0);
    croc(900 - 260 * lunge, 1700, 1000, ts * 1.5);
    reeds(ts);
    tag("BITE MARKS ON", 170, 360, -0.03, pop(0.4, ts), 84);
    tag("DINOSAUR BONES", 130, 520, 0.02, pop(1.4, ts), 84);
    tag("HUNTED OR SCAVENGED?", 90, 680, -0.01, pop(3, ts), 58);
  } },
  { shots: ["kết"], draw(ts) {
    back(ts, 6);
    rays(540, 0, ts);
    croc(640 - 40 * ts, 1650, 1000, ts * 0.6);
    reeds(ts);
  } },
];

start({ plates: PLATES, cuts: CUTS, scenes: SCENES, card: ["Into Deep Time", '<span style="font-size:50px">DEINOSUCHUS</span>', "IT ATE DINOSAURS"] });
