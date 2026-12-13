// The paper-cut scenes of the Megatherium short. The engine is giay/may.js; the layers are listed in anh.js.
// Hook format: the sloth beside an elephant at frame 0, the sloth alone, rearing up to a branch, then the
// grassland growing dark.
const PLATES = ["pl-dong-co"];
const CUTS = ["pg-mega", "pg-mega-dung", "pg-voi", "pc-canh"];
// which way the generated pieces face, found by looking at them: 1 means the piece faces left as generated
const LEFT = { mega: 0, "mega-dung": 0, voi: 1 };

const back = (t, total) => { out.save(); out.translate(540, 960); out.scale(1.16, 1.16); out.translate(-540, -960); plate("pl-dong-co", t, total, 0.5); out.restore(); };
// dir -1 faces the piece left, 1 right
const walk = (name, x, y, w, t, dir = -1) => P(name, x, y + 5 * Math.abs(Math.sin(t * 2.4)), w, { flip: (LEFT[name.slice(3)] === 1 ? -1 : 1) !== dir, shadow: 0 });
const dark = (k) => { out.save(); out.globalAlpha = k; out.fillStyle = "#0b0a1a"; out.fillRect(0, 0, 1080, 1920); out.restore(); };

const SCENES = [
  { shots: ["hook"], draw(ts) {
    back(ts, 5);
    walk("pg-voi", 270, 1250, 520, ts * 0.6, 1);
    walk("pg-mega", 800 - 6 * ts, 1280, 600, ts * 0.6, -1);
    tag("AS HEAVY AS", 140, 280, -0.03, 1, 84);
    tag("AN ELEPHANT", 260, 440, 0.02, 1, 84);
    tag("DARWIN, 1832", 300, 1640, 0.02, pop(0.8, ts), 72);
  } },
  { shots: ["1"], draw(ts) {
    back(ts, 6);
    walk("pg-mega", 380 + 30 * ts, 1300, 980, ts, 1);
    tag("A GROUND SLOTH", 110, 300, -0.03, pop(0.3, ts), 80);
    tag("6 M LONG", 340, 470, 0.02, pop(1.6, ts), 80);
    tag("HUGE CLAWS", 300, 1620, -0.02, pop(2.8, ts), 76);
  } },
  { shots: ["2"], draw(ts) {
    back(ts, 6);
    const up = sm(0.2, 1.8, ts);
    P("pc-canh", 560, 560 + 30 * up + 6 * Math.sin(ts * 2), 980, { rot: 0.03 * Math.sin(ts * 1.4) });
    P("pg-mega-dung", 540, 1310, 640, { rot: 0.015 * Math.sin(ts * 1.5), flip: LEFT["mega-dung"] === 1, shadow: 0 });
    tag("ON ITS HIND LEGS", 90, 260, -0.03, pop(0.3, ts), 74);
    tag("EATING LEAVES", 220, 1620, 0.02, pop(2.4, ts), 76);
  } },
  { shots: ["kết"], draw(ts) {
    back(ts, 6);
    walk("pg-mega", 640 - 40 * ts, 1300, 760, ts * 0.8, -1);
    dark(0.45 * sm(1.5, 6, ts));
    tag("SOUTH AMERICA", 190, 1610, -0.03, pop(0.4, ts), 76);
    tag("UNTIL 12,000 YEARS AGO", 60, 1770, 0.02, pop(1.4, ts), 64);
  } },
];

start({ plates: PLATES, cuts: CUTS, scenes: SCENES, card: ["Into Deep Time", "MEGATHERIUM", "THE GIANT GROUND SLOTH"] });
