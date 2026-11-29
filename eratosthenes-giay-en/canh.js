// The paper-cut scenes of the Eratosthenes short. The engine is giay/may.js; the layers are listed in anh.js.
// Hook format of the Megalodon Shorts: the claim is on screen at frame 0. The geometry diagram is drawn by code.
const PLATES = ["pl-ai-cap"];
const CUTS = ["pg-era", "pc-gay", "pc-gieng"];
// which way the generated pieces face, found by looking at them: 1 means the piece faces left as generated
const LEFT = { era: 0 };
const FEET = 1760;

// the generated skies have a pale paper border: draw them enlarged so it falls outside the frame
const back = (t, total) => { out.save(); out.translate(540, 960); out.scale(1.16, 1.16); out.translate(-540, -960); plate("pl-ai-cap", t, total, 0.5); out.restore(); };
// darkens the backdrop so a diagram drawn by code reads over it
const dim = (a = 0.55) => { out.save(); out.globalAlpha = a; out.fillStyle = "#1d1a16"; out.fillRect(0, 0, 1080, 1920); out.restore(); };

const scholar = (x, t, left = 0) => P("pg-era", x, FEET + 3 * Math.sin(t * 2), 280, { flip: left !== LEFT.era, rot: 0.01 * Math.sin(t * 1.5) });
// the pole with its shadow thrown to the right along the ground
function pole(x, w, len, k = 1) {
  out.save(); out.globalAlpha = 0.45 * k; out.fillStyle = "#2b2016";
  out.beginPath(); out.moveTo(x - 10, FEET); out.lineTo(x + len * k, FEET - 4); out.lineTo(x + len * k, FEET + 10); out.lineTo(x - 10, FEET + 14); out.fill(); out.restore();
  P("pc-gay", x, FEET + 10, w);
}
// a sunbeam falling straight down onto x
function beam(x, top, bottom, w, k) {
  out.save(); out.globalAlpha = 0.35 * k; out.fillStyle = "#fff2a8";
  out.beginPath(); out.moveTo(x - w, top); out.lineTo(x + w, top); out.lineTo(x + w * 0.6, bottom); out.lineTo(x - w * 0.6, bottom); out.fill(); out.restore();
}
// the Earth in section: parallel sunlight from above, the angle at the centre equal to the shadow angle (drawn larger than 7.2 degrees)
function diagram(t) {
  const cx = 540, cy = 1330, r = 360, a = 0.42 * sm(0.5, 2, t);
  out.save(); out.lineWidth = 8; out.lineCap = "round";
  out.fillStyle = "#3d7cb5"; out.beginPath(); out.arc(cx, cy, r, 0, Math.PI * 2); out.fill();
  out.strokeStyle = "#f6e3b0"; out.stroke();
  out.strokeStyle = "#ffe066"; out.globalAlpha = 0.9;
  for (let i = -2; i <= 2; i++) { const x = cx + i * 150; out.beginPath(); out.moveTo(x, 760); out.lineTo(x, cy - Math.sqrt(Math.max(0, r * r - (x - cx) ** 2))); out.stroke(); }
  out.globalAlpha = 1; out.strokeStyle = "#fbf3df";
  out.beginPath(); out.moveTo(cx, cy); out.lineTo(cx, cy - r); out.moveTo(cx, cy); out.lineTo(cx + r * Math.sin(a), cy - r * Math.cos(a)); out.stroke();
  out.strokeStyle = "#f6c453"; out.beginPath(); out.arc(cx, cy, 90, -Math.PI / 2, -Math.PI / 2 + a); out.stroke();
  out.lineWidth = 12; out.beginPath(); out.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + a); out.stroke();
  out.fillStyle = "#c8402f"; for (const b of [0, a]) { out.beginPath(); out.arc(cx + r * Math.sin(b), cy - r * Math.cos(b), 16, 0, Math.PI * 2); out.fill(); }
  out.restore();
}

const SCENES = [
  { shots: ["hook"], draw(ts) {
    back(ts, 4);
    rays(980, 0, ts, 0.2);
    scholar(300, ts, 0);
    pole(720, 150, 260);
    tag("HE WORKED OUT", 150, 330, -0.03, 1, 84);
    tag("THE WHOLE EARTH", 90, 510, 0.02, 1, 84);
    tag("WITH A SHADOW", 190, 680, -0.01, pop(1.6, ts), 72);
  } },
  { shots: ["1"], draw(ts) {
    back(ts, 5);
    beam(540, 0, 1560, 150, sm(0.3, 1.5, ts));
    P("pc-gieng", 540, FEET + 10, 560);
    tag("SYENE, EGYPT", 200, 330, -0.03, pop(0.4, ts), 92);
    tag("NOON, MIDSUMMER", 160, 500, 0.02, pop(1.4, ts), 76);
    tag("NO SHADOW?", 270, 660, -0.01, pop(2.8, ts), 76);
  } },
  { shots: ["2"], draw(ts) {
    back(ts, 5);
    rays(1080, 0, ts, 0.2);
    pole(420, 170, 320 * sm(0.3, 2, ts));
    scholar(860, ts, 1);
    tag("ALEXANDRIA", 230, 330, -0.03, pop(0.4, ts), 96);
    tag("SUN'S ANGLE: ~7.2°", 110, 500, 0.02, pop(2, ts), 80);
    tag("1/50 OF A CIRCLE", 160, 660, -0.01, pop(3, ts), 72);
  } },
  { shots: ["3"], draw(ts) {
    back(ts, 5);
    dim();
    diagram(ts);
    tag("~5,000 STADIA APART", 90, 330, -0.03, pop(0.6, ts), 70);
    tag("× 50 = THE EARTH", 150, 490, 0.02, pop(2.6, ts), 78);
    tag("NOT TO SCALE", 330, 1800, 0, pop(1, ts), 40);
  } },
  { shots: ["4"], draw(ts) {
    back(ts, 6);
    scholar(540, ts, 0);
    tag("~250,000 STADIA", 130, 330, -0.03, pop(0.4, ts), 80);
    tag("HOW LONG IS A STADION?", 70, 500, 0.02, pop(2.6, ts), 60);
    tag("STILL DEBATED", 240, 650, -0.01, pop(4.4, ts), 72);
  } },
  { shots: ["kết"], draw(ts) {
    back(ts, 6);
    rays(540, 0, ts);
    scholar(320, ts, 0);
    pole(700, 150, 240);
  } },
];

start({ plates: PLATES, cuts: CUTS, scenes: SCENES, card: ["Into Deep Time", '<span style="font-size:50px">ERATOSTHENES</span>', "EARTH BY SHADOW"] });
