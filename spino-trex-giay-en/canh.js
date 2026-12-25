// The paper-cut scenes of the Spinosaurus against T. rex short. The engine is giay/may.js; the layers are listed in anh.js.
// Inside every scene the two animals (and the hiker) share one scale in pixels per meter.
const PLATES = ["pl-dam", "pl-rung-thua"];
const CUTS = ["pg-trex", "pg-spino", "pg-nguoi"];
// Both animals face left as generated; the layers span nose to tail.
const REX = 12.3, SPINO = 14, MAN = 1.75;

const back = (t, total) => { out.save(); out.translate(540, 960); out.scale(1.1, 1.1); out.translate(-540, -960); plate("pl-dam", t, total, 0.5); out.restore(); };
const step = (t, n = 0) => 5 * Math.sin(t * 5 + n);
const rex = (x, y, s, o = {}) => P("pg-trex", x, y, REX * s, o);
const spino = (x, y, s, o = {}) => P("pg-spino", x, y, SPINO * s, o);
const man = (x, y, s) => P("pg-nguoi", x, y, (MAN * s * L["pg-nguoi"].w) / L["pg-nguoi"].h);
function shelf(y, color) {
  out.save(); out.shadowColor = "rgba(40,20,10,.5)"; out.shadowBlur = 18; out.shadowOffsetY = 8;
  out.fillStyle = color; out.fillRect(-20, y - 6, 1120, 34); out.restore();
}
function measure(x0, x1, y, k) {
  if (k <= 0) return;
  const x = x0 + (x1 - x0) * Math.min(1, k);
  out.save(); out.lineCap = "round";
  for (const [c, w] of [["#2a1608", 18], ["#f6c453", 10]]) {
    out.strokeStyle = c; out.lineWidth = w; out.beginPath();
    out.moveTo(x0, y); out.lineTo(x, y); out.moveTo(x0, y - 24); out.lineTo(x0, y + 24); out.moveTo(x, y - 24); out.lineTo(x, y + 24); out.stroke();
  }
  out.restore();
}
// a paper seesaw: positive tilt lowers the left end; both animals stand on the plank and turn with it
function seesaw(cx, cy, tilt, s) {
  out.save(); out.shadowColor = "rgba(40,20,10,.5)"; out.shadowBlur = 18; out.shadowOffsetY = 8;
  out.lineWidth = 6; out.strokeStyle = "#2a1608"; out.fillStyle = "#b5472f";
  out.beginPath(); out.moveTo(cx, cy); out.lineTo(cx - 95, cy + 190); out.lineTo(cx + 95, cy + 190); out.closePath(); out.fill(); out.stroke();
  out.translate(cx, cy); out.rotate(-tilt);
  out.fillStyle = "#e0b36a"; out.fillRect(-510, -18, 1020, 36); out.strokeRect(-510, -18, 1020, 36);
  rex(-262, -16, s, { flip: 1 });
  spino(256, -16, s);
  out.restore();
}
function half(name, y0, y1, t, fn) {
  out.save(); out.beginPath(); out.rect(0, y0, 1080, y1 - y0); out.clip();
  out.save(); out.translate(0, y0 - 330); plate(name, t, 8, 0.5); out.restore();
  fn(); out.restore();
}

const SCENES = [
  { shots: ["hook"], draw(ts) {
    back(ts, 4);
    view(540, 960, 1 + 0.02 * ts, () => {
      shelf(720, "#8a6a3c"); shelf(1290, "#8a6a3c");
      rex(500 + 12 * ts, 720 + step(ts), 62, { flip: 1 });
      spino(580 - 12 * ts, 1290 + step(ts, 2), 62);
      man(1000, 720, 62); man(80, 1290, 62);
    });
    tag("WHICH WAS BIGGER?", 110, 130, -0.02, 1, 72);
  } },
  { shots: ["1"], draw(ts, i, u, line, v) {
    back(ts, 8);
    const s = 63, x0 = 90;
    shelf(700, "#8a6a3c"); shelf(1230, "#8a6a3c");
    rex(x0 + (REX * s) / 2, 700, s);
    spino(x0 + (SPINO * s) / 2, 1230, s);
    measure(x0, x0 + SPINO * s, 1275, sm(0.6, 2.2, ts));
    measure(x0, x0 + REX * s, 745, sm(4.2, 5.4, ts));
    tag("T. REX (SUE): ~12 M", 150, 130, -0.02, pop(4.4, ts), 66);
    tag("SPINOSAURUS: ~14 M", 130, 1620, 0.015, pop(1.4, ts), 66);
  } },
  { shots: ["2"], draw(ts) {
    back(ts, 6);
    seesaw(540, 1060, 0.13 * pop(0.9, ts, 0.9), 34);
    tag("~9 TONNES", 50, 480, -0.03, pop(1.6, ts), 74);
    tag("~7 TONNES", 500, 330, 0.03, pop(3.2, ts), 74);
  } },
  { shots: ["3"], draw(ts) {
    half("pl-dam", 0, 760, ts, () => spino(560 - 14 * ts, 725 + step(ts), 44));
    half("pl-rung-thua", 760, 1920, ts, () => rex(520 + 14 * ts, 1290 + step(ts, 1), 44, { flip: 1 }));
    out.save(); out.fillStyle = "#fbf3df"; out.shadowColor = "rgba(40,20,10,.6)"; out.shadowBlur = 20; out.fillRect(-20, 746, 1120, 28); out.restore();
    tag("AFRICA", 60, 190, -0.03, pop(1.6, ts), 70);
    tag("NORTH AMERICA", 200, 1620, 0.02, pop(5.2, ts), 70);
    tag("25+ MILLION YEARS APART", 60, 760, -0.015, pop(3, ts), 62);
  } },
  { shots: ["kết"], draw(ts) {
    back(ts, 6);
    rays(540, 700, ts);
    shelf(1290, "#8a6a3c");
    rex(270, 1290 + step(ts), 38, { flip: 1 });
    spino(812, 1290 + step(ts, 2), 38);
  } },
];

start({ plates: PLATES, cuts: CUTS, scenes: SCENES, card: ["Into Deep Time", "LONGEST", "OR HEAVIEST?"] });
