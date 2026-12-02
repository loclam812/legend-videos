// The paper-cut scenes of the short Megalodon extinction test. The engine is giay/may.js; the layers are listed in anh.js.
// The camera pushes in from frame 0 so the first second already moves; labels stay outside the camera so they do not grow.
const PLATES = ["pl-bien"];
const CUTS = ["pg-meg", "pg-ca-map-trang", "pg-ca-voi"];
// which way the generated pieces face, found by looking at them: 1 means the piece faces left as generated
const LEFT = { meg: 0, trang: 1, voi: 0 };

// the generated skies have a pale paper border: draw them enlarged so it falls outside the frame
const back = (t, total) => { out.save(); out.translate(540, 960); out.scale(1.16, 1.16); out.translate(-540, -960); plate("pl-bien", t, total, 0.5); out.restore(); };
const swim = (name, key, x, y, w, t, left = 1) => P(name, x, y + 20 * Math.sin(t * 1.8), w, { flip: left !== LEFT[key], rot: 0.04 * Math.sin(t * 1.8 + 1), shadow: 0 });
function bubbles(t) {
  for (let n = 0; n < 8; n++) { const k = (t * 0.3 + n * 0.13) % 1; out.save(); out.globalAlpha = 0.7 * (1 - k); out.strokeStyle = "#dff3f5"; out.lineWidth = 4; out.beginPath(); out.arc(100 + n * 125, 1850 - 1600 * k, 8 + 10 * rnd(n, 3), 0, 7); out.stroke(); out.restore(); }
}
// draws `fn` through a camera that starts slightly wide and pushes in, drifting sideways by `dx` pixels
function cam(t, fn, { from = 1, rate = 0.035, cx = 540, cy = 1150, dx = 0 } = {}) {
  const k = from + rate * t;
  out.save(); out.translate(cx + dx * t, cy); out.scale(k, k); out.translate(-cx, -cy); fn(); out.restore();
}
// a paper thermometer whose red column rises with k
function thermometer(x, y, k) {
  out.save();
  out.lineWidth = 8; out.strokeStyle = "#2a1608"; out.fillStyle = "#fbf3df";
  out.beginPath(); out.roundRect(x - 40, y - 620, 80, 600, 40); out.fill(); out.stroke();
  out.beginPath(); out.arc(x, y, 75, 0, 7); out.fill(); out.stroke();
  out.fillStyle = "#c8402f";
  out.beginPath(); out.arc(x, y, 55, 0, 7); out.fill();
  const h = 120 + 420 * Math.min(1, k);
  out.fillRect(x - 20, y - h, 40, h);
  out.restore();
}

const SCENES = [
  { shots: ["hook"], draw(ts) {
    cam(ts, () => {
      back(ts, 4);
      bubbles(ts);
      swim("pg-ca-map-trang", "trang", 160 + 60 * ts, 980, 360, ts * 1.6, 0);
      swim("pg-meg", "meg", 980 - 60 * ts, 1300, 1080, ts * 1.2);
    }, { from: 1.02, rate: 0.05 });
    tag("GREAT WHITE", 120, 330, -0.03, 1, 108);
    tag("VS MEGALODON", 100, 530, 0.02, 1, 100);
  } },
  { shots: ["1"], draw(ts) {
    cam(ts, () => {
      back(ts, 4);
      bubbles(ts);
      swim("pg-meg", "meg", 560 - 70 * ts, 1180, 1000, ts);
    }, { rate: 0.04, dx: -6 });
    thermometer(900, 1250, sm(0.2, 1.6, ts));
    tag("+7 °C", 160, 400, -0.03, pop(0.6, ts), 140);
    tag("HUGE MEALS", 110, 620, 0.02, pop(1.8, ts), 86);
  } },
  { shots: ["2"], draw(ts) {
    cam(ts, () => {
      back(ts, 4);
      bubbles(ts);
      swim("pg-ca-voi", "voi", 420 - 70 * ts, 780, 520, ts * 1.6);
      [[1000, 1000], [1200, 1180], [1100, 1600], [1350, 1750]].forEach(([x, y], n) => swim("pg-ca-map-trang", "trang", x - 210 * ts, y, 360, ts * 1.6 + n));
    }, { rate: 0.05, dx: 8 });
    tag("FASTER RIVALS", 170, 380, -0.03, pop(0.3, ts), 100);
  } },
  { shots: ["kết"], draw(ts) {
    cam(ts, () => {
      back(ts, 6);
      bubbles(ts);
      swim("pg-meg", "meg", 640 - 50 * ts, 1250, 1100, ts * 0.6, 1);
    }, { rate: 0.03 });
    out.save(); out.globalAlpha = 0.7 * sm(0.5, 3.5, ts); out.fillStyle = "#0b1a33"; out.fillRect(0, 0, 1080, 1920); out.restore();
    tag("~3.5 MILLION YEARS AGO", 90, 1640, -0.02, pop(0.4, ts), 62);
    tag("STILL A HYPOTHESIS", 160, 1790, 0.02, pop(3.2, ts), 62);
  } },
];

start({ plates: PLATES, cuts: CUTS, scenes: SCENES, card: ["Into Deep Time", "MEGALODON", "WHY IT VANISHED"] });
