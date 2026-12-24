// The scenes of "Một ngày ở quán net năm 2008", wide. The engine is giay/may.js; the layers are listed in anh.js.
// The camera cuts on every sentence, and one sheet of paper with the hour opens each part of the day. In the main room
// the father always sits at the left with his back to the boy, who sits behind him at the right: the pictures show who
// is watching whom long before the boy says it. Screens, chats, the exam result, the note, the tally of days, the shop
// sign and the shutter are drawn by code. No picture, logo or sound of a real game.
const PLATES = ["pl-cua-quan", "pl-quan-sang", "pl-quan-ngay", "pl-goc", "pl-quay", "pl-mat-dien", "pl-quan-dem", "pl-duong"];
const CUTS = ["pc-crt", "pc-ban-trong", "pc-dep", "pc-mu", "pc-hop-com", "pc-hop-dong", "pg-chu-ba", "pg-chu-ba-mat", "pg-chu-ba-buon", "pg-chu-ba-mi",
  "pg-thanh-dung", "pg-thanh-may", "pg-thanh-ngoi", "pg-thanh-cuoi", "pg-thanh-mat", "pg-thanh-doc", "pg-thanh-mu", "pg-thanh-xe",
  "pg-be-dung", "pg-be-ghe", "pg-be-guc", "pg-be-mat", "pg-be-noi", "pg-be-dua", "pg-be-choi",
  "pg-hoc-tro", "pg-tron", "pg-thay", "pg-me-con", "pg-cau", "pg-co", "pg-si-tu", "pg-si-tu-goi", "pg-dam-dong"];
// the pieces that face right as generated; every other one faces left or out of the picture
const RIGHT = new Set(["pg-thanh-may", "pg-be-choi", "pg-thanh-doc", "pg-thanh-mu"]);
const HAND = '"Bradley Hand", "Noteworthy", "Marker Felt", sans-serif';
const INK = "#2a1608";

const wide = (name, height) => (height * L[name].w) / L[name].h;
// a piece `height` tall facing `dir` (1 right, -1 left)
const face = (name, x, y, height, dir, opts = {}) => P(name, x, y, wide(name, height), { ...opts, flip: RIGHT.has(name) === dir > 0 ? 0 : 1 });
const cover = (color) => { out.save(); out.fillStyle = color; out.fillRect(-OW, -OH, OW * 3, OH * 3); out.restore(); };
const dim = (a) => cover(`rgba(14,16,22,${a})`);
const soft = (px, fn) => { out.save(); out.filter = `blur(${px}px)`; fn(); out.restore(); };
const old = (fn) => { out.save(); out.filter = "sepia(.75) brightness(.92)"; fn(); out.restore(); };
// drawn enlarged: most plates came back on a sheet of paper with a pale border
const back = (name, ts, k = 1.16) => { out.save(); out.translate(960, 540); out.scale(k, k); out.translate(-960, -540); plate(name, ts, 12); out.restore(); };
const walk = (t) => hop(t, 9, 14);
const talk = (v) => 5 * Math.sin(v * 11) * Math.max(0, 1 - v / 6);

// a face filling the frame over a place out of focus, its chest running off the bottom edge
function closeUp(name, t, place, { x = 960, h = 960, y = 1130, dir = -1, push = 0.02, dark = 0.18, rot = 0 } = {}) {
  view(960, 540, 1 + push * t, () => {
    soft(12, place); dim(dark);
    out.save(); out.translate(x, y); out.scale(1, 1 + 0.006 * Math.sin(t * 2.4)); face(name, 0, 0, h, dir, { rot }); out.restore();
  });
}
const hour = (text, ts) => tag(text, 70, 90, -0.02, ts < 3.2 ? pop(0.35, ts) : 1 - sm(3.2, 3.5, ts), 54);
function glow(x, y, r, ts, a = 0.4, color = "150,200,255") {
  const g = out.createRadialGradient(x, y, 0, x, y, r), k = a * (1 + 0.12 * Math.sin(ts * 19) + 0.1 * Math.sin(ts * 7));
  g.addColorStop(0, `rgba(${color},${k})`); g.addColorStop(1, `rgba(${color},0)`);
  out.save(); out.globalCompositeOperation = "screen"; out.fillStyle = g; out.fillRect(x - r, y - r, r * 2, r * 2); out.restore();
}

// --- places ---
// the boy at PC 20, facing left. On his stool he has no desk of his own: the empty desk stands before him and its stool
// is hidden by his (both measured on the pictures)
function boy(name, x, y, h) {
  if (name !== "pg-be-ghe") return face(name, x, y, h, -1);
  const s = h / 776;
  face("pc-ban-trong", x, y, 719 * s, -1);
  face(name, x + 158 * s, y + 6 * s, h, -1);
}
const FATHER = { x: 560, y: 1050, h: 640 }, SON = { x: 1480, y: 985, h: 520 };
// the main room: the father at PC 3 with his back to the boy at PC 20
function room(ts, { place = "pl-quan-ngay", father = "pg-thanh-may", son = "pg-be-ghe", between = null } = {}) {
  back(place, ts);
  if (between) between();
  if (son) boy(son, SON.x, SON.y, SON.h);
  if (father) face(father, FATHER.x, FATHER.y, FATHER.h, -1);
}
const corner = (ts, son = "pg-be-ghe", x = 960) => { back("pl-goc", ts, 1.2); if (son) boy(son, x, 1040, 720); };
// the counter: whoever stands behind it is cut off by its top
function counter(ts, { ba = "pg-chu-ba", guest = null, gx = 560, v = 9, guestTalks = 0 } = {}) {
  soft(5, () => back("pl-quay", ts, 1.04));
  if (ba) face(ba, 1340, 1330 + (guestTalks ? 0 : talk(v)), 1080, -1);
  if (guest) face(guest, gx, 1180 + (guestTalks ? talk(v) : 0), 820, 1);
}
function sign() {
  out.save(); out.textAlign = "center"; out.textBaseline = "middle"; out.fillStyle = "#8a2f2a";
  out.font = `900 92px ${UI_FONT}`; out.fillText("INTERNET", 986, 226);
  out.fillStyle = "#33415c"; out.font = `800 50px ${UI_FONT}`; out.fillText("CHÚ BA", 986, 306); out.restore();
}
// the shutter over the doorway: k = 0 down, 1 as high as the plate shows it
const DOOR = [702, 480, 580, 392];
function street(ts, { shutter = 1, light = null, on = null } = {}) {
  out.save(); out.translate(960, 540); out.scale(1.05, 1.05); out.translate(-960, -540); plate("pl-cua-quan", 0, 1); sign();
  const [x, y, w, h] = DOOR, low = y + h * (1 - shutter);
  if (shutter < 1) {
    out.fillStyle = "#8b8a82"; out.fillRect(x, y, w, low - y); out.strokeStyle = "#3a352e"; out.lineWidth = 4;
    for (let n = low; n > y; n -= 22) { out.beginPath(); out.moveTo(x, n); out.lineTo(x + w, n); out.stroke(); }
    out.strokeRect(x, y, w, low - y);
  }
  if (on) on();
  out.restore();
  if (light) cover(light);
}
const road = (ts) => back("pl-duong", ts, 1.03);

// --- screens ---
const SCREEN = [0.108, 0.138, 0.79, 0.642];
// a monitor from the front, `w` wide with its foot at (x, y); fn draws in a 1000 by 610 picture on its screen
function crt(x, y, w, fn, on = 1) {
  const h = tall("pc-crt", w), [a, b, c, d] = SCREEN;
  P("pc-crt", x, y, w);
  if (on <= 0) return;
  out.save(); out.translate(x - w / 2 + a * w, y - h + b * h); out.beginPath(); out.roundRect(0, 0, c * w, d * h, w * 0.03); out.clip();
  out.globalAlpha = on; out.scale((c * w) / 1000, (d * h) / 610); fn(); out.restore();
}
const blank = (color) => { out.fillStyle = color; out.fillRect(0, 0, 1000, 610); };
const text = (s, x, y, size, color, { align = "left", weight = 800, font = UI_FONT } = {}) => { out.save(); out.font = `${weight} ${size}px ${font}`; out.fillStyle = color; out.textAlign = align; out.textBaseline = "middle"; out.fillText(s, x, y); out.restore(); };
// Chinese chess: the board and plain pieces, one of them sliding a step
function chess(t) {
  blank("#d9b77a"); out.strokeStyle = "#5b3a1c"; out.lineWidth = 4;
  const X = (n) => 180 + n * 80, Y = (n) => 35 + n * 60;
  for (let r = 0; r < 10; r++) { out.beginPath(); out.moveTo(X(0), Y(r)); out.lineTo(X(8), Y(r)); out.stroke(); }
  for (let c = 0; c < 9; c++) { out.beginPath(); out.moveTo(X(c), Y(0)); out.lineTo(X(c), Y(4)); out.moveTo(X(c), Y(5)); out.lineTo(X(c), Y(9)); out.stroke(); }
  const step = 3 * sm(1.2, 1.9, t);
  [[0, 0, 0], [4, 0, 0], [7, 2, 0], [2, 3, 0], [6, 3, 0], [4, 3, 0], [1, 9, 1], [4, 9, 1], [1 + step, 7, 1], [2, 6, 1], [4, 6, 1], [8, 6, 1]].forEach(([c, r, red]) => {
    out.fillStyle = "#f6e6c2"; out.strokeStyle = red ? "#b02a22" : "#1f2a1f"; out.lineWidth = 7; out.beginPath(); out.arc(X(c), Y(r), 26, 0, 7); out.fill(); out.stroke();
    out.fillStyle = out.strokeStyle; out.beginPath(); out.arc(X(c), Y(r), 9, 0, 7); out.fill();
  });
}
// a strategy game as dots and blocks: red riders come at the blue houses from the right
function war(t) {
  blank("#7d9a55");
  for (let i = 0; i < 26; i++) { out.fillStyle = "#4e6d37"; out.beginPath(); out.arc(rnd(i, 1) * 1000, rnd(i, 2) * 610, 14 + 12 * rnd(i, 3), 0, 7); out.fill(); }
  [[160, 210], [300, 120], [250, 400], [420, 280]].forEach(([x, y], i) => { out.fillStyle = "#d8c49a"; out.fillRect(x - 45, y - 25, 90, 60); out.fillStyle = "#3c62b0"; out.beginPath(); out.moveTo(x - 58, y - 22); out.lineTo(x, y - 72); out.lineTo(x + 58, y - 22); out.fill(); if (i > 1 && t > 1) glow(x, y - 30, 120, t, 0.7, "255,140,40"); });
  for (let i = 0; i < 18; i++) { const x = 1050 - 210 * t * (0.7 + 0.5 * rnd(i, 4)) + 40 * (i % 5); out.fillStyle = "#b5302a"; out.beginPath(); out.arc(Math.max(330 + 60 * rnd(i, 6), x), 130 + 22 * i + 8 * Math.sin(t * 12 + i), 12, 0, 7); out.fill(); }
}
function chatWindow(title, lines, t, { shake = 0 } = {}) {
  blank("#5b7fa6");
  out.save(); out.translate(shake * Math.sin(t * 61), shake * Math.cos(t * 53));
  out.fillStyle = "#f4f4ee"; out.fillRect(60, 45, 880, 520); out.fillStyle = "#6a3fa0"; out.fillRect(60, 45, 880, 78); text(title, 90, 86, 40, "#fff");
  lines.forEach(([at, who, s, color], i) => { if (t < at) return; text(`${who}:`, 95, 190 + i * 92, 44, color); text(s, 95 + 44 * 0.62 * (who.length + 2), 190 + i * 92, 44, "#222", { weight: 600 }); });
  out.restore();
}
function lookUp(t, score) {
  blank("#eef2f6"); out.fillStyle = "#2d5b93"; out.fillRect(0, 0, 1000, 100); text("TRA CỨU ĐIỂM THI ĐẠI HỌC 2008", 500, 52, 44, "#fff", { align: "center" });
  if (score) { text("Tổng điểm", 500, 210, 50, "#444", { align: "center" }); text("23,5", 500, 380, 220, "#b5302a", { align: "center", weight: 900 }); return; }
  out.save(); out.translate(500, 330); out.lineWidth = 22; out.lineCap = "round"; out.strokeStyle = "#c9d3de"; out.beginPath(); out.arc(0, 0, 90, 0, 7); out.stroke();
  out.strokeStyle = "#2d5b93"; out.beginPath(); out.arc(0, 0, 90, t * 3.4, t * 3.4 + 1.5); out.stroke(); out.restore(); text("Đang tải...", 500, 505, 44, "#555", { align: "center" });
}

// --- small things ---
// pairs of sandals cut from the one picture of four single ones; `leave` slides the last pair away
function sandals(x, y, w, leave = 0) {
  const l = L["pc-dep"], sw = l.w / 4, k = w / 8 / sw;
  for (let n = 0; n < 4; n++) for (let side = 0; side < 2; side++) {
    out.save(); out.translate(x - w / 2 + (n * 2 + side + 0.5) * (w / 8) * 1.04 + (side ? -w * 0.012 : w * 0.012), y - (n === 3 ? leave * 260 : 0)); if (side) out.scale(-1, 1);
    out.globalAlpha = n === 3 ? 1 - sm(0.75, 1, leave) : 1; out.shadowColor = "rgba(40,20,10,.5)"; out.shadowBlur = 14; out.shadowOffsetY = 8;
    out.drawImage(l.c, l.x0 + n * sw, l.y0, sw, l.h, (-sw * k) / 2, -l.h * k, sw * k, l.h * k); out.restore();
  }
}
const NOTE = ["Anh Thành,", "Em biết lâu rồi.", "Không có việc thì cũng phải ăn cơm.", "Mai anh về nhà ăn trưa", "với mẹ con em."];
// the wife's note; `shown` of its lines are written (a fraction writes part of a line)
function note(x, y, w, shown = NOTE.length, rot = -0.02) {
  const h = w * 0.62;
  out.save(); out.translate(x, y); out.rotate(rot);
  out.shadowColor = "rgba(20,10,5,.55)"; out.shadowBlur = 30; out.shadowOffsetY = 14; out.fillStyle = "#f7f1dc"; out.fillRect(-w / 2, -h / 2, w, h); out.shadowColor = "transparent";
  out.strokeStyle = "rgba(90,120,170,.35)"; out.lineWidth = w * 0.002; for (let n = 1; n < 7; n++) { out.beginPath(); out.moveTo(-w / 2, -h / 2 + (n * h) / 7); out.lineTo(w / 2, -h / 2 + (n * h) / 7); out.stroke(); }
  out.strokeStyle = "rgba(60,40,20,.18)"; out.lineWidth = w * 0.004; out.beginPath(); out.moveTo(0, -h / 2); out.lineTo(0, h / 2); out.moveTo(-w / 2, 0); out.lineTo(w / 2, 0); out.stroke();
  NOTE.forEach((s, n) => text(s.slice(0, Math.max(0, Math.round((shown - n) * s.length))), -w * 0.44, -h * 0.335 + (n * h) / 6.1, w * 0.051, "#23407e", { font: HAND, weight: 700 }));
  out.restore();
}
function clock(x, y, r, h) {
  out.save(); out.translate(x, y); out.shadowColor = "rgba(10,12,18,.6)"; out.shadowBlur = 18; out.shadowOffsetY = 10; out.fillStyle = "#efe9d8"; out.beginPath(); out.arc(0, 0, r, 0, 7); out.fill(); out.shadowColor = "transparent";
  out.lineWidth = r * 0.1; out.strokeStyle = "#252a33"; out.stroke(); out.lineCap = "round";
  for (let n = 0; n < 12; n++) { out.save(); out.rotate((n * Math.PI) / 6); out.lineWidth = n % 3 ? r * 0.03 : r * 0.07; out.beginPath(); out.moveTo(0, -r * 0.82); out.lineTo(0, -r * 0.7); out.stroke(); out.restore(); }
  [[(h % 12) / 12, 0.46, 0.09], [h % 1, 0.7, 0.06]].forEach(([turn, len, w]) => { out.save(); out.rotate(turn * Math.PI * 2); out.lineWidth = r * w; out.beginPath(); out.moveTo(0, r * 0.1); out.lineTo(0, -r * len); out.stroke(); out.restore(); });
  out.restore();
}
function title(k) {
  if (k <= 0) return;
  dim(0.55 * Math.min(1, k)); out.save(); out.translate(960, 500); out.scale(k, k);
  [["MỘT NGÀY Ở QUÁN NET", -20, 122, "#f2c14e"], ["NĂM 2008", 120, 122, "#fffaf0"]].forEach(([s, y, size, color]) => {
    out.font = `900 ${size}px ${UI_FONT}`; out.textAlign = "center"; out.textBaseline = "middle"; out.lineJoin = "round"; out.lineWidth = 22; out.strokeStyle = INK; out.strokeText(s, 0, y); out.fillStyle = color; out.fillText(s, 0, y);
  });
  out.restore();
}
const nightRoom = (t, father = null, son = null) => room(t, { place: "pl-quan-dem", father, son });
const len = (label) => { const c = window.CUT.find((s) => s.label === label); return c.lines.reduce((sum, l) => sum + l.dur, 0); };

// one scene per part of the day; each draw picks its picture by shot label and sentence
// flat: the engine's grain and vignette made a wide frame too dark, so a lighter vignette is drawn here
const part = (shots, pictures) => ({ shots, flat: true, draw(ts, i, u, line, v) {
  pictures[shots[i]](u, line, v, ts);
  const g = out.createRadialGradient(960, 540, 620, 960, 540, 1180);
  g.addColorStop(0, "rgba(26,13,6,0)"); g.addColorStop(1, "rgba(26,13,6,.34)"); out.fillStyle = g; out.fillRect(0, 0, OW, OH);
} });
const SCENES = [
  part(["mo1"], { mo1(u, line, v) {
    if (line === 0) view(1000 - 40 * v / 4, 560, 1.05 + 0.03 * v, () => { room(u); dim(0.12); });
    else if (line === 1) view(960, 640, 1.15 + 0.13 * v, () => { corner(u); glow(740, 640, 260, u, 0.25); });
    else closeUp("pg-chu-ba-mat", v, () => corner(u, null), { x: 1060 });
    title(pop(len("mo1") - 0.1, u, 0.6));
  } }),
  part(["sang1", "sang2"], {
    sang1(u, line, v, ts) {
      if (line === 0) view(986, 500, 1.3 - 0.2 * sm(0, 5, v), () => street(ts, { shutter: sm(0.6, 3.4, v), light: `rgba(255,196,110,${0.1 + 0.05 * v / 5})` }));
      else if (line === 1) view(960, 560, 1.02 + 0.03 * v, () => { back("pl-quan-sang", ts); rays(960, 380, ts, 0.05); });
      else { soft(9, () => back("pl-quan-sang", 5)); dim(0.2); for (let n = 0; n < 4; n++) crt(300 + n * 440, 900, 400, () => { blank("#2f6db5"); text("Đang khởi động...", 500, 300, 74, "#fff", { align: "center" }); }, sm(0.35 + n * 0.75, 0.5 + n * 0.75, v)); }
      hour("6 GIỜ SÁNG", ts);
    },
    sang2(u, line, v) {
      if (line === 0) { const k = sm(0, 3.2, v); view(960, 560, 1.08, () => { back("pl-quan-sang", 5); face("pg-thanh-dung", 960 - 330 * k, 820 + 240 * k + (k < 1 ? walk(v) : 0), 430 + 330 * k, -1); }); hour("7 GIỜ", v); }
      else if (line === 1) { if (v < 3) { soft(9, () => back("pl-quan-ngay", 5)); crt(960, 905, 960, () => chess(v)); } else { view(700, 600, 1.2 + 0.03 * v, () => room(v, { son: null })); clock(1500, 300, 150, 17 - 0.06 * (1 - sm(3.2, 5.4, v))); } }
      else closeUp("pg-chu-ba-mat", v, () => back("pl-quay", 5, 1.04), { x: 1080 });
    },
  }),
  part(["be1", "be2"], {
    be1(u, line, v) {
      if (line === 0) { const k = sm(0, 2, v); view(960, 540, 1.04 + 0.01 * v, () => street(v, { on: () => face("pg-be-dung", 1500 - 360 * k, 985 + (k < 1 ? hop(v, 13, 22) : 0), 400, -1, { rot: 0.03 * Math.sin(v * 6) }) })); hour("8 GIỜ", v); }
      else counter(v, { guest: "pg-be-dung", v, guestTalks: line === 1 });
    },
    be2(u, line, v) {
      if (line === 0) closeUp("pg-be-mat", v, () => back("pl-quay", 3, 1.04), { x: 860, dir: 1 });
      else if (line === 1) { if (v < 2.8) counter(v, { guest: "pg-be-dung", gx: 560 }); else view(960, 580, 1 + 0.05 * (v - 2.8), () => corner(v)); }
      else view(1480 - 700 * sm(0.8, 3, v), 640, 1.5, () => room(v));
    },
  }),
  part(["tron1", "tron2", "tron3", "tron4"], {
    tron1(u, line, v) {
      const gang = (k) => () => { back("pl-quan-ngay", v); P("pg-hoc-tro", 960, 1040 + hop(v, 7, 10), 1150 * k); };
      if (line === 0) { view(960, 560, 1 + 0.03 * v, gang(1)); hour("9 GIỜ", v); }
      else if (line === 1) { soft(9, () => back("pl-quan-ngay", 5)); crt(960, 905, 960, () => war(v)); }
      else view(960 + 300 * Math.sin(v * 0.6), 700, 1.6, gang(1));
    },
    tron2(u, line, v) {
      if (line === 0) { view(960, 520, 1.3 + 0.35 * sm(0, 1.4, v), () => { back("pl-quan-sang", 5); face("pg-thay", 960, 790, 380, -1); }); }
      else if (line === 1) { cover("#2b2320"); view(960, 560, 1.02 + 0.02 * v, () => { out.fillStyle = "#6b4a2f"; out.fillRect(-100, 0, 2200, 210); out.fillStyle = "#4a3220"; out.fillRect(120, 200, 70, 900); out.fillRect(1730, 200, 70, 900); P("pg-tron", 960, 1000 + 26 * (1 - pop(0, v)), 1150); }); }
      else { back("pl-quan-ngay", v); face("pg-thay", 480 + 60 * sm(0, 1.5, v), 1040 + (v < 1.5 ? walk(v) : 0), 830, 1); sandals(1290, 890, 820); }
    },
    tron3(u, line, v) { view(960 + 130 * sm(3.6, 4.6, u), 560 + 160 * sm(3.6, 4.6, u), 1.05 + 0.3 * sm(3.6, 4.6, u), () => { back("pl-quan-ngay", 5); face("pg-thay", 540, 1040 + talk(v), 830, 1); sandals(1290, 890, 820, sm(4.7, 5.6, u)); }); },
    tron4(u, line, v) {
      if (line === 0) closeUp("pg-thanh-cuoi", v, () => back("pl-quan-ngay", 5), { x: 900, rot: 0.012 * Math.sin(v * 9) });
      else closeUp("pg-be-mat", v, () => room(5, { son: null }), { x: 1330, push: 0.03 });
    },
  }),
  part(["chat1", "chat2"], {
    chat1(u, line, v) {
      if (line === 0) { view(960, 560, 1 + 0.02 * v, () => { back("pl-quan-ngay", v); face("pg-cau", 520, 1040, 720, -1); face("pg-co", 1400, 1040, 720, 1); }); hour("10 GIỜ", v); }
      else {
        const buzz = line === 2 ? sm(1.6, 1.7, v) * (1 - sm(3.6, 4, v)) : 0, t = line === 2 ? v + 9 : v;
        soft(9, () => back("pl-quan-ngay", 5)); dim(0.2);
        crt(500, 960, 820, () => chatWindow("Yahoo! chat", [[0.8, "anh", "anh đang ở Hà Nội", "#1f4f7a"], [3.8, "em", "em đang ở Sài Gòn", "#a0306a"], [10.2, "anh", "BUZZ!!!", "#c0261c"]], t));
        crt(1420, 960 + 6 * buzz * Math.sin(v * 70), 820, () => chatWindow("Yahoo! chat", [[1.1, "anh", "anh đang ở Hà Nội", "#1f4f7a"], [3.5, "em", "em đang ở Sài Gòn", "#a0306a"], [10.6, "anh", "BUZZ!!!", "#c0261c"]], t, { shake: 16 * buzz }));
      }
    },
    chat2(u, line, v) {
      if (line === 0) { const turned = v > 0.5; view(960, 600, 1.12, () => { back("pl-quan-ngay", 5); face("pg-cau", 540, 1040 - (turned ? 26 * Math.exp(-5 * (v - 0.5)) : 0), 720, turned ? 1 : -1); face("pg-co", 1380, 1040 - (turned ? 26 * Math.exp(-5 * (v - 0.5)) : 0), 720, turned ? -1 : 1); }); }
      else if (line === 1) closeUp("pg-chu-ba-mat", v, () => back("pl-quay", 5, 1.04), { x: 1080 });
      else view(960 - 330 * sm(0.5, 5, v), 600, 1 + 0.5 * sm(0.5, 5, v), () => room(v));
    },
  }),
  part(["trua1", "trua2", "trua3", "trua4", "trua5"], {
    trua1(u, line, v) {
      if (line === 0) { view(960, 580, 1.05 + 0.02 * v, () => { street(v, { light: "rgba(255,240,190,.16)" }); }); clock(1560, 330, 170, 12); hour("12 GIỜ TRƯA", v); }
      else { soft(8, () => back("pl-quan-sang", 5)); face("pg-me-con", line === 1 ? 1290 : 470, (line === 1 ? 1950 : 1240) + talk(v), line === 1 ? 1750 : 1350, -1); }
    },
    trua2(u, line, v) {
      if (line === 0) view(960, 580, 1.04, () => { back("pl-quan-ngay", v); face("pg-me-con", 1240 - 60 * v, 1040 + walk(v), 860, -1); });
      else if (line === 1) { const k = sm(3.2, 3.6, v); if (k < 1) view(960, 580, 1.08, () => street(v, { light: "rgba(255,240,190,.12)", on: () => face("pg-me-con", 1080 - 70 * v, 985 + walk(v), 470, -1) })); else closeUp("pg-be-mat", v - 3.4, () => room(5, { son: null }), { x: 1200, push: 0.03 }); }
      else { soft(8, () => street(3)); face("pg-me-con", 1290, 1950 + talk(v), 1750, -1); }
    },
    trua3(u, line, v) {
      const k = line === 0 ? sm(0.2, 2.4, v) : 1;
      if (line === 1) closeUp("pg-be-mat", v, () => corner(3, null), { x: 960 });
      else view(960, 580, line === 2 ? 1.2 + 0.03 * v : 1.03, () => { corner(v, "pg-be-ghe", 1240); face("pg-chu-ba-mi", 100 + 400 * k, 1050 + (k < 1 ? walk(v) : 0), 830, 1); });
    },
    trua4(u, line, v) {
      if (line === 0) view(980, 760, 1.5 + 0.35 * sm(0, 3.5, v), () => corner(v));
      else if (line === 1) closeUp("pg-chu-ba-mat", v, () => corner(3, null), { x: 760, dir: 1 });
      else closeUp("pg-be-mat", v, () => corner(3, null), { x: 960, push: 0.035 });
    },
    trua5(u, line, v) { view(960, 560, 1.3 - 0.25 * sm(0, 4, u), () => { corner(v); face("pg-chu-ba", 360 - 170 * u, 1060 + walk(v), 830, -1); }); },
  }),
  part(["dien1", "dien2", "dien3", "dien4", "dien5"], {
    dien1(u, line, v) {
      const off = 1.15;
      if (u < off) { room(u, { between: () => P("pg-dam-dong", 1010, 900, 560) }); hour("2 GIỜ CHIỀU", u + 0.3); }
      else { out.save(); if (line === 1) jolt(9 * Math.max(0, 1 - v)); back("pl-mat-dien", u); dim(0.62 - 0.45 * sm(off, off + 3.5, u)); if (line > 0) P("pg-dam-dong", 980, 1010 + (line === 1 ? hop(v, 12, 30) : 0), 900); if (line === 2) dim(0.1); out.restore(); }
    },
    dien2(u) { back("pl-mat-dien", u + 5); const k = sm(0.6, 4.6, u); P("pg-dam-dong", 980 + 640 * k, 1010 - 90 * k + walk(u), 900 - 380 * k, { alpha: 1 - sm(3.9, 4.7, u) }); },
    dien3(u, line, v) {
      const two = () => { room(8, { place: "pl-mat-dien", father: "pg-thanh-ngoi", son: "pg-be-guc" }); dim(0.12); };
      if (line === 0) view(960, 540, 1.02 + 0.02 * v, () => { back("pl-mat-dien", 8); });
      else if (line === 1) view(1000, 600, 1.04 + 0.02 * v, two);
      else view(960 - 400 * sm(0, 2.6, v), 620, 1.08 + 0.55 * sm(0, 3.6, v), two);
    },
    dien4(u, line, v) {
      if (line === 1) closeUp("pg-thanh-mat", v, () => back("pl-mat-dien", 8), { x: 860, dark: 0.3 });
      else if (line === 0) view(860, 580, 1.12, () => { room(8, { place: "pl-mat-dien", father: "pg-thanh-ngoi", son: null }); face("pg-chu-ba", 1130, 1060 + talk(v), 850, -1); dim(0.12); });
      else closeUp("pg-chu-ba-mat", v, () => back("pl-mat-dien", 8), { x: 1100, dark: 0.3 });
    },
    dien5(u) { const shake = u > 4.2 ? 3 * Math.sin(u * 40) : 0; view(960, 560 + 170 * sm(3.6, 5.6, u), 1.1 + 0.6 * sm(3.6, 5.6, u), () => { back("pl-goc", 5, 1.2); face("pg-be-guc", 960 + shake, 1040, 720, -1); cover("rgba(16,22,38,.45)"); }); },
  }),
  part(["diem1", "diem2", "diem3", "diem4"], {
    diem1(u, line, v) {
      if (line === 0) { const k = sm(0.8, 3, v); view(960, 580, 1.04, () => { back(v < 0.7 ? "pl-mat-dien" : "pl-quan-ngay", v); face("pg-si-tu", 1750 - 700 * k, 1050 + (k < 1 ? hop(v, 12, 20) : 0), 800, -1); }); hour("4 GIỜ", v); }
      else if (line === 1) view(960, 470, 1.55, () => { soft(8, () => back("pl-quan-ngay", 5)); face("pg-si-tu", 960, 1120 + talk(v), 900, -1); });
      else view(960, 560, 1.03 + 0.015 * v, () => { back("pl-quan-ngay", v); face("pg-chu-ba", 560, 1060 + talk(v), 850, 1); face("pg-si-tu", 1330, 1050, 790, -1); });
    },
    diem2(u) { view(960, 540, 1 + 0.022 * u, () => { soft(9, () => back("pl-quan-ngay", 5)); dim(0.2); crt(960, 850, 900, () => lookUp(u, 0)); P("pg-dam-dong", 960, 1790 - 90 * sm(0.8, 2.4, u), 1500); }); },
    diem3(u, line, v) {
      if (line === 0) { soft(9, () => back("pl-quan-ngay", 5)); dim(0.2); const k = 1 + 0.08 * (1 - pop(0, v)); crt(960, 905, 960 * k, () => lookUp(v, v > 0.15)); }
      else closeUp("pg-si-tu-goi", v, () => back("pl-quay", 5, 1.04), { x: 980, push: line === 2 ? 0.04 : 0.02, rot: 0.01 * Math.sin(v * 12) });
    },
    diem4(u, line, v) {
      if (line === 0) { const k = sm(2, 3.6, v); view(960 - 380 * k, 600, 1.02 + 0.6 * k, () => room(v, { between: () => P("pg-dam-dong", 1000, 960 + hop(v, 10, 16), 640) })); }
      else closeUp("pg-thanh-mat", v, () => back("pl-quan-ngay", 5), { x: 860, push: 0.03 });
    },
  }),
  part(["tui1", "tui2", "tui3", "tui4", "tui5", "tui6"], {
    tui1(u, line, v) {
      if (line === 0) { if (v < 2) { view(700, 560, 1.15, () => { back("pl-quan-ngay", 5); face("pg-thanh-dung", 620, 1050, 800, -1); }); clock(1450, 340, 180, 17); } else { const k = (v - 2) / 2.7; street(5, { light: "rgba(255,150,80,.14)", on: () => face("pg-thanh-xe", 980 - 900 * k, 1000, 430, -1) }); } hour("5 GIỜ CHIỀU", v); }
      else if (line === 1) view(960, 540, 1.06 + 0.01 * v, () => street(5, { light: "rgba(255,150,80,.14)", on: () => face("pg-be-dua", 1080, 985, 400, -1) }));
      else counter(v, { guest: "pg-be-dua", v, guestTalks: 1 });
    },
    tui2(u, line, v) { closeUp("pg-chu-ba-mat", v, () => back("pl-quay", 5, 1.04), { x: 1080 }); },
    tui3(u) {
      const said = len("tui3");
      if (u < said) closeUp("pg-be-dua", u, () => back("pl-quay", 5, 1.04), { x: 820, h: 1900, y: 2060, dir: 1, push: 0.03 });
      else view(960 - 330 * sm(said, said + 2.6, u), 610, 1.06 + 0.4 * sm(said, said + 3, u), () => old(() => room(5)));
    },
    tui4(u, line, v) {
      if (line === 0) { old(() => view(960, 600, 1.06, () => { road(5); face("pg-be-dung", 420 + 210 * v, 1010 + hop(v, 12, 24), 560, 1); })); }
      else if (line === 1) { const n = Math.floor(v / 0.9) % 2; old(() => (n ? street(5, { on: () => face("pg-thanh-xe", 900, 1000, 430, -1) }) : view(620, 600, 1.2, () => room(5, { son: null })))); }
      else closeUp("pg-chu-ba-buon", v, () => back("pl-quay", 5, 1.04), { x: 1060 });
    },
    tui5(u, line, v) {
      if (line === 0) counter(v, { guest: "pg-be-dua", v });
      else closeUp("pg-be-noi", v, () => back("pl-quay", 5, 1.04), { x: 900, dir: 1, push: 0.025, dark: 0.3 });
    },
    tui6(u, line, v) {
      if (line === 0) counter(v, { guest: "pg-be-dua", v, guestTalks: 1 });
      else if (v < 2.4) closeUp("pg-be-noi", v, () => back("pl-quay", 5, 1.04), { x: 900, dir: 1 });
      else if (v < 4.2) old(() => closeUp("pg-thanh-cuoi", v, () => back("pl-quan-ngay", 5), { x: 900 }));
      else view(960, 620, 1.05 + 0.05 * (v - 4.2), () => { soft(5, () => back("pl-quay", 5, 1.04)); cover("rgba(255,140,80,.12)"); face("pg-chu-ba", 1340, 1330, 1080, -1); P("pc-hop-dong", 640, 960, 470); });
    },
  }),
  part(["toi1", "toi2", "toi3", "toi4", "toi5"], {
    toi1(u, line, v) {
      const busy = () => { nightRoom(u); glow(960, 420, 700, u, 0.12); face("pg-cau", 330, 1050, 620, -1); P("pg-hoc-tro", 1430, 1050 + hop(u, 7, 8), 900); P("pg-dam-dong", 860, 930, 480); };
      if (line === 0) { view(960 + 160 * Math.sin(u * 0.35), 600, 1.14, busy); hour("BUỔI TỐI", u); }
      else if (line === 1) view(1430, 700, 1.7, busy);
      else if (v < 3) closeUp("pg-chu-ba-buon", v, busy, { x: 1060, dark: 0.35 });
      else view(620, 640, 1.2 + 0.12 * (v - 3), () => { nightRoom(u); face("pc-ban-trong", FATHER.x, FATHER.y, 560, -1); dim(0.15); });
    },
    toi2(u) {
      soft(12, () => nightRoom(5)); dim(0.55);
      out.save(); out.strokeStyle = "#f3ead2"; out.lineWidth = 9; out.lineCap = "round";
      for (let n = 0; n < 30; n++) { if (u < 0.2 + n * 0.09) break; const g = Math.floor(n / 5), i = n % 5, x = 430 + (g % 3) * 400, y = 290 + Math.floor(g / 3) * 290; out.beginPath(); if (i < 4) { out.moveTo(x + i * 52, y); out.lineTo(x + i * 52 - 6, y + 170); } else { out.moveTo(x - 40, y + 130); out.lineTo(x + 196, y + 30); } out.stroke(); }
      out.restore(); cover(`rgba(14,16,22,${0.8 * sm(3.4, 4.8, u)})`);
    },
    toi3(u, line, v) {
      if (line === 0) { if (v < 2.6) { street(5, { shutter: 1 - 0.8 * sm(0.3, 2.4, v), light: "rgba(12,18,44,.62)" }); } else counterBox(v - 2.6, 0); hour("11 GIỜ ĐÊM", v); }
      else counterBox(v + 3.5, sm(2.6, 3.8, v));
    },
    toi4(u, line, v) {
      soft(12, () => back("pl-quay", 5, 1.04)); dim(0.55);
      const k = line === 0 ? 0 : v;
      view(960, 520, 1 + 0.012 * u, () => note(960, 470, 1240, line === 0 ? 0.001 + sm(0.8, 1.8, v) : 1 + 4 * Math.min(1, k / 5.2)));
    },
    toi5(u, line, v) {
      soft(12, () => back("pl-quay", 5, 1.04)); dim(0.6);
      if (line < 2) {
        const who = line === 0 ? (v < 1.3 ? 1 : v < 2.6 ? 2 : 3) : 3;
        const slot = (n, x, draw) => { if (who < n) return; const k = Math.min(1, pop(0, n === 1 ? u : u - (n - 1) * 1.3)); out.save(); out.translate(x, 470); out.scale(k, k); out.fillStyle = "#d8d2c0"; out.shadowColor = "rgba(0,0,0,.5)"; out.shadowBlur = 24; out.fillRect(-260, -330, 520, 660); out.shadowColor = "transparent"; out.beginPath(); out.rect(-245, -315, 490, 630); out.clip(); out.fillStyle = "#7d8796"; out.fillRect(-245, -315, 490, 630); draw(); out.restore(); };
        slot(1, 400, () => face("pg-thanh-mat", 0, 330, 590, 1)); slot(2, 960, () => face("pg-be-noi", 0, 330, 590, -1)); slot(3, 1520, () => note(0, 0, 440, 5, -0.05));
      } else view(960, 560, 1.02 + 0.03 * v, () => { P("pc-hop-com", 700, 930, 720); note(1370, 520, 620, 5, 0.05); });
    },
  }),
  part(["mai1", "mai2", "mai3", "mai4"], {
    mai1(u, line, v) {
      if (line === 0) { const k = sm(0, 2.6, v); view(960, 560, 1.06, () => { back("pl-quan-sang", 5); face("pg-thanh-dung", 960 - 260 * k, 820 + 240 * k + (k < 1 ? walk(v) : 0), 430 + 370 * k, -1); }); hour("7 GIỜ SÁNG HÔM SAU", v); }
      else if (line === 1) view(960, 560, 1.12, () => { back("pl-quan-sang", 5); face("pg-chu-ba", 560, 1060, 830, 1); face("pg-thanh-dung", 1260, 1060 + talk(v), 830, -1); });
      else { soft(9, () => back("pl-quan-sang", 5)); crt(960, 905, 940 + 12 * v, () => {}, 0); }
    },
    mai2(u, line, v) {
      if (line === 0) view(960, 560, 1.02 + 0.05 * v, () => { soft(10, () => back("pl-quan-sang", 5)); out.fillStyle = "#9b7248"; out.fillRect(-100, 760, 2200, 500); P("pc-hop-dong", 760, 900, 640); note(1230, 560, 620, 5, 0.06); });
      else closeUp("pg-thanh-doc", v, () => back("pl-quan-sang", 5), { x: 960, push: 0.022, rot: line === 1 ? 0.012 * Math.sin(v * 1.6) : 0 });
    },
    mai3(u) {
      if (u < 3.3) closeUp("pg-chu-ba-buon", u, () => back("pl-quan-sang", 5), { x: 840, dir: 1 });
      else view(960 - 60 * sm(3.6, 6.4, u), 620, 1.1 + 0.55 * sm(3.6, 6.4, u), () => { corner(u, null); face("pc-ban-trong", 960, 1040, 640, -1); face("pc-mu", 985, 700, 95, -1); });
    },
    mai4(u, line, v) {
      if (line === 0) closeUp("pg-thanh-mu", v, () => corner(5, null), { x: 960, push: 0.03 });
      else if (v < 3) street(5, { light: "rgba(255,206,130,.12)", on: () => face("pg-thanh-xe", 1000 - 290 * v, 1000, 430, -1) });
      else view(960, 580, 1.02 + 0.01 * v, () => { road(v); face("pg-thanh-xe", 1650 - 230 * (v - 3), 1010 + 3 * Math.sin(v * 9), 560, -1); });
    },
  }),
  part(["cuoi1", "cuoi2"], {
    cuoi1(u, line, v) {
      const pair = () => { back("pl-quan-ngay", u); face("pg-thanh-may", 1330, 1050, 700, 1); face("pg-be-choi", 620, 1050, 640, 1); };
      if (line === 0) { const k = sm(0, 2.6, v); view(960, 560, 1.05, () => { back("pl-quan-sang", 5); face("pg-thanh-dung", 960 - 300 * k, 830 + 220 * k + (k < 1 ? walk(v) : 0), 440 + 340 * k, -1); face("pg-be-dung", 1040 + 40 * k, 830 + 220 * k + (k < 1 ? hop(v + 0.2, 10, 14) : 0), 320 + 250 * k, -1); }); hour("CUỐI NĂM ĐÓ", v); }
      else if (line === 1) view(960, 580, 1.03 + 0.03 * v, pair);
      else view(620, 720, 1.7, pair);
    },
    cuoi2(u) { closeUp("pg-thanh-cuoi", u, () => back("pl-quan-ngay", 5), { x: 900, push: 0.03 }); },
  }),
  part(["kết"], { "kết"(u, line, v) {
    const turn = window.CUT.find((c) => c.label === "kết").lines[0].dur;
    if (u < turn) view(960, 560, 1.03, () => { road(u); face("pg-thanh-dung", 1240 - 60 * u, 1010 + walk(u), 600, -1); face("pg-be-dung", 1470 - 60 * u, 1010 + hop(u + 0.2, 9, 14), 430, -1); });
    else view(986, 600, 1.02 + 0.012 * (u - turn), () => street(5, { shutter: 1 - sm(turn + 1, turn + 7, u), light: `rgba(20,26,58,${0.2 + 0.35 * sm(turn, turn + 8, u)})` }));
    title(pop(len("kết") + 0.5, u, 0.6));
  } }),
];
// chú Ba's counter at night with the lunch box open on it; the note comes out from under the lid as `k` goes to 1
function counterBox(t, k) {
  view(960, 600, 1.02 + 0.02 * t, () => { back("pl-quay", 5, 1.04); dim(0.5); glow(960, 640, 760, t, 0.3, "255,214,150"); P("pc-hop-com", 900 - 180 * k, 1000, 800); if (k > 0) note(1100 + 260 * k, 720 - 180 * k, 240 + 330 * k, 5, 0.3 * (1 - k) + 0.05); });
}

// no engine card: it would cover the last shot from its first second, so title() closes the story as it opened it
start({ plates: PLATES, cuts: CUTS, scenes: SCENES });
