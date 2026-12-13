// The paper-cut scenes of the Mary Celeste short. The engine is giay/may.js; the layers are listed in anh.js.
// Hook format: the empty ship rocking on the sea at frame 0, the barrels in the hold, the lifeboat drifting away, then the sea
// growing dark.
const PLATES = ["pl-dai-duong", "pl-khoang"];
const CUTS = ["pg-tau", "pc-thuyen"];
// pg-tau faces left as generated (the bowsprit is on the left)

const back = (name, t, total) => { out.save(); out.translate(540, 960); out.scale(1.16, 1.16); out.translate(-540, -960); plate(name, t, total, 0.5); out.restore(); };
const ship = (x, y, w, t, extra = {}) => P("pg-tau", x, y + 14 * Math.sin(t * 1.1), w, { rot: 0.05 * Math.sin(t * 0.9), shadow: 0, ...extra });
const dark = (k) => { out.save(); out.globalAlpha = k; out.fillStyle = "#0b0a1a"; out.fillRect(0, 0, 1080, 1920); out.restore(); };

const SCENES = [
  { shots: ["hook"], draw(ts) {
    back("pl-dai-duong", ts, 6);
    ship(560 - 8 * ts, 1240, 960, ts);
    tag("THE MARY CELESTE", 120, 260, -0.03, 1, 80);
    tag("FOUND EMPTY, 1872", 150, 420, 0.02, pop(1.4, ts), 74);
    tag("ALL 10 PEOPLE GONE", 90, 1610, -0.02, pop(3.4, ts), 74);
  } },
  { shots: ["1"], draw(ts) {
    const z = 1 + 0.08 * sm(0, 6, ts);
    out.save(); out.translate(540, 1100); out.scale(z, z); out.translate(-540, -1100); back("pl-khoang", ts, 6); out.restore();
    tag("~1,700 BARRELS", 160, 260, -0.03, pop(0.4, ts), 80);
    tag("6 MONTHS OF FOOD", 130, 1610, 0.02, pop(2.6, ts), 76);
  } },
  { shots: ["2"], draw(ts) {
    back("pl-dai-duong", ts, 6);
    ship(760, 1150, 620, ts);
    P("pc-thuyen", 300 - 30 * ts, 1290 + 8 * Math.sin(ts * 1.5), 380, { alpha: 1 - 0.75 * sm(1, 5, ts), shadow: 0 });
    tag("THE LIFEBOAT: GONE", 90, 260, -0.03, pop(0.4, ts), 76);
    tag("PAPERS AND INSTRUMENTS TOO", 40, 1610, 0.02, pop(2.4, ts), 54);
  } },
  { shots: ["kết"], draw(ts) {
    back("pl-dai-duong", ts, 6);
    ship(620 - 15 * ts, 1180, 560, ts);
    dark(0.45 * sm(1.5, 6, ts));
    tag("NEVER SEEN AGAIN", 140, 1610, -0.03, pop(0.4, ts), 76);
    tag("NO ONE KNOWS WHY", 140, 1770, 0.02, pop(1.6, ts), 72);
  } },
];

start({ plates: PLATES, cuts: CUTS, scenes: SCENES, card: ["Into Deep Time", "MARY CELESTE", "THE EMPTY SHIP"] });
