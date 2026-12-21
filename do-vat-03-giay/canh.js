// The scenes of "Đồ vật tuổi thơ": the cassette and the pencil. The engine is giay/may.js; the layers are listed in
// anh.js. The tape in front of the dimmed home; the turning reels, the tape moving between them and the tangle are drawn
// by code. The first tag is on screen from frame 0.
const PLATES = ["pl-nha-tuan"];
const CUTS = ["pc-bang", "pc-but-chi"];
// the two reel hubs (centre x, centre y, radius) as fractions of pc-bang's cropped box (the engine crops a cut-out to
// what it keeps), measured on the image
const HUBS = [[0.303, 0.49, 0.06], [0.697, 0.49, 0.06]];

const durOf = (label) => window.CUT.find((c) => c.label === label).lines.reduce((sum, l) => sum + l.dur, 0);
const firstLine = (label) => window.CUT.find((c) => c.label === label).lines[0].dur;
const dim = (a) => { out.save(); out.fillStyle = `rgba(20,22,28,${a})`; out.fillRect(0, 0, 1080, 1920); out.restore(); };
// drawn enlarged: the plate came back on a sheet of paper with a pale border
const home = (ts, a = 0.45) => {
  out.save(); out.translate(540, 960); out.scale(1.14, 1.14); out.translate(-540, -960); plate("pl-nha-tuan", ts, 9); out.restore();
  dim(a);
};
// the tape centred at (cx, cy), width w; `wound` (0 to 1) is how much tape sits on the left reel; `spin` turns the hubs
function tape(cx, cy, w, wound, spin) {
  const h = (w * L["pc-bang"].h) / L["pc-bang"].w, x0 = cx - w / 2, top = cy - h / 2;
  const hubs = HUBS.map(([fx, fy, fr]) => [x0 + fx * w, top + fy * h, fr * w]);
  // the brown tape on each reel, drawn under the shell's window
  [wound, 1 - wound].forEach((amount, k) => {
    const [x, y, r] = hubs[k];
    out.save(); out.fillStyle = "#5a3a24"; out.beginPath(); out.arc(x, y, r * (1.2 + 1.6 * amount), 0, Math.PI * 2); out.fill(); out.restore();
  });
  P("pc-bang", cx, top + h, w);
  hubs.forEach(([x, y, r]) => {
    out.save(); out.translate(x, y); out.rotate(spin); out.strokeStyle = "#2a2c31"; out.lineWidth = 5;
    for (let n = 0; n < 6; n++) { out.rotate(Math.PI / 3); out.beginPath(); out.moveTo(r * 0.45, 0); out.lineTo(r * 0.95, 0); out.stroke(); }
    out.restore();
  });
  return hubs;
}
// the pencil standing in a hub, seen end-on as it turns: drawn upright above the hub
function pencil(x, y, len, spin) {
  out.save(); out.translate(x, y); out.rotate(-Math.PI / 2 + 0.05 * Math.sin(spin * 3));
  P("pc-but-chi", len / 2 - 20, (len * L["pc-but-chi"].h) / L["pc-but-chi"].w / 2, len);
  out.restore();
}
// loops of tangled tape spilling from the bottom of the tape; `left` (0 to 1) of it still out
function tangle(cx, y, w, ts, left) {
  out.save(); out.strokeStyle = "#a8703f"; out.lineWidth = 9; out.lineCap = "round";
  const loops = Math.round(14 * left);
  for (let n = 0; n < loops; n++) {
    const a = n * 1.7, r = 60 + (n * 37) % 140;
    out.beginPath();
    out.moveTo(cx - 60 + (n % 5) * 30, y);
    out.bezierCurveTo(cx + Math.cos(a) * r * 2, y + 80 + Math.sin(a) * r, cx + Math.sin(a + ts) * r * 1.5, y + 220 + r, cx - 120 + (n * 53) % 240, y + 40 + (n * 29) % 200);
    out.stroke();
  }
  out.restore();
}

const SCENES = [
  // frame 0: the pencil in the reel, the question
  { shots: ["mo"], draw(ts) {
    home(ts);
    const hubs = tape(540, 1180, 900, 0.5, ts * 2);
    pencil(hubs[0][0], hubs[0][1], 560, ts * 2);
    tag("CÂY BÚT CHÌ NÀY...", 90, 380, -0.05, 1, 66);
  } },
  // a cassette: thirty minutes a side
  { shots: ["ten"], draw(ts) {
    home(ts);
    tape(540, 1100, 920, 0.3 + 0.05 * ts, ts * 1.5);
    tag("BĂNG CÁT-XÉT", 120, 380, -0.04, pop(0.2, ts), 70);
    tag("30 PHÚT MỖI MẶT", 300, 520, 0.04, pop(1.4, ts), 58);
  } },
  // winding by pencil to save batteries
  { shots: ["tua"], draw(ts) {
    const said = durOf("tua");
    home(ts);
    const hubs = tape(540, 1180, 900, Math.min(1, 0.2 + ts / said), ts * 9);
    pencil(hubs[0][0], hubs[0][1], 560, ts * 9);
    tag("ĐỠ TỐN PIN", 120, 380, -0.04, pop(0.8, ts), 70);
  } },
  // the player eats the tape; an afternoon untangling it, wound back by pencil
  { shots: ["roi"], draw(ts, i, u, line, v) {
    home(ts);
    if (line === 0) {
      tape(540, 760, 820, 0.5, 0);
      tangle(540, 1000, 820, ts, 1);
      tag("MÁY ĂN BĂNG", 120, 380, -0.04, pop(0.3, ts), 70);
    } else {
      const left = Math.max(0.1, 1 - v / (durOf("roi") - firstLine("roi")));
      const hubs = tape(540, 760, 820, 0.5 - 0.3 * left, v * 6);
      tangle(540, 1000, 820, ts, left);
      pencil(hubs[0][0], hubs[0][1], 500, v * 6);
      tag("GỠ CẢ BUỔI", 120, 380, -0.04, pop(0.2, v), 70);
    }
  } },
  // recording songs off the radio; the presenter always talks over the start
  { shots: ["thu"], draw(ts, i, u, line) {
    home(ts, 0.55);
    tape(540, 1150, 880, 0.4 + 0.02 * ts, ts * 1.5);
    const rec = Math.floor(ts * 2) % 2 === 0;
    if (rec) { out.save(); out.fillStyle = "#d8352a"; out.beginPath(); out.arc(900, 700, 34, 0, Math.PI * 2); out.fill(); out.restore(); }
    if (line === 0) tag("CANH RADIO CẢ TỐI", 90, 380, -0.04, pop(0.3, ts), 64);
    else tag("NGƯỜI DẪN NÓI ĐÈ", 90, 380, -0.04, pop(0.2, u), 64);
  } },
  // a tape played too often stretches: the singer wobbles
  { shots: ["gian"], draw(ts) {
    home(ts);
    out.save(); out.translate(540, 1150); out.rotate(0.05 * Math.sin(ts * 5)); out.translate(-540, -1150);
    tape(540, 1150, 880, 0.5, ts * (1.5 + 0.8 * Math.sin(ts * 4)));
    out.restore();
    tag("BĂNG GIÃN", 120, 380, -0.04, pop(0.4, ts), 70);
  } },
  // the question back to the viewer
  { shots: ["kết"], draw(ts, i, u) {
    const said = durOf("kết");
    home(ts);
    tape(540, 1150, 860, 0.5, ts * 1.2);
    tag("BĂNG ĐẦU TIÊN CỦA BẠN?", 60, 1650, -0.03, pop(said * 0.4, u), 58);
  } },
];

start({ plates: PLATES, cuts: CUTS, scenes: SCENES, card: ["Đồ vật tuổi thơ", "BĂNG CÁT-XÉT", ""] });
