// The paper-cut scenes of the Roanoke short. The engine is giay/may.js; the layers are listed in anh.js.
// Hook format: the post with CROATOAN carved on it at frame 0, John White's ship sailing away over the sea, White back at the empty
// clearing as the word is cut letter by letter, then a cross drawn and struck out as the clearing grows dark. The carved letters and
// the cross are drawn by code.
const PLATES = ["pl-dao", "pl-dai-duong"];
const CUTS = ["pc-cot", "pg-white", "pg-galleon"];
// pg-galleon faces right as generated (the bowsprit is on the right); pg-white stands three-quarters to the front
const INK = "#2a1608", RED = "#c8402f";

const back = (name, t, total) => { out.save(); out.translate(540, 960); out.scale(1.16, 1.16); out.translate(-540, -960); plate(name, t, total, 0.5); out.restore(); };
const dark = (k) => { out.save(); out.globalAlpha = k; out.fillStyle = "#0b0a1a"; out.fillRect(0, 0, 1080, 1920); out.restore(); };
// the post with its bottom centre at (x, y), `w` wide, and the first `n` letters of CROATOAN cut into its pale face
function post(x, y, w, n = 8) {
  P("pc-cot", x, y, w, { shadow: 0 });
  const h = tall("pc-cot", w), word = "CROATOAN".slice(0, Math.max(0, Math.floor(n)));
  if (!word) return;
  const size = w * 0.14, cx = x + w * 0.04, top = y - h * 0.78;
  out.save(); out.font = `900 ${size}px Georgia, "Times New Roman", serif`; out.textAlign = "center"; out.textBaseline = "middle";
  [...word].forEach((c, i) => {
    const ly = top + i * size * 1.08;
    out.fillStyle = "rgba(255,248,230,0.7)"; out.fillText(c, cx + 2, ly + 2);
    out.fillStyle = "#4a3018"; out.fillText(c, cx, ly);
  });
  out.restore();
}
function cross(x, y, r, k, struck) {
  if (k <= 0) return;
  out.save(); out.globalAlpha = k; out.strokeStyle = "#fbf3df"; out.lineWidth = 18; out.lineCap = "round";
  out.beginPath(); out.moveTo(x, y - r); out.lineTo(x, y + r); out.moveTo(x - r * 0.65, y - r * 0.35); out.lineTo(x + r * 0.65, y - r * 0.35); out.stroke();
  if (struck > 0) { out.strokeStyle = RED; out.lineWidth = 22; out.beginPath(); out.moveTo(x - r, y - r); out.lineTo(x - r + 2 * r * struck, y - r + 2 * r * struck); out.stroke(); }
  out.restore();
}

const SCENES = [
  { shots: ["hook"], draw(ts) {
    back("pl-dao", ts, 6);
    const z = 1 + 0.06 * sm(0, 6, ts);
    out.save(); out.translate(540, 1300); out.scale(z, z); out.translate(-540, -1300); post(540, 1320, 470); out.restore();
    tag("115 COLONISTS VANISHED", 50, 240, -0.03, 1, 68);
    tag("ONE WORD LEFT", 230, 1610, 0.02, pop(3.0, ts), 76);
  } },
  { shots: ["1"], draw(ts) {
    back("pl-dai-duong", ts, 6);
    P("pg-galleon", 360 + 40 * ts, 1250 + 12 * Math.sin(ts * 1.2), 760, { rot: 0.03 * Math.sin(ts), shadow: 0 });
    tag("1587", 380, 260, -0.03, pop(0.3, ts), 96);
    tag("WAR WITH SPAIN", 170, 1610, 0.02, pop(2.4, ts), 76);
    tag("3 YEARS AWAY", 220, 1770, -0.02, pop(3.6, ts), 72);
  } },
  { shots: ["2"], draw(ts) {
    back("pl-dao", ts, 6);
    post(700, 1320, 400, 8 * sm(2.2, 4.6, ts) + 0.99);
    P("pg-white", 260 + 30 * sm(0, 2, ts), 1330, 300, { shadow: 0 });
    tag("1590: EMPTY", 220, 260, -0.03, pop(0.3, ts), 84);
    tag("CROATOAN", 260, 1610, 0.02, pop(4.4, ts), 84);
  } },
  { shots: ["kết"], draw(ts) {
    back("pl-dao", ts, 6);
    post(540, 1330, 380);
    cross(880, 1110, 120, sm(0.3, 1.0, ts), sm(1.2, 1.8, ts));
    dark(0.4 * sm(2.5, 6, ts));
    tag("NO CROSS", 300, 1610, -0.03, pop(0.6, ts), 80);
    tag("FATE STILL UNKNOWN", 110, 1770, 0.02, pop(2.6, ts), 70);
  } },
];

start({ plates: PLATES, cuts: CUTS, scenes: SCENES, card: ["Into Deep Time", "ROANOKE", "THE LOST COLONY"] });
