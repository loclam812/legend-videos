// The scenes of "Chuyện quán net chú Ba", "Chín giờ kém năm". The engine is giay/may.js; the layers are listed in
// anh.js. The first episode built to move: the boy has six poses, the camera (view in may.js) cuts between the room,
// two people and one face inside a scene, and a close-up puts the backdrop out of focus, which also hides that a plate
// is too small to be enlarged. No label is drawn: the wall clock, the screen's light and the ferry's lamp, all drawn by
// code, say what a label would. The last frame is the first again (the clock at five to nine, PC 6 dark) with the stool
// empty, so the Short loops.
const PLATES = ["pl-quan-net", "pl-ben-do"];
const CUTS = ["pg-chu-ba", "pg-chu-ba-mat", "pg-sang-dung", "pg-sang-may", "pg-sang-gian", "pg-sang-nguong", "pg-sang-lung", "pg-sang-mat-gian", "pg-sang-mat-hieu", "pc-ban-trong"];
// which way the generated pieces face, found by looking at them: 1 means the piece faces left as generated
const LEFT = { "chu-ba": 1, "chu-ba-mat": 1, "sang-dung": 1, "sang-gian": 1, "sang-nguong": 1, "sang-mat-gian": 1, "sang-mat-hieu": 1 };

const wide = (name, height) => (height * L[name].w) / L[name].h;
// a real-life piece facing `dir` (1 right, -1 left)
const face = (name, x, y, height, dir, opts = {}) => P(name, x, y, wide(name, height), { ...opts, flip: (LEFT[name.slice(3)] === 1) === (dir > 0) ? 1 : 0 });
const lineDur = (label, n) => window.CUT.find((c) => c.label === label).lines[n].dur;
const shotLen = (label) => { const c = window.CUT.find((cut) => cut.label === label); return c.lines.reduce((sum, l) => sum + l.dur, 0) + GAP + c.hold; };
const dim = (a) => { out.save(); out.fillStyle = `rgba(14,16,22,${a})`; out.fillRect(-OW, -OH, OW * 3, OH * 3); out.restore(); };
// whatever fn draws, out of focus: the backdrop behind a close-up
const soft = (px, fn) => { out.save(); out.filter = `blur(${px}px)`; fn(); out.restore(); };
// one step up and down, from `at`
const jump = (at, t, h = 70, d = 0.34) => (t < at || t > at + d ? 0 : -Math.sin((Math.PI * (t - at)) / d) * h);
// drawn enlarged: the plate came back on a sheet of paper with a pale border
const cafe = (ts) => {
  out.save(); out.translate(540, 960); out.scale(1.14, 1.14); out.translate(-540, -960); plate("pl-quan-net", ts, 9); out.restore();
  out.save(); out.fillStyle = "#16181c"; out.fillRect(-OW, 1500, OW * 3, OH); out.restore();
};

// the wall clock, drawn by code: `hour` as a decimal (8 + 55 / 60 is five to nine)
const CLOCK = [600, 775, 112];
function clock(hour) {
  const [x, y, r] = CLOCK;
  out.save();
  out.translate(x, y);
  out.shadowColor = "rgba(10,12,18,.6)"; out.shadowBlur = 18; out.shadowOffsetY = 10;
  out.fillStyle = "#e7e2d3"; out.beginPath(); out.arc(0, 0, r, 0, 7); out.fill();
  out.shadowColor = "transparent";
  out.lineWidth = r * 0.11; out.strokeStyle = "#252a33"; out.stroke();
  out.strokeStyle = "#252a33"; out.lineCap = "round";
  for (let n = 0; n < 12; n++) {
    out.save(); out.rotate((n * Math.PI) / 6); out.lineWidth = n % 3 ? r * 0.03 : r * 0.06;
    out.beginPath(); out.moveTo(0, -r * 0.8); out.lineTo(0, -r * (n % 3 ? 0.72 : 0.66)); out.stroke(); out.restore();
  }
  const hand = (turn, len, width, color) => { out.save(); out.rotate(turn * Math.PI * 2); out.strokeStyle = color; out.lineWidth = width; out.beginPath(); out.moveTo(0, r * 0.12); out.lineTo(0, -len); out.stroke(); out.restore(); };
  hand((hour % 12) / 12, r * 0.46, r * 0.09, "#252a33");
  hand(hour % 1, r * 0.7, r * 0.06, "#252a33");
  out.fillStyle = "#a8323a"; out.beginPath(); out.arc(0, 0, r * 0.07, 0, 7); out.fill();
  out.restore();
}
// the minute hand's last step to five to nine, at `at`
const FIVE_TO = 8 + 55 / 60;
const tick = (at, t) => FIVE_TO - (1 - Math.min(1, pop(at, t, 0.3))) / 60;

// the light of a screen on whoever sits at it; `fight` makes it flash like a shooting game
function glow(x, y, r, ts, fight = 0, alpha = 1) {
  const a = alpha * (0.5 + 0.1 * Math.sin(ts * 23) + 0.07 * Math.sin(ts * 7.3));
  const hot = fight && Math.sin(ts * 31) > 0.72;
  const g = out.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, hot ? `rgba(255,214,150,${a})` : `rgba(150,200,255,${a})`); g.addColorStop(1, "rgba(150,200,255,0)");
  out.save(); out.globalCompositeOperation = "screen"; out.fillStyle = g; out.fillRect(x - r, y - r, r * 2, r * 2); out.restore();
}

// PC 6 at the left of the room: the desk and monitor with the boy sitting at it, or with the stool empty. The empty desk
// was made from the seated picture, so the desk stands on the same pixels in both: each is placed by the seated
// picture's box, and the desk does not move when the boy gets up. Both face left as generated.
const DESK = { x: 60, y: 1665, h: 640 };
const SEAT_GLOW = [330, 1230, 330];
// the monitor's screen: its corners in the pictures' own pixels, measured on both images
const SCREEN6 = [[357, 247], [434, 243], [452, 402], [380, 408]];
function pc6(ts, seated, lit, fight = 0) {
  const ref = L["pg-sang-may"], l = L[seated ? "pg-sang-may" : "pc-ban-trong"], s = DESK.h / ref.h;
  const spot = ([px, py]) => [DESK.x + (px - ref.x0) * s, DESK.y - (ref.y0 + ref.h - py) * s];
  const [left, bottom] = spot([l.x0, l.y0 + l.h]);
  P(seated ? "pg-sang-may" : "pc-ban-trong", left + (l.w * s) / 2, bottom, l.w * s);
  if (!lit) return;
  out.save();
  out.beginPath(); SCREEN6.map(spot).forEach(([x, y]) => out.lineTo(x, y)); out.closePath();
  out.fillStyle = fight && Math.sin(ts * 31) > 0.72 ? "#ffe2b0" : "#a9d4ff";
  out.globalAlpha = 0.86 + 0.1 * Math.sin(ts * 23); out.shadowColor = out.fillStyle; out.shadowBlur = 34; out.fill();
  out.restore();
  glow(SEAT_GLOW[0], SEAT_GLOW[1], SEAT_GLOW[2], ts, fight);
}
const BA = { x: 850, y: 1690, h: 820 };
const ba = (ts, opts = {}) => face("pg-chu-ba", BA.x, BA.y + 3 * Math.sin(ts * 1.7), BA.h, -1, opts);
// the other customers' screens, far down the room
const others = (ts) => { glow(250, 1010, 150, ts + 3, 0, 0.6); glow(820, 1090, 170, ts + 7, 1, 0.5); };

// the first and last framing: the clock and PC 6, close, with the clock clear of the title card; k = 1 is the whole room
const near = (k) => [500 + 40 * k, 985 - 25 * k, 1.15 - 0.15 * k];
// the room at night: the clock, PC 6 and chú Ba; `boy` draws the boy when he is on his feet
function room(ts, { hour, seated = 1, lit = 1, fight = 0, owner = 1, boy = null, behind = null }) {
  cafe(ts);
  clock(hour);
  others(ts);
  if (behind) behind();
  pc6(ts, seated, lit, fight);
  if (owner) ba(ts);
  if (boy) boy();
}
// a face filling the frame over the room out of focus, its chest running off the bottom of the frame; the head shakes
// with `shake` and breathes
function closeUp(name, ts, back, { dir = 1, shake = 0, zoom = 1, w = 1040, y = 1960 } = {}) {
  view(540, 960, zoom, () => {
    soft(14, back);
    dim(0.28);
    const sway = shake * Math.sin(ts * 33), breath = 1 + 0.006 * Math.sin(ts * 2.4);
    out.save(); out.translate(540 + sway, y); out.scale(1, breath);
    P(name, 0, 0, w, { rot: shake * 0.002 * Math.sin(ts * 27), flip: (LEFT[name.slice(3)] === 1) === (dir > 0) ? 1 : 0 });
    out.restore();
  });
}

// the ferry landing at night. He is three quarters of an hour late, so the ferry is across the river for the night:
// its lamp, small and still at the far bank, and the lamp's light broken on the water, both drawn by code over the plate
const LAMP = [640, 850, 0.55];
function landing(ts) {
  // drawn enlarged: the plate came back on a sheet of paper with a pale border
  out.save(); out.translate(540, 960); out.scale(1.14, 1.14); out.translate(-540, -960); plate("pl-ben-do", ts, 12); out.restore();
  const [x, y, k] = LAMP;
  out.save();
  out.globalCompositeOperation = "screen";
  const g = out.createRadialGradient(x, y, 0, x, y, 150 * k);
  g.addColorStop(0, "rgba(255,214,140,.95)"); g.addColorStop(0.18, "rgba(255,190,110,.5)"); g.addColorStop(1, "rgba(255,190,110,0)");
  out.fillStyle = g; out.fillRect(x - 160, y - 160, 320, 320);
  for (let n = 0; n < 12; n++) {
    const wy = y + 22 + n * 30 * k, ww = (64 - n * 3) * k * (0.7 + 0.3 * Math.sin(ts * 2.6 + n * 1.9));
    out.fillStyle = `rgba(255,200,120,${0.4 - n * 0.03})`;
    out.fillRect(x - ww / 2 + 7 * Math.sin(ts * 1.4 + n), wy, ww, 5 * k + 1);
  }
  out.restore();
}

const SCENES = [
  // frame 0: the clock and the boy at PC 6; the hand reaches five to nine, the screen dies, he is on his feet
  { shots: ["mo"], draw(ts) {
    const off = 1.15, up = 1.5;
    view(...near(sm(up, up + 0.9, ts)), () => {
      if (ts > off && ts < off + 0.3) jolt((off + 0.3 - ts) * 60);
      room(ts, { hour: tick(0.55, ts), seated: ts < up, lit: ts < off, fight: 1,
        boy: ts < up ? null : () => face("pg-sang-gian", 560, 1690 + jump(up, ts), 740, 1) });
    });
  } },
  // he comes at chú Ba; his face; chú Ba does not move
  { shots: ["gian"], draw(ts) {
    const said = lineDur("gian", 0);
    const two = (t) => room(t, { hour: FIVE_TO, seated: 0, lit: 0,
      boy: () => face("pg-sang-gian", 560 + 110 * sm(0, 0.8, t), 1690 + hop(Math.min(t, 0.8), 12, 22), 740, 1) });
    if (ts < 0.95) view(700, 1180, 1.12 + 0.1 * ts, () => two(ts));
    else if (ts < said + 0.05) closeUp("pg-sang-mat-gian", ts, () => two(1), { shake: 7, zoom: 1 + 0.03 * (ts - 0.95) });
    else view(BA.x - 30, 1040, 1.9 + 0.05 * (ts - said), () => two(1));
  } },
  // the boy and his game; then down the room to the hardest owner in town
  { shots: ["ke"], draw(ts, i, u, line, v) {
    const first = lineDur("ke", 0), second = lineDur("ke", 1);
    const scene = () => room(ts, { hour: 8.4, fight: 1 });
    if (line === 0) view(360, 1260, 1.55 + 0.05 * v, scene);
    else { const k = sm(0.2, second * 0.75, v); view(360 + 430 * k, 1260 - 190 * k, 1.55 + 0.05 * first + 0.2 * k, scene); }
  } },
  // he was told once; he can watch the clock himself, and out he goes under the shutter
  { shots: ["im"], draw(ts, i, u, line, v) {
    const said = lineDur("im", 1), go = said * 0.8;
    if (line === 0) view(BA.x - 30, 1050, 1.8 + 0.04 * v, () => room(ts, { hour: FIVE_TO, seated: 0, lit: 0, boy: () => face("pg-sang-gian", 600, 1690, 740, 1) }));
    else {
      const k = sm(go, go + 1.3, v);
      view(700 + 40 * k, 1200 - 120 * k, 1.25 - 0.2 * k, () => room(ts, { hour: FIVE_TO, seated: 0, lit: 0,
        boy: v < go ? () => face("pg-sang-gian", 600 + 5 * Math.sin(v * 33), 1690, 740, 1) : null,
        behind: v < go ? null : () => P("pg-sang-lung", 600 + 330 * k, 1690 - 480 * k + hop(v, 11, 16 * (1 - k)), wide("pg-sang-lung", 740 - 420 * k), { alpha: 1 - sm(go + 1, go + 1.3, v) }) }));
    }
  } },
  // the night of the wedding: chú Ba is not there, and the hands go on past five to nine while the boy plays
  { shots: ["cuoi"], draw(ts) {
    const said = lineDur("cuoi", 0), k = sm(0.4, said + 1, ts);
    view(540 + 60 * k, 960 - 185 * k, 1 + 1.3 * k, () => {
      room(ts, { hour: 8.75 + sm(0.3, said + 0.9, ts), fight: 1, owner: 0 });
      dim(0.22 * k);
    });
  } },
  // ten o'clock at the landing: he runs in and stops; the ferry's lamp is at the far bank
  { shots: ["ben"], draw(ts, i, u, line, v) {
    const first = lineDur("ben", 0), k = line === 0 ? 0 : sm(0.2, 3, v);
    // over his shoulder toward the lamp
    view(540 + (LAMP[0] - 600) * k, 960 - 60 * k, 1 + 0.3 * k, () => {
      landing(ts);
      // up the jetty to its end
      const run = sm(0, Math.min(1.5, first * 0.75), ts);
      P("pg-sang-lung", 800 - 330 * run, 2200 - 510 * run + (run < 1 ? hop(ts, 13, 26) : 0), wide("pg-sang-lung", 820 - 220 * run), { rot: -0.06 * (1 - run) });
    });
  } },
  // his face as he understands; then back down the jetty, small, for the long way round
  { shots: ["vong"], draw(ts) {
    const said = lineDur("vong", 0), far = said * 0.62;
    if (ts < far) closeUp("pg-sang-mat-hieu", ts, () => landing(ts + 6), { dir: 1, zoom: 1 + 0.035 * ts });
    else {
      const t = ts - far;
      view(540, 960, 1.06 - 0.02 * t, () => {
        landing(ts + 6);
        face("pg-sang-dung", 470 + 75 * t, 1690 + 80 * t + hop(t, 6, 9), 480 + 50 * t, 1);
        dim(0.12);
      });
    }
  } },
  // the night after, ten to nine: he gets up by himself and asks; chú Ba's face
  { shots: ["sau"], draw(ts, i, u, line, v) {
    const first = lineDur("sau", 0), second = lineDur("sau", 1), up = first * 0.55;
    // PC 6 stays lit: he has left it by himself, and chú Ba switches it off in the next shot
    const scene = (t, x, owner = 1) => room(t, { hour: 8 + 50 / 60, seated: t < up, owner,
      boy: t < up ? null : () => face("pg-sang-nguong", x, 1690 + jump(up, t, 40), 740, 1) });
    if (line === 0) { const k = sm(up, up + 0.9, ts); view(...near(k), () => scene(ts, 560)); }
    else if (v < second + 0.15) { const x = 560 + 90 * sm(0, 0.8, v); view(x + 20, 1080, 1.75 + 0.04 * v, () => scene(ts, x)); }
    else closeUp("pg-chu-ba-mat", ts, () => scene(ts, 650, 0), { dir: -1, zoom: 1 + 0.03 * (v - second) });
  } },
  // the first frame again: five to nine, PC 6 goes dark; the stool is empty and he is at the door, looking back
  { shots: ["kết"], draw(ts) {
    // the camera is back on the first framing as the shot ends
    const off = 1.15, out0 = 2.6, back = shotLen("kết") - 1.4;
    const k = sm(1.5, 2.6, ts) - sm(back, back + 1.4, ts);
    view(...near(k), () => {
      const gone = sm(out0, out0 + 1.2, ts);
      room(ts, { hour: tick(0.55, ts), seated: 0, lit: ts < off,
        behind: () => (ts < out0 ? face("pg-sang-dung", 610, 1235, 340, -1)
          : P("pg-sang-lung", 610 + 60 * gone, 1235 - 25 * gone, wide("pg-sang-lung", 340 - 70 * gone), { alpha: 1 - gone })) });
    });
  } },
];

start({ plates: PLATES, cuts: CUTS, scenes: SCENES, card: ["Chuyện quán net chú Ba", "9 GIỜ KÉM 5", ""] });
