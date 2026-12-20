// The paper-cut scenes of "The Biggest Prehistoric Monsters Ever Found". Wide frame: 1920x1080.
// The engine is giay/may.js; the layers are listed in anh.js. Sizes in a scene share one scale (pixels per meter) so the
// comparisons the narration makes (a bus, cars, a giraffe, an elephant, a person) hold on screen.
const PLATES = ["pl-bien", "pl-dam", "pl-permi", "pl-dong", "pl-rung-thua", "pl-nui", "pl-rung", "pl-dong-co", "pl-troi", "pl-dem"];
const CUTS = ["pg-dunk", "pg-ca-nho", "pg-dime", "pg-nguoi", "pg-archelon", "pc-xe", "pg-deino", "pg-hadro", "pc-chuoi", "pg-mosa", "pg-rua",
  "pc-xe-buyt", "pg-quetz-bay", "pg-quetz-dung", "pg-huou", "pc-may-bay", "pg-tran", "pg-ca", "pc-co", "pg-para", "pg-voi", "pc-cay",
  "pg-meg", "pg-ca-voi", "pc-rang", "pc-tay", "pg-livyatan", "pg-ca-voi-tam", "pg-argen-bay", "pg-argen-dung", "pg-giganto",
  "pg-duoi-uoi", "pg-mega", "pg-mega-dung", "pg-smilodon", "pg-ho"];
// which way the pieces face as generated, from the LEFT tables of the Shorts they come from: 1 means it faces left
const LEFT = { "pg-dunk": 1, "pg-ca-nho": 1, "pg-dime": 1, "pg-nguoi": 1, "pg-archelon": 1, "pc-xe": 1, "pg-deino": 1, "pg-hadro": 1,
  "pg-mosa": 0, "pg-rua": 1, "pc-xe-buyt": 0, "pg-quetz-bay": 0, "pg-quetz-dung": 0, "pg-huou": 0, "pc-may-bay": 0, "pg-tran": 1, "pg-ca": 1,
  "pg-para": 0, "pg-voi": 1, "pg-meg": 0, "pg-ca-voi": 0, "pg-livyatan": 1, "pg-ca-voi-tam": 0, "pg-argen-bay": 0, "pg-argen-dung": 0,
  "pg-giganto": 1, "pg-duoi-uoi": 1, "pg-mega": 0, "pg-mega-dung": 0, "pg-smilodon": 0, "pg-ho": 1 };
const FEET = 1010;

// the generated plates have a pale paper border: draw them enlarged so it falls outside the frame
const back = (name, t, total) => { out.save(); out.translate(960, 540); out.scale(1.16, 1.16); out.translate(-960, -540); plate(name, t, total, 0.5); out.restore(); };
const fade = (name, t, total, k) => { if (k <= 0) return; out.save(); out.globalAlpha = Math.min(1, k); back(name, t, total); out.restore(); };
// 1 once sentence `n` of the shot has begun, popping in as it begins
const on = (n, line, v, d = 0.3) => (line > n ? 1 : line === n ? pop(d, v) : 0);
// the width that makes a layer `px` tall
const W = (name, px) => (px * L[name].w) / L[name].h;
// draw a piece facing right (dir 1) or left (dir -1)
const face = (name, x, y, w, dir, o = {}) => P(name, x, y, w, { ...o, flip: (dir < 0 ? 1 : 0) !== LEFT[name] ? 1 : 0 });
const swim = (name, x, y, w, t, dir = 1, n = 0) => face(name, x, y + 18 * Math.sin(t * 1.6 + n), w, dir, { rot: 0.04 * Math.sin(t * 1.6 + n + 1), shadow: 0 });
const walk = (name, x, y, w, t, dir = 1, n = 0) => face(name, x, y + 5 * Math.sin(t * 5 + n), w, dir, { rot: 0.012 * Math.sin(t * 5 + n) });
const fly = (name, x, y, w, t, dir = 1, n = 0) => face(name, x, y + 26 * Math.sin(t * 1.1 + n), w, dir, { rot: 0.05 * Math.sin(t * 1.1 + n), shadow: 0 });
// a position that runs from a to b between seconds s0 and s1
const run = (a, b, t, s0, s1) => a + (b - a) * sm(s0, s1, t);
const era = (text, k) => tag(text, 70, 90, -0.01, k, 40);
const flash = (k) => { if (k <= 0) return; out.save(); out.globalAlpha = Math.min(1, k); out.fillStyle = "#fffbe8"; out.fillRect(0, 0, OW, OH); out.restore(); };
function card(x, y, w, h, k) {
  if (k <= 0) return;
  out.save(); out.translate(x, y); out.scale(k, k);
  out.shadowColor = "rgba(40,20,10,.5)"; out.shadowBlur = 18; out.shadowOffsetY = 10;
  out.fillStyle = "#fbf3df"; out.fillRect(-w / 2, -h / 2, w, h);
  out.shadowColor = "transparent"; out.lineWidth = 6; out.strokeStyle = "#2a1608"; out.strokeRect(-w / 2, -h / 2, w, h);
  out.restore();
}
function cross(x, y, r, k) {
  if (k <= 0) return;
  out.save(); out.strokeStyle = "#c8402f"; out.lineWidth = 20; out.lineCap = "round"; out.translate(x, y); out.scale(k, k);
  out.beginPath(); out.moveTo(-r, -r * 0.6); out.lineTo(r, r * 0.6); out.moveTo(r, -r * 0.6); out.lineTo(-r, r * 0.6); out.stroke();
  out.restore();
}
// a paper measuring strip `px` long that grows in with k, ticked every `step` pixels
function strip(x, y, px, k, color = "#e8b34a", step = 100) {
  if (k <= 0) return;
  const len = px * Math.min(1, k);
  out.save();
  out.shadowColor = "rgba(40,20,10,.5)"; out.shadowBlur = 14; out.shadowOffsetY = 8;
  out.fillStyle = color; out.fillRect(x, y - 22, len, 44);
  out.shadowColor = "transparent"; out.lineWidth = 5; out.strokeStyle = "#2a1608"; out.strokeRect(x, y - 22, len, 44);
  out.lineWidth = 4; for (let d = step; d < len; d += step) { out.beginPath(); out.moveTo(x + d, y - 22); out.lineTo(x + d, y - 4); out.stroke(); }
  out.restore();
}
function link(x0, y0, x1, y1, k) {
  if (k <= 0) return;
  out.save(); out.globalAlpha = Math.min(1, k); out.strokeStyle = "#f6c453"; out.lineWidth = 9; out.setLineDash([20, 16]);
  out.beginPath(); out.moveTo(x0, y0); out.quadraticCurveTo((x0 + x1) / 2, Math.min(y0, y1) - 160, x1, y1); out.stroke(); out.restore();
}
function bubbles(t, n = 10) {
  for (let i = 0; i < n; i++) {
    const k = (t * 0.25 + rnd(i, 5)) % 1;
    out.save(); out.globalAlpha = 0.6 * (1 - k); out.strokeStyle = "#dff3f5"; out.lineWidth = 4;
    out.beginPath(); out.arc(100 + rnd(i, 6) * 1720, 1080 - 1000 * k, 7 + 9 * rnd(i, 7), 0, 7); out.stroke(); out.restore();
  }
}
// rising warm air, drawn as wavy lines drifting up
function thermals(t) {
  out.save(); out.strokeStyle = "rgba(255,240,200,.55)"; out.lineWidth = 6; out.lineCap = "round";
  for (let i = 0; i < 7; i++) {
    const x = 200 + i * 250, y0 = 1100 - ((t * 120 + i * 140) % 700);
    out.beginPath(); for (let s = 0; s <= 160; s += 10) out.lineTo(x + 18 * Math.sin((s + t * 90) / 26), y0 - s); out.stroke();
  }
  out.restore();
}
// the land giants walking in a line, for the opening and the ending
const PARADE = [["pg-dime", 300], ["pg-deino", 520], ["pg-para", 330], ["pg-mega", 330], ["pg-smilodon", 230], ["pg-giganto", 170]];
function parade(t, y = FEET, k = 1) {
  if (k <= 0) return;
  let x = ((t * 90) % 2900) - 700;
  PARADE.forEach(([name, w], n) => { const ww = w * Math.min(1, k); walk(name, x, y, ww, t, 1, n); x -= w + 90; });
  x = ((t * 90) % 2900) + 2200 - 700;
  PARADE.forEach(([name, w], n) => { const ww = w * Math.min(1, k); walk(name, x, y, ww, t, 1, n); x -= w + 90; });
}

const SCENES = [
  { shots: ["h1", "h2"], draw(ts, i, u, line, v) {
    if (i === 0 && line === 0) {
      back("pl-bien", ts, 20); bubbles(ts);
      // 80 px per meter so a 15 m shark and a 12 m bus both fit the frame
      P("pc-xe-buyt", 960, 1075, 960, { shadow: 0 });
      swim("pg-meg", run(2500, 980, v, 0, 2.5), 540, 1200, ts, -1);
      tag("LONGER THAN A SCHOOL BUS", 560, 150, -0.02, pop(1.2, v), 48);
    } else if (i === 0 && line === 1) {
      back("pl-dam", ts, 20);
      [520, 960, 1400].forEach((x, n) => P("pc-xe", x, 1060, 430 * pop(0.5 + n * 0.35, v)));
      face("pg-tran", run(-800, 960, v, 0, 1.6), 860, 1290, 1, { rot: 0.01 * Math.sin(ts * 3) });
      tag("AS LONG AS 3 CARS", 620, 150, -0.02, pop(1.2, v), 48);
    } else if (i === 0) {
      back("pl-nui", ts, 20);
      fly("pg-argen-bay", run(-500, 900, v, 0, 2.2), 420, 700, ts);
      P("pg-nguoi", 1500, FEET, W("pg-nguoi", 175) * pop(1.2, v), { flip: 1 - LEFT["pg-nguoi"] });
      tag("AS HEAVY AS A GROWN MAN", 560, 150, -0.02, pop(1.6, v), 48);
    } else {
      back("pl-troi", ts, 30);
      ground("#6b4a2b", FEET - 10);
      parade(ts);
      tag("ALL REAL", 760, 200, -0.02, on(0, line, v), 76);
      tag("WE HAVE THEIR FOSSILS", 640, 360, 0.02, on(1, line, v), 52);
      tag("14 GIANTS · OLDEST FIRST", 560, 520, -0.02, on(2, line, v, 1.5), 54);
    }
  } },
  { shots: ["du1", "du2", "du3"], draw(ts, i, u, line, v) {
    back("pl-bien", ts, 40); bubbles(ts);
    if (i < 2) {
      const x = 960 + 520 * Math.sin(ts * 0.22);
      const dir = Math.cos(ts * 0.22) >= 0 ? 1 : -1;
      swim("pg-dunk", x, 640, 900, ts, dir);
      for (let n = 0; n < 5; n++) swim("pg-ca-nho", ((x + 700 + n * 190 + ts * 260) % 2300) - 200, 820 + 50 * (n % 2), 150, ts, 1, n);
      if (i === 0) { era("~360 MILLION YEARS AGO", on(0, line, v)); tag("NO DINOSAURS YET", 700, 220, -0.02, on(0, line, v, 2), 54); tag("FIRST GIANT: IN THE SEA", 640, 360, 0.02, on(1, line, v), 50); }
      if (i === 1) { tag("DUNKLEOSTEUS", 700, 200, -0.02, on(0, line, v), 76); tag("BONY ARMOUR", 220, 900, 0.02, on(1, line, v), 48); tag("BLADES OF BONE, NO TEETH", 1060, 900, -0.02, on(2, line, v), 46); }
    } else {
      // 150 px per meter: the old 10 m figure against the typical adult of the new studies
      strip(210, 330, 1500, on(0, line, v, 0.2), "#d9c7a0", 150);
      tag("OLD BOOKS: UP TO 10 M", 210, 240, -0.02, on(0, line, v, 0.4), 42);
      cross(960, 330, 140, line >= 1 ? pop(0.2, line === 1 ? v : 9) : 0);
      strip(210, 780, 525, on(1, line, v, 0.6), "#e8b34a", 150);
      swim("pg-dunk", 472, 700, 525, ts, 1);
      tag("TYPICAL ADULT ~3.5 M", 800, 780, 0.02, on(1, line, v, 1.2), 46);
      tag("SHORTER, BUT BULKIER", 800, 900, -0.02, on(1, line, v, 3), 42);
    }
  } },
  { shots: ["di1", "di2", "di3"], draw(ts, i, u, line, v) {
    back("pl-permi", ts, 40);
    const x = i === 0 ? run(-500, 760, u, 0, 6) : 760;
    walk("pg-dime", x, FEET, 820, ts, 1);
    if (i === 0) { era("~280 MILLION YEARS AGO", on(0, line, v)); tag("A SAIL ON ITS BACK", 1100, 260, -0.02, on(1, line, v), 52); }
    if (i === 1) {
      tag("DIMETRODON", 1150, 170, -0.02, on(0, line, v), 70);
      tag("NOT A DINOSAUR", 1180, 310, 0.02, on(0, line, v, 1.8), 48);
      tag("ON THE MAMMAL BRANCH", 1120, 440, -0.02, on(1, line, v), 46);
      const k = on(2, line, v);
      P("pg-nguoi", 1560, FEET, W("pg-nguoi", 330) * k, { flip: 1 - LEFT["pg-nguoi"] ? 1 : 0 });
      link(1000, 640, 1480, 700, k);
      tag("YOUR DISTANT RELATIVE", 1180, 560, 0.02, on(2, line, v, 1.4), 44);
    }
    if (i === 2) {
      ring(760, 600, 230, on(0, line, v, 0.4));
      tag("SAIL: WHAT FOR? STILL ARGUED", 1060, 180, -0.02, on(0, line, v, 1.2), 44);
      tag("NAME: TWO MEASURES OF TEETH", 1060, 320, 0.02, on(1, line, v), 44);
      tag("GONE 30+ MILLION YEARS", 1060, 460, -0.02, on(2, line, v), 44);
      tag("BEFORE THE FIRST DINOSAURS", 1100, 580, 0.02, on(2, line, v, 1.2), 44);
    }
  } },
  { shots: ["ar1", "ar2"], draw(ts, i, u, line, v) {
    back("pl-bien", ts, 30); bubbles(ts, 8);
    // 200 px per meter: flippers about 4 m across, a car about 4.3 m long
    const x = i === 0 ? run(2400, 960, u, 0, 5) : 960;
    swim("pg-archelon", x, 620, 800, ts, -1);
    if (i === 0) { era("~75 MILLION YEARS AGO", on(0, line, v)); tag("A SEA SPLITS NORTH AMERICA", 560, 200, -0.02, on(0, line, v, 2), 46); tag("BIGGEST SEA TURTLE EVER FOUND", 540, 860, 0.02, on(1, line, v), 46); }
    if (i === 1) {
      P("pc-xe", 960, 1000, 860 * on(0, line, v, 1), { shadow: 0 });
      tag("FLIPPERS ~4 M ≈ A CAR", 120, 200, -0.02, on(0, line, v, 1.4), 48);
      tag("LEATHERY SHELL", 1300, 200, 0.02, on(1, line, v), 46);
      tag("FOUND IN SOUTH DAKOTA", 1180, 340, -0.02, on(2, line, v), 44);
    }
  } },
  { shots: ["de1", "de2", "de3"], draw(ts, i, u, line, v) {
    back("pl-dam", ts, 40);
    walk("pg-hadro", i === 0 ? run(2200, 1500, u, 0, 6) : 1500, 650, 300, ts * 0.6, -1);
    // 100 px per meter: up to about 10 m, two cars of about 4.3 m
    const lunge = i === 1 && line === 2 ? 120 * Math.sin(Math.PI * sm(0, 1.4, v)) : 0;
    face("pg-deino", 860 + lunge, 930 + 6 * Math.sin(ts * 0.9), 1000, 1, { rot: 0.01 * Math.sin(ts * 0.9) });
    P("pc-co", 1820, 1080, 360);
    if (i === 0) { era("75–82 MILLION YEARS AGO", on(1, line, v)); tag("A CROCODILE THAT ATE DINOSAURS", 380, 200, -0.02, on(0, line, v), 48); tag("DEINOSUCHUS", 560, 340, 0.02, on(1, line, v), 64); }
    if (i === 1) {
      [645, 1075].forEach((cx, n) => P("pc-xe", cx, 1078, 430 * on(0, line, v, 0.8 + n * 0.4), { shadow: 0 }));
      tag("UP TO ~10 M", 240, 200, -0.02, on(0, line, v), 56);
      const k = on(1, line, v); card(1500, 330, 420, 300, k); P("pc-chuoi", 1500, 440, 300 * k, { shadow: 0 });
      tag("TEETH THE SIZE OF BANANAS", 1080, 560, 0.02, on(1, line, v, 1), 40);
      tag("BITE MARKS ON DINOSAUR BONES", 240, 330, 0.02, on(2, line, v), 42);
    }
    if (i === 2) tag("AN ALLIGATOR RELATIVE, NOT A DINOSAUR", 300, 200, -0.02, on(0, line, v), 46);
  } },
  { shots: ["mo1", "mo2"], draw(ts, i, u, line, v) {
    back("pl-bien", ts, 30); bubbles(ts);
    // 100 px per meter: a school bus of about 12 m
    const x = i === 0 ? run(2600, 960, u, 0, 4) : 960 + 120 * Math.sin(ts * 0.4);
    swim("pg-mosa", x, 560, 1200, ts, -1);
    if (i === 0) { P("pc-xe-buyt", 960, 1075, 1200 * on(1, line, v, 0.5), { shadow: 0 }); tag("MOSASAURUS", 120, 110, -0.02, on(0, line, v, 1.2), 64); tag("≈ A SCHOOL BUS, MAYBE LONGER", 1060, 110, 0.02, on(1, line, v, 1.2), 42); }
    if (i === 1) {
      tag("A SEA LIZARD, NOT A DINOSAUR", 520, 170, -0.02, on(0, line, v), 48);
      swim("pg-rua", run(-300, 380, v, 0, 2) * (line === 1 ? 1 : 0) + (line > 1 ? 380 : 0), 900, 300 * on(1, line, v), ts, 1, 2);
      for (let n = 0; n < 3; n++) swim("pg-ca-nho", 1500 + n * 140, 880 + 40 * n, 130 * on(1, line, v, 0.4 + n * 0.2), ts, -1, n);
      tag("STOMACHS: FISH + SEA TURTLES", 560, 300, 0.02, on(1, line, v, 1), 44);
      tag("BABIES BORN AT SEA", 1180, 430, -0.02, on(2, line, v), 46);
    }
  } },
  { shots: ["qu1", "qu2"], draw(ts, i, u, line, v) {
    back("pl-dong", ts, 30);
    if (i === 0 && line < 2) {
      // 100 px per meter: wings about 10 m, a small plane about 11 m
      fly("pg-quetz-bay", run(-700, 820, u, 0, 4), 580, 1000, ts);
      P("pc-may-bay", 1350, 980, 1100 * on(1, line, v, 0.8), { shadow: 0 });
      tag("QUETZALCOATLUS · A PTEROSAUR", 520, 140, -0.02, on(0, line, v), 52);
      tag("WINGS ~10 M ≈ A SMALL PLANE", 120, 760, 0.02, on(1, line, v, 1), 44);
    } else {
      // 90 px per meter: with its neck raised about as tall as a giraffe (about 5 m)
      const k = i === 0 ? pop(0.2, v) : 1;
      const hop = i === 1 && line === 1 ? sm(0.5, 2.5, v) : 0;
      if (hop <= 0.6) walk("pg-quetz-dung", i === 1 && line === 0 ? run(700, 900, v, 0, 4) : 900, FEET - 520 * hop, W("pg-quetz-dung", 450) * k, ts * 0.6);
      if (hop > 0.6) fly("pg-quetz-bay", 900 + 600 * sm(0.6, 1, hop), FEET - 520 * hop - 120, 900, ts);
      P("pg-huou", 1450, FEET, W("pg-huou", 450) * (i === 0 ? pop(0.6, v) : 1));
      if (i === 0) tag("AS TALL AS A GIRAFFE", 300, 200, -0.02, pop(1, v), 52);
      if (i === 1) { tag("HUNTED LIKE A GIANT STORK?", 260, 200, -0.02, on(0, line, v), 48); tag("TAKE-OFF: ARMS? OR LEGS?", 260, 340, 0.02, on(1, line, v), 48); }
    }
  } },
  { shots: ["ex1"], draw(ts, i, u, line, v) {
    const dark = sm(0.3, 2.5, u) * (1 - sm(0, 2, line === 2 ? v : 0));
    out.save(); jolt(line === 0 ? 5 * (1 - sm(0.5, 3, v)) : 0);
    back("pl-troi", ts, 14);
    fade("pl-dem", ts, 14, dark);
    const gone = line >= 1 ? sm(0, 3, line === 1 ? v : 9) : 0;
    out.save(); out.globalAlpha = 1 - gone; fly("pg-quetz-bay", 1300 - 30 * ts, 520, 620, ts, -1); out.restore();
    out.restore();
    if (line === 0) flash(1 - sm(0, 0.6, v));
    if (gone) { out.save(); out.globalAlpha = gone; back("pl-dem", ts, 14); out.restore(); }
    if (line === 2) { fade("pl-troi", ts, 14, sm(0, 2, v)); rays(960, 300, ts); }
    tag("66 MILLION YEARS AGO", 560, 200, -0.02, on(0, line, v), 60);
    tag("NON-BIRD DINOSAURS DIE OUT", 520, 360, 0.02, on(1, line, v, 1.5), 50);
    tag("NEW GIANTS ARE COMING", 600, 520, -0.02, on(2, line, v, 1.2), 50);
  } },
  { shots: ["ti1", "ti2"], draw(ts, i, u, line, v) {
    back("pl-dam", ts, 30);
    // 100 px per meter: about 12.8 m, three cars of about 4.3 m
    face("pg-tran", i === 0 ? run(-700, 960, u, 0, 4) : 960 + 60 * Math.sin(ts * 0.5), 880, 1290, 1, { rot: 0.01 * Math.sin(ts * 2.4) });
    P("pc-co", 120, 1080, 380); P("pc-co", 1820, 1080, 360);
    if (i === 0) {
      [535, 965, 1395].forEach((x, n) => P("pc-xe", x, 1078, 430 * on(1, line, v, 0.6 + n * 0.35), { shadow: 0 }));
      era("~60 MILLION YEARS AGO", on(0, line, v)); tag("TITANOBOA · COLOMBIA", 640, 200, -0.02, on(0, line, v, 1.5), 56);
      tag("~3 CARS LONG", 760, 340, 0.02, on(1, line, v, 1.5), 50); tag("~1 TONNE ≈ A SMALL CAR", 680, 480, -0.02, on(2, line, v), 48);
    }
    if (i === 1) {
      swim("pg-ca", run(2200, 1300, v, 0, 3) * (line === 0 ? 1 : 0) + (line > 0 ? 1300 : 0), 720, 340, ts, -1);
      tag("PROBABLY ATE FISH", 300, 200, -0.02, on(0, line, v), 52);
      tag("NEEDED HOTTER TROPICS? DEBATED", 300, 340, 0.02, on(1, line, v), 44);
    }
  } },
  { shots: ["pa1", "pa2"], draw(ts, i, u, line, v) {
    back("pl-rung-thua", ts, 30);
    P("pc-cay", 220, FEET + 20, 460);
    // about 110 px per meter: almost 5 m at the shoulder, an elephant beside it
    const x = i === 0 ? run(2300, 900, u, 0, 5) : 760;
    walk("pg-para", x, FEET, W("pg-para", 700), ts * 0.7, i === 0 ? -1 : -1);
    if (i === 0) {
      walk("pg-voi", 1480, FEET, W("pg-voi", 360) * on(2, line, v, 0.8), ts * 0.7, -1, 3);
      era("~30 MILLION YEARS AGO · ASIA TO EUROPE", on(0, line, v)); tag("PARACERATHERIUM", 1000, 200, -0.02, on(0, line, v, 1.8), 56);
      tag("A RHINO WITH NO HORN", 1050, 340, 0.02, on(1, line, v), 48); tag("SHOULDER ~5 M", 1200, 480, -0.02, on(2, line, v), 50);
    }
    if (i === 1) {
      tag("ATE HIGH LEAVES", 1150, 200, -0.02, on(0, line, v), 52);
      tag("15–20 TONNES ≈ 3 ELEPHANTS", 1000, 360, 0.02, on(1, line, v), 46);
      [1250, 1470, 1690].forEach((ex, n) => walk("pg-voi", ex, 640, 190 * on(1, line, v, 1 + n * 0.4), ts, -1, n));
      tag("NOT 30 TONNES", 1200, 760, -0.02, on(1, line, v, 3), 42);
    }
  } },
  { shots: ["me1"], draw(ts, i, u, line, v) {
    back("pl-bien", ts, 16); bubbles(ts);
    // 80 px per meter: past 15 m, a bus of about 12 m
    swim("pg-meg", run(2600, 900, u, 0, 4), 540, 1200, ts, -1);
    P("pc-xe-buyt", 900, 1075, 960 * on(1, line, v, 0.8), { shadow: 0 });
    tag("MEGALODON", 700, 140, -0.02, on(0, line, v), 70);
    tag("PAST 15 M?", 60, 640, 0.02, on(1, line, v, 1.2), 46);
    const k = on(2, line, v); card(1690, 820, 420, 360, k);
    P("pc-tay", 1600, 960, 170 * k, { shadow: 0 }); P("pc-rang", 1790, 960, 130 * k, { shadow: 0 });
    tag("TOOTH ≈ YOUR HAND", 1380, 590, -0.02, on(2, line, v, 0.8), 40);
  } },
  { shots: ["li1", "li2"], draw(ts, i, u, line, v) {
    back("pl-bien", ts, 30); bubbles(ts);
    // the whale and Livyatan behind it drift left slowly, so both stay in the frame for the whole scene
    const wx = 1100 - 30 * ts;
    swim("pg-ca-voi-tam", wx, 520, 900, ts, -1, 1);
    swim("pg-livyatan", wx + 820, 660, 1000, ts, -1);
    if (i === 0) {
      era("~9 MILLION YEARS AGO · PERU", on(0, line, v)); tag("LIVYATAN · HEAD ~3 M", 560, 200, -0.02, on(0, line, v, 2.5), 50);
      // a 30 cm school ruler against a tooth over 36 cm, 20 px per centimeter
      const k = on(1, line, v);
      card(960, 880, 1000, 300, k);
      strip(560, 830, 600, k, "#f2d36b", 20); strip(560, 930, 720, on(1, line, v, 1.2), "#fbf3df", 40);
      if (k) { tag("RULER 30 CM", 1200, 830, 0, k, 30); tag("TOOTH 36+ CM", 1300, 930, 0, on(1, line, v, 1.6), 30); }
    }
    if (i === 1) { tag("TEETH IN BOTH JAWS", 300, 200, -0.02, on(0, line, v), 50); tag("HUNTED OTHER WHALES?", 360, 340, 0.02, on(0, line, v, 2.5), 46); tag("NAMED FOR MOBY-DICK'S AUTHOR", 300, 880, -0.02, on(1, line, v), 46); }
  } },
  { shots: ["ag1", "ag2"], draw(ts, i, u, line, v) {
    back("pl-nui", ts, 30);
    if (i === 0) {
      // 100 px per meter: wings about 7 m, a car about 4.3 m
      fly("pg-argen-bay", 960 + 380 * Math.sin(ts * 0.3), 430, 700, ts, Math.cos(ts * 0.3) >= 0 ? 1 : -1);
      P("pg-nguoi", 1600, FEET, W("pg-nguoi", 175) * on(1, line, v, 0.6), { flip: 1 - LEFT["pg-nguoi"] ? 1 : 0 });
      P("pc-xe", 600, FEET + 20, 430 * on(2, line, v, 1), { shadow: 0 });
      era("~6 MILLION YEARS AGO · ARGENTINA", on(0, line, v)); tag("ARGENTAVIS", 700, 180, -0.02, on(0, line, v, 1.8), 64);
      tag("≈ A GROWN MAN'S WEIGHT", 1200, 640, 0.02, on(1, line, v), 42); tag("WINGS ~7 M > A CAR", 260, 760, -0.02, on(2, line, v), 46);
    } else if (line === 0) {
      thermals(ts);
      fly("pg-argen-bay", 960 + 300 * Math.sin(ts * 0.5), 560 - 160 * sm(0, 4, v), 620, ts, Math.cos(ts * 0.5) >= 0 ? 1 : -1);
      tag("SOARED ON RISING WARM AIR", 520, 140, -0.02, pop(0.3, v), 50);
    } else {
      out.fillStyle = "#8a6a44"; out.beginPath(); out.moveTo(0, 700); out.lineTo(1920, 1040); out.lineTo(1920, 1080); out.lineTo(0, 1080); out.fill();
      const p = sm(0.3, 3, v), x = 200 + 1300 * p;
      if (p < 0.75) walk("pg-argen-dung", x, 700 + 340 * (x / 1920) + 20, W("pg-argen-dung", 220), ts * 2.5);
      else fly("pg-argen-bay", x, 600 - 300 * sm(0.75, 1, p), 620, ts);
      tag("TAKE-OFF: RUN DOWNHILL", 1000, 200, -0.02, pop(0.3, v), 48); tag("OR JUMP FROM A PERCH", 1050, 340, 0.02, pop(1.6, v), 44);
    }
  } },
  { shots: ["gi1", "gi2", "gi3"], draw(ts, i, u, line, v) {
    back("pl-rung", ts, 40);
    // 110 px per meter: about 3 m tall against a person of about 1.75 m
    const gone = i === 2 ? sm(0.5, 4, u) : 0;
    walk("pg-giganto", 760, FEET, W("pg-giganto", 330), ts * 0.5, 1, 0);
    if (i === 0) {
      P("pg-nguoi", 1120, FEET, W("pg-nguoi", 193) * on(1, line, v, 0.6), { flip: LEFT["pg-nguoi"] ? 0 : 1 });
      tag("ASIA", 120, 200, -0.02, on(0, line, v), 52); tag("GIGANTOPITHECUS · ~3 M TALL", 300, 330, 0.02, on(1, line, v), 46); tag("SKELETON: NEVER FOUND", 1180, 200, -0.02, on(2, line, v), 46);
    }
    if (i === 1) {
      tag("4 JAWS + ~2,000 TEETH", 1080, 180, -0.02, on(0, line, v), 48);
      tag("FIRST TOOTH: A HONG KONG MEDICINE SHOP", 900, 320, 0.02, on(1, line, v), 40);
      const k = on(2, line, v);
      walk("pg-duoi-uoi", 1560, FEET, W("pg-duoi-uoi", 200) * k, ts * 0.5, -1, 2);
      link(920, 640, 1480, 800, k);
      tag("CLOSEST LIVING RELATIVE: ORANGUTAN", 920, 470, -0.02, on(2, line, v, 1.5), 40);
    }
    if (i === 2) { night(`rgb(${255 - 120 * gone},${255 - 110 * gone},${255 - 60 * gone})`); tag("FORESTS CHANGED", 1100, 200, -0.02, pop(0.4, u), 48); tag("GONE ~250,000 YEARS AGO", 1000, 340, 0.02, pop(2, u), 46); }
  } },
  { shots: ["mg1", "mg2"], draw(ts, i, u, line, v) {
    back("pl-dong-co", ts, 30);
    // 100 px per meter: about 6 m long, an elephant of similar weight beside it
    const reared = i === 0 && line === 2;
    if (reared) walk("pg-mega-dung", 700, FEET, W("pg-mega-dung", 460), ts * 0.4);
    else walk("pg-mega", i === 0 && line === 0 ? run(-400, 700, v, 0, 3) : 700, FEET, 600, ts * 0.6);
    if (i === 0) {
      walk("pg-voi", 1450, FEET, W("pg-voi", 320) * on(0, line, v, 1.6), ts * 0.6, -1, 2);
      tag("≈ AS HEAVY AS AN ELEPHANT", 1000, 200, -0.02, on(0, line, v, 2), 46);
      tag("MEGATHERIUM · ~6 M LONG", 260, 200, 0.02, on(1, line, v), 46); tag("HUGE CLAWS", 260, 330, -0.02, on(1, line, v, 2), 46);
      tag("REARED UP FOR LEAVES?", 1060, 340, 0.02, on(2, line, v), 46);
    }
    if (i === 1) {
      tag("DARWIN · ARGENTINA · 1832", 1000, 200, -0.02, on(0, line, v), 50);
      P("pg-nguoi", 1450, FEET, W("pg-nguoi", 175) * on(1, line, v, 1), { flip: LEFT["pg-nguoi"] ? 0 : 1 });
      tag("GONE ~12,000 YEARS AGO", 1000, 340, 0.02, on(1, line, v), 46); tag("PEOPLE MET IT", 1150, 470, -0.02, on(1, line, v, 2.5), 46);
    }
  } },
  { shots: ["sm1", "sm2"], draw(ts, i, u, line, v) {
    back("pl-dong-co", ts, 30);
    if (i === 0) {
      walk("pg-smilodon", run(-400, 700, u, 0, 3), FEET, 560, ts);
      const k = on(0, line, v, 1.8);
      card(1450, 560, 520, 420, k); P("pg-ho", 1450, 720, 400 * k, { shadow: 0, flip: LEFT["pg-ho"] ? 0 : 1 }); cross(1450, 560, 170, on(0, line, v, 2.8));
      tag("NOT A TIGER", 1260, 250, -0.02, on(0, line, v, 2.4), 52);
      tag("FANGS ~18 CM", 200, 200, 0.02, on(1, line, v), 52);
      tag("ITS OWN BRANCH OF THE CAT FAMILY", 200, 330, -0.02, on(2, line, v), 42);
    } else {
      out.save(); out.fillStyle = "#1b1410"; out.beginPath(); out.ellipse(1250, 1000, 560, 90, 0, 0, 7); out.fill(); out.restore();
      for (let n = 0; n < 4; n++) { const k = (ts * 0.3 + n * 0.25) % 1; out.save(); out.globalAlpha = 0.6 * (1 - k); out.strokeStyle = "#5a4a3a"; out.lineWidth = 5; out.beginPath(); out.arc(900 + n * 230, 990, 10 + 20 * k, Math.PI, 0); out.stroke(); out.restore(); }
      walk("pg-smilodon", 560, FEET, 560, ts * 0.4);
      tag("LA BREA TAR PITS · LOS ANGELES", 900, 200, -0.02, on(0, line, v), 44);
      tag("2,000+ SKULLS", 1100, 340, 0.02, on(0, line, v, 2.5), 52);
      tag("GONE ~10,000 YEARS AGO", 1000, 480, -0.02, on(1, line, v), 46);
      if (line === 1) night(`rgb(255,${255 - 40 * sm(1, 4, v)},${255 - 90 * sm(1, 4, v)})`);
    }
  } },
  { shots: ["en1", "en2"], draw(ts, i, u, line, v) {
    back("pl-troi", ts, 30);
    ground("#6b4a2b", FEET - 10);
    parade(ts);
    if (i === 0) { tag("14 GIANTS", 760, 180, -0.02, on(0, line, v), 76); tag("360 MILLION YEARS", 700, 330, 0.02, on(0, line, v, 1.5), 56); }
    if (i === 1) { tag("BONES, TEETH, LUCKY FOSSILS", 520, 200, -0.02, on(0, line, v), 52); tag("NEW FOSSILS CHANGE THE NUMBERS", 480, 350, 0.02, on(1, line, v), 50); }
  } },
  { shots: ["kết"], draw(ts) {
    back("pl-troi", ts, 14);
    rays(960, 400, ts);
    ground("#6b4a2b", FEET - 10);
    parade(ts);
    sparkles(960, 400, 800, ts, 12);
  } },
];

start({ plates: PLATES, cuts: CUTS, scenes: SCENES, card: ["The Biggest", "PREHISTORIC MONSTERS", "EVER FOUND"] });
