// The paper-cut scenes of the Archelon short. The engine is giay/may.js; the layers are listed in anh.js.
// Hook format: the turtle above a car as long as its flippers are wide at frame 0, the flipper span measured, the turtle in the
// inland sea, then the dry South Dakota badlands with the turtle's ghost. The span bar is drawn by code.
const PLATES = ["pl-bien", "pl-dong-kho"];
const CUTS = ["pg-archelon", "pc-xe"];
const INK = "#2a1608";
// pg-archelon faces left as generated; flip: 1 turns it to swim right

const back = (name, t, total) => { out.save(); out.translate(540, 960); out.scale(1.16, 1.16); out.translate(-540, -960); plate(name, t, total, 0.5); out.restore(); };
const swim = (x, y, w, t, extra = {}) => P("pg-archelon", x, y + 18 * Math.sin(t * 1.4), w, { rot: 0.03 * Math.sin(t * 1.4 + 1), shadow: 0, ...extra });
function bubbles(t) {
  for (let n = 0; n < 8; n++) { const k = (t * 0.3 + n * 0.13) % 1; out.save(); out.globalAlpha = 0.7 * (1 - k); out.strokeStyle = "#dff3f5"; out.lineWidth = 4; out.beginPath(); out.arc(100 + n * 125, 1850 - 1600 * k, 8 + 10 * rnd(n, 3), 0, 7); out.stroke(); out.restore(); }
}
// a measuring bar from x0 to x1 at height y, with end stops, drawn out from the middle with k
function span(x0, x1, y, k) {
  if (k <= 0) return;
  const m = (x0 + x1) / 2, h = ((x1 - x0) / 2) * k;
  out.save(); out.strokeStyle = "#fbf3df"; out.lineWidth = 10; out.lineCap = "round";
  out.beginPath(); out.moveTo(m - h, y); out.lineTo(m + h, y); out.stroke();
  if (k >= 1) for (const x of [x0, x1]) { out.beginPath(); out.moveTo(x, y - 40); out.lineTo(x, y + 40); out.stroke(); }
  out.restore();
}

const SCENES = [
  { shots: ["hook"], draw(ts) {
    back("pl-bien", ts, 5);
    bubbles(ts);
    swim(540, 1180, 960, ts);
    P("pc-xe", 540, 1890, 900, { shadow: 0 });
    tag("BIGGEST SEA TURTLE", 90, 260, -0.03, 1, 74);
    tag("AS WIDE AS A CAR", 150, 420, 0.02, pop(1.6, ts), 76);
  } },
  { shots: ["1"], draw(ts) {
    back("pl-bien", ts, 6);
    bubbles(ts);
    swim(540, 1250, 1040, ts);
    span(40, 1040, 640, sm(0.3, 1.5, ts));
    tag("4 M FLIPPER SPAN", 130, 300, -0.03, pop(0.5, ts), 76);
    tag("A LEATHERY SHELL", 120, 1620, 0.02, pop(2.6, ts), 76);
  } },
  { shots: ["2"], draw(ts) {
    back("pl-bien", ts, 6);
    bubbles(ts);
    swim(300 + 70 * ts, 1150, 720, ts * 1.2, { flip: 1 });
    tag("A SEA ACROSS", 200, 280, -0.03, pop(0.3, ts), 80);
    tag("NORTH AMERICA", 160, 440, 0.02, pop(1.0, ts), 80);
    tag("75 MILLION YEARS AGO", 70, 1620, -0.02, pop(2.6, ts), 70);
  } },
  { shots: ["kết"], draw(ts) {
    back("pl-dong-kho", ts, 6);
    swim(540 + 20 * ts, 1250, 820, ts * 0.7, { flip: 1, alpha: 0.35 * (1 - sm(3, 6, ts)) });
    tag("SOUTH DAKOTA", 210, 1610, -0.03, pop(0.4, ts), 80);
    tag("FAR FROM ANY SEA", 150, 1770, 0.02, pop(1.6, ts), 74);
  } },
];

start({ plates: PLATES, cuts: CUTS, scenes: SCENES, card: ["Into Deep Time", "ARCHELON", "THE GIANT SEA TURTLE"] });
