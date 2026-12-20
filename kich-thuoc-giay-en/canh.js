// The paper-cut scenes of the size comparison. Wide frame: 1920x1080. The engine is giay/may.js; the layers are in anh.js.
// Every animal shot shares one layout: a person and a school bus stand at the left on a ruler marked in meters, and the
// animal comes in beside them at the same scale. The scale is chosen per animal so it fits the frame, and it eases from the
// last animal's scale, so the camera seems to pull back as the animals grow.
const PLATES = ["pl-bien", "pl-dong-co", "pl-troi"];
const CUTS = ["pg-nguoi", "pc-xe-buyt", "pc-xe", "pg-meganeura", "pg-arthro", "pg-smilodon", "pg-giganto", "pg-dime", "pg-dunk",
  "pg-archelon", "pg-para", "pg-voi", "pg-mega", "pg-argen-bay", "pg-deino", "pg-quetz-bay", "pg-quetz-dung", "pg-huou", "pc-may-bay",
  "pg-trex", "pg-tran", "pg-spino", "pg-mosa", "pg-livyatan", "pg-meg", "pg-ichthyo", "pg-argentino", "pg-ca-voi-xanh"];
// which way the pieces face as generated: 1 means it faces left
const LEFT = { "pg-nguoi": 1, "pc-xe-buyt": 0, "pc-xe": 1, "pg-meganeura": 0, "pg-arthro": 1, "pg-smilodon": 0, "pg-giganto": 1,
  "pg-dime": 1, "pg-dunk": 1, "pg-archelon": 1, "pg-para": 0, "pg-voi": 1, "pg-mega": 0, "pg-argen-bay": 0, "pg-deino": 1,
  "pg-quetz-bay": 0, "pg-quetz-dung": 0, "pg-huou": 0, "pc-may-bay": 0, "pg-tran": 1, "pg-mosa": 0, "pg-livyatan": 1, "pg-meg": 0,
  "pg-trex": 1, "pg-spino": 1, "pg-ichthyo": 0, "pg-argentino": 1, "pg-ca-voi-xanh": 1 };
const FEET = 990;
const MAN = 1.75, BUS = 12;

const back = (name, t, total) => { out.save(); out.translate(960, 540); out.scale(1.16, 1.16); out.translate(-960, -540); plate(name, t, total, 0.5); out.restore(); };
const on = (n, line, v, d = 0.3) => (line > n ? 1 : line === n ? pop(d, v) : 0);
// the width that makes a layer `px` tall
const W = (name, px) => (px * L[name].w) / L[name].h;
const face = (name, x, y, w, dir, o = {}) => P(name, x, y, w, { ...o, flip: (dir < 0 ? 1 : 0) !== LEFT[name] ? 1 : 0 });
const run = (a, b, t, s0, s1) => a + (b - a) * sm(s0, s1, t);

// m: the size the layer's width (by "w") or height (by "h") stands for; how: walk, swim, fly or stand; y: where its feet or
// belly sit, as a share of the frame height, for animals off the ground
const A = [
  { shot: "meganeura", name: "pg-meganeura", m: 0.7, how: "fly", y: 0.55, sea: 0, title: "MEGANEURA", size: "WINGS ~70 CM" },
  { shot: "arthropleura", name: "pg-arthro", m: 2.2, how: "walk", title: "ARTHROPLEURA", size: "2+ M LONG" },
  { shot: "smilodon", name: "pg-smilodon", m: 1.9, how: "walk", title: "SMILODON", size: "~1.5 M BODY · UP TO ~280 KG" },
  { shot: "giganto", name: "pg-giganto", m: 3, by: "h", how: "stand", title: "GIGANTOPITHECUS", size: "~3 M TALL" },
  { shot: "dimetrodon", name: "pg-dime", m: 3, how: "walk", title: "DIMETRODON", size: "~3 M LONG" },
  { shot: "dunkleosteus", name: "pg-dunk", m: 3.5, how: "swim", y: 0.6, sea: 1, title: "DUNKLEOSTEUS", size: "~3.5 M LONG" },
  { shot: "archelon", name: "pg-archelon", m: 4.6, how: "swim", y: 0.6, sea: 1, title: "ARCHELON", size: "~4.6 M LONG" },
  { shot: "paraceratherium", name: "pg-para", m: 6.5, by: "h", how: "walk", title: "PARACERATHERIUM", size: "~4.8 M AT THE SHOULDER", buddy: ["pg-voi", 3.2, "h"] },
  { shot: "megatherium", name: "pg-mega", m: 6, how: "walk", title: "MEGATHERIUM", size: "~6 M LONG" },
  { shot: "argentavis", name: "pg-argen-bay", m: 7, how: "fly", y: 0.45, title: "ARGENTAVIS", size: "WINGS ~7 M" },
  { shot: "deinosuchus", name: "pg-deino", m: 10, how: "walk", title: "DEINOSUCHUS", size: "UP TO ~10 M", buddy: ["pc-xe", 4.3, "w", 2] },
  { shot: "quetzalcoatlus", name: "pg-quetz-bay", m: 10, how: "fly", y: 0.5, title: "QUETZALCOATLUS", size: "WINGS ~10 M", buddy: ["pg-huou", 5, "h"] },
  { shot: "trex", name: "pg-trex", m: 12.3, how: "walk", title: "TYRANNOSAURUS REX", size: "~12 M · ~9 T" },
  { shot: "titanoboa", name: "pg-tran", m: 12.8, how: "walk", title: "TITANOBOA", size: "~13 M LONG", buddy: ["pc-xe", 4.3, "w", 3] },
  { shot: "spinosaurus", name: "pg-spino", m: 14, how: "walk", title: "SPINOSAURUS", size: "JUST UNDER 14 M" },
  { shot: "mosasaurus", name: "pg-mosa", m: 13, how: "swim", y: 0.6, sea: 1, title: "MOSASAURUS", size: "A BUS OR LONGER" },
  { shot: "livyatan", name: "pg-livyatan", m: 14.5, how: "swim", y: 0.62, sea: 1, title: "LIVYATAN", size: "HEAD ~3 M" },
  { shot: "megalodon", name: "pg-meg", m: 15.5, how: "swim", y: 0.6, sea: 1, title: "MEGALODON", size: "15+ M" },
  { shot: "ichthyosaur", name: "pg-ichthyo", m: 25, how: "swim", y: 0.62, sea: 1, title: "GIANT ICHTHYOSAURS", size: "~21–25 M" },
  { shot: "argentinosaurus", name: "pg-argentino", m: 33, how: "walk", title: "ARGENTINOSAURUS", size: "~30–35 M · 65–90 T" },
  { shot: "bluewhale", name: "pg-ca-voi-xanh", m: 30, how: "swim", y: 0.62, sea: 1, title: "BLUE WHALE", size: "~30 M · UP TO 190 T" },
];
// how many meters of the frame the animal's layer spans from side to side
const widthM = (a) => (a.by === "h" ? (a.m * L[a.name].w) / L[a.name].h : a.m);
// pixels per meter: a small animal fills the frame next to the person; from about 5 m the person, the bus and the animal
// stand side by side (by the animal's height too, for the tall ones drawn by height)
const fit = (a) => { const wm = widthM(a); return wm < 5 && a.m < 5 ? Math.min(300, 1300 / wm) : 1560 / (wm + BUS + 1); };
const OPEN = 90;
// eases from the scale of the shot before (the opening for the first animal) to this animal's
const scaleAt = (k, u) => { const from = k === 0 ? OPEN : fit(A[k - 1]); return from + (fit(A[k]) - from) * sm(0, 1.6, u); };
const LEFTX = 140;

// a paper ruler along the bottom, ticked so the marks never crowd: every 0.1, 0.5, 1, 2, 5 or 10 m
function ruler(s, k) {
  if (k <= 0) return;
  const step = [0.1, 0.5, 1, 2, 5, 10].find((d) => d * s >= 60);
  out.save();
  out.globalAlpha = Math.min(1, k);
  out.fillStyle = "#f2dca6"; out.fillRect(0, FEET + 6, OW, 64);
  out.lineWidth = 4; out.strokeStyle = "#2a1608"; out.strokeRect(-10, FEET + 6, OW + 20, 64);
  out.fillStyle = "#2a1608"; out.font = "700 26px Georgia"; out.textAlign = "center";
  for (let d = 0, n = 0; LEFTX + d * s < OW; d += step, n++) {
    const x = LEFTX + d * s;
    out.beginPath(); out.moveTo(x, FEET + 6); out.lineTo(x, FEET + (n % 2 ? 22 : 34)); out.stroke();
    if (n % 2 === 0) out.fillText(`${Math.round(d * 10) / 10} m`, x, FEET + 60);
  }
  out.restore();
}

// the person, then the bus when the bus and an animal `wm` meters wide still fit beside it; returns where the animal starts
function references(s, wm) {
  const man = W("pg-nguoi", MAN * s), bus = BUS * s;
  face("pg-nguoi", LEFTX + man / 2, FEET, man, 1);
  const x0 = LEFTX + man + 30;
  const k = 1 - sm(0, 200, x0 + bus + 40 + wm * s - (OW - 40));
  if (k > 0) P("pc-xe-buyt", x0 + bus / 2, FEET, bus, { alpha: k, shadow: 0 });
  return x0 + k * (bus + 40);
}

function animal(a, s, ts, u, x0) {
  const w = widthM(a) * s;
  const h = (w * L[a.name].h) / L[a.name].w;
  const x = run(OW + w / 2 + 40, x0 + w / 2, u, 0.2, 3.2);
  const moving = u < 3.2;
  const y = a.y ? OH * a.y + h / 2 : FEET;
  const bob = a.how === "swim" ? 14 * Math.sin(ts * 1.6) : a.how === "fly" ? 22 * Math.sin(ts * 1.1) : moving ? 5 * Math.sin(ts * 6) : 0;
  face(a.name, x, y + bob, w, -1, { rot: a.how === "walk" || a.how === "stand" ? 0 : 0.04 * Math.sin(ts * 1.3), shadow: a.sea ? 0 : 1 });
}

// a familiar thing set in front of the animal's nose end once the narration compares them
function buddy(a, s, x, k) {
  if (!a.buddy || k <= 0) return;
  const [name, m, by, n = 1] = a.buddy;
  const w = by === "h" ? W(name, m * s) : m * s;
  for (let i = 0; i < n; i++) P(name, x + w / 2 + i * w, FEET, w * Math.min(1, k), { alpha: 0.95, flip: LEFT[name] });
}

const animalScene = (k) => ({
  shots: [A[k].shot],
  draw(ts, i, u, line, v) {
    const a = A[k], s = scaleAt(k, u);
    back(a.sea ? "pl-bien" : a.how === "fly" ? "pl-troi" : "pl-dong-co", ts, 30);
    if (!a.sea) ground("#7a5a34", FEET);
    ruler(s, 1);
    const x0 = references(s, widthM(a));
    animal(a, s, ts, u, x0);
    if (a.buddy) buddy(a, s, x0, line >= 1 ? pop(0.4, line === 1 ? v : 9) : 0);
    tag(a.title, 70, 70, -0.015, pop(0.4, u), 60);
    tag(a.size, 70, 190, 0.015, pop(1.2, u), 46);
  },
});

const SCENES = [
  { shots: ["h1"], draw(ts, i, u, line, v) {
    back("pl-dong-co", ts, 20);
    ground("#7a5a34", FEET);
    const s = OPEN;
    ruler(s, sm(0, 1, u));
    references(s, 0);
    tag("SMALLEST → BIGGEST", 560, 160, -0.02, on(1, line, v), 70);
    tag("SIZES FROM FOSSILS", 640, 320, 0.02, on(2, line, v), 50);
  } },
  ...A.slice(0, 12).map((a, k) => animalScene(k)),
  { shots: ["midway"], draw(ts, i, u, line, v) {
    back("pl-dong-co", ts, 12);
    ground("#7a5a34", FEET);
    const s = fit(A[11]);
    ruler(s, 1);
    references(s, 0);
    tag("NOTHING LONGER THAN A BUS…", 380, 200, -0.02, on(0, line, v), 64);
    tag("…YET", 1200, 360, 0.03, on(1, line, v), 90);
  } },
  ...A.slice(12).map((a, k) => animalScene(k + 12)),
  { shots: ["en"], draw(ts, i, u, line, v) {
    back("pl-bien", ts, 20);
    const s = fit(A[A.length - 1]);
    ruler(s, 1);
    const x0 = references(s, 30);
    P("pg-ca-voi-xanh", x0 + 15 * s, OH * 0.6 + 6 * Math.sin(ts), 30 * s, { flip: 1 - LEFT["pg-ca-voi-xanh"], shadow: 0 });
    tag("21 GIANTS", 640, 160, -0.02, on(0, line, v), 80);
    tag("NEW FOSSILS CHANGE THE NUMBERS", 420, 320, 0.02, on(1, line, v), 48);
  } },
  { shots: ["kết"], draw(ts) {
    back("pl-dong-co", ts, 14);
    rays(960, 400, ts);
    ground("#7a5a34", FEET);
    sparkles(960, 400, 800, ts, 12);
  } },
];

start({ plates: PLATES, cuts: CUTS, scenes: SCENES, card: ["Prehistoric Animals", "SIZE COMPARISON", "SMALLEST TO BIGGEST"] });
