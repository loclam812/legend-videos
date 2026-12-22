// The scenes of Vô Đối, episode 28 (Lv 75), "Mùa hè cuối". The engine is giay/may.js; the layers are listed in anh.js.
// Real life is grey paper at chú Ba's, his notice of episode 27 on the shutter; the server channel is flat, over the
// lobby. The room of twenty PCs, the invitation and the answers are drawn by code. The premise strip of episode 26 stays
// at the top; the first tag does not pop in.
const NICK = "x_VôĐối_x";
const PLATES = ["pl-quan-net", "pl-sanh"];
const CUTS = ["pg-gai-dung", "pg-coi-may", "pg-coi-may-nghi", "pg-coi-dung", "pg-tuan-cho", "pg-chu-ba", "pc-crt"];
// which way the generated pieces face, found by looking at them: 1 means the piece faces left as generated
const LEFT = { "gai-dung": 1, "coi-may": 1, "coi-may-nghi": 1, "coi-dung": 1, "tuan-cho": 1, "chu-ba": 1 };
// the black screen inside pc-crt's visible box: [left, top, width, height] as fractions, measured on the image (episode 1)
const SCREEN = [0.108, 0.138, 0.79, 0.642];

const wide = (name, height) => (height * L[name].w) / L[name].h;
function push(t, k0, rate, cx, cy, fn) {
  const k = k0 + rate * t;
  out.save(); out.translate(cx, cy); out.scale(k, k); out.translate(-cx, -cy); fn(); out.restore();
}
// a real-life piece facing `dir` (1 right, -1 left)
const face = (name, x, y, height, dir, opts = {}) => P(name, x, y, wide(name, height), { ...opts, flip: (LEFT[name.slice(3)] === 1) === (dir > 0) ? 1 : 0 });
const durOf = (label) => window.CUT.find((c) => c.label === label).lines.reduce((sum, l) => sum + l.dur, 0);
const firstLine = (label) => window.CUT.find((c) => c.label === label).lines[0].dur;
const dim = (a) => { out.save(); out.fillStyle = `rgba(20,22,28,${a})`; out.fillRect(0, 0, 1080, 1920); out.restore(); };
// drawn enlarged: the plate came back on a sheet of paper with a pale border
const cafe = (ts) => {
  out.save(); out.translate(540, 960); out.scale(1.14, 1.14); out.translate(-540, -960); plate("pl-quan-net", ts, 9); out.restore();
  out.save(); out.fillStyle = "#16181c"; out.fillRect(0, 1500, 1080, 420); out.restore();
};
// chú Ba's handwritten notice, centred at (x, y), `w` wide
function notice(x, y, w) {
  const h = w * 0.74, u = w / 100;
  out.save(); out.translate(x, y); out.rotate(-0.025);
  out.shadowColor = "rgba(0,0,0,.45)"; out.shadowBlur = 3 * u; out.shadowOffsetY = u;
  out.fillStyle = "#f6efdc"; out.fillRect(-w / 2, -h / 2, w, h);
  out.shadowColor = "transparent";
  out.fillStyle = "rgba(200,190,150,.85)";
  for (const s of [-1, 1]) { out.save(); out.translate(s * w * 0.44, -h * 0.46); out.rotate(s * 0.7); out.fillRect(-7 * u, -2.5 * u, 14 * u, 5 * u); out.restore(); }
  out.textAlign = "center"; out.fillStyle = "#23262d";
  out.font = `800 ${11 * u}px ${UI_FONT}`; out.fillText("THÔNG BÁO", 0, -h * 0.22);
  out.fillStyle = "#a32626"; out.font = `800 ${10.5 * u}px ${UI_FONT}`; out.fillText("HẾT HÈ NÀY", 0, h * 0.06);
  out.fillText("QUÁN NGHỈ HẲN", 0, h * 0.3);
  out.restore();
}
// the series premise, for a viewer who has not seen the earlier episodes
const premise = () => {
  out.save();
  out.fillStyle = "rgba(20,22,28,.8)"; out.fillRect(0, 200, 1080, 150);
  out.fillStyle = "#fbf3df"; out.textAlign = "center"; out.font = `800 50px ${UI_FONT}`;
  out.fillText("Ở lớp, tôi là thằng Còi.", 540, 262);
  out.fillText("Trong game, tôi là Vô Đối, top server.", 540, 325);
  out.restore();
};

// Minh at the shutter with chú Ba, under the notice
const door = (ts) => {
  cafe(ts);
  notice(865, 740, 300);
  face("pg-coi-dung", 230, 1700, 700, 1);
  face("pg-chu-ba", 640, 1690, 790, -1);
};
// the friends who know, Minh between them, looking at whoever speaks
const friends = (ts, dir) => {
  cafe(ts);
  face("pg-gai-dung", 210, 1700, 770, 1);
  face("pg-coi-dung", 540, 1700, 700, dir);
  face("pg-tuan-cho", 870, 1710, 790, -1);
};
// twenty monitors in five rows of four, those in ON lit from the time `at`
const ON = [6, 9, 10, 15];
function room(ts, at) {
  const w = 180, h = tall("pc-crt", w);
  for (let n = 0; n < 20; n++) {
    const x = 165 + 250 * (n % 4), y = 600 + 172 * Math.floor(n / 4);
    P("pc-crt", x, y, w, { shadow: 0 });
    const a = ON.includes(n) ? Math.min(1, Math.max(0, (ts - at - 0.15 * ON.indexOf(n)) / 0.15)) : 0;
    if (a <= 0) continue;
    out.save(); out.globalAlpha = a; out.fillStyle = "#7fe3ff"; out.shadowColor = "#7fe3ff"; out.shadowBlur = 40;
    out.fillRect(x - w / 2 + SCREEN[0] * w, y - h + SCREEN[1] * h, SCREEN[2] * w, SCREEN[3] * h);
    out.restore();
  }
}
const INVITE = ["Tối thứ Bảy này,", "Vô Đối ngồi ở quán chú Ba.", "Quán sắp nghỉ. Ai muốn solo thì tới."];
// the server channel over the lobby: his invitation, typed letter by letter from `at`
function invite(ts, at) {
  out.save(); out.fillStyle = "rgba(10,8,30,.86)"; out.strokeStyle = NEON.gold; out.lineWidth = 5;
  out.beginPath(); out.roundRect(60, 480, 960, 560, 26); out.fill(); out.stroke(); out.restore();
  glowText("KÊNH TOÀN SERVER", 540, 560, 54, NEON.gold);
  badge(75, NICK, 540, 670, 1.2);
  let left = Math.floor((ts - at) / 0.03);
  INVITE.forEach((text, n) => {
    if (left > 0) glowText(text.slice(0, left), 540, 790 + 84 * n, 46, NEON.white);
    left -= text.length;
  });
}
const ANSWERS = [[0.2, "Mây_Trắng", "tới!"], [0.6, "KingDance", "tới."], [0.9, "HotGirl_9x", "em tới ^^"], [1.1, "Boy_Lạnh", "Vô Đối thật hả???"], [1.3, "NhócCute", "quán đó ở đâu z"],
  [1.5, "Rồng_Đen", "tới, solo luôn"], [1.65, "Mưa_Buồn", "cho mình 1 vé"], [1.8, "TiểuYêu", "tới tới tới"], [1.95, "SaoBăng", "cả lớp mình tới"], [2.1, "Gió_Lạ", "tới!!!"]];

const SCENES = [
  // frame 0: he asks; chú Ba answers
  { shots: ["mo"], draw(ts, i, u, line) {
    if (line === 0) push(0, 1.08 + 0.03 * ts, 0, 400, 1300, () => door(ts));
    else push(0, 1.25 + 0.02 * ts, 0, 680, 1250, () => door(ts));
    if (line === 0) tag("SAO CHÚ ĐÓNG QUÁN?", 60, 420, -0.04, 1, 58);
    else tag("CÒN AI RA ĐÂY NỮA", 60, 420, -0.04, pop(firstLine("mo") + 1.6, u), 56);
    premise();
  } },
  // what the place is to him
  { shots: ["ai"], draw(ts) {
    push(0, 1.25 + 0.03 * ts, 0, 560, 1300, () => { cafe(ts); face("pg-coi-may-nghi", 520, 1640, 640, -1); });
    tag("Ở LỚP: THẰNG CÒI", 80, 620, -0.04, pop(0.4, ts), 56);
    tag("Ở ĐÂY: VÔ ĐỐI", 420, 760, 0.04, pop(2.2, ts), 62);
    premise();
  } },
  // twenty PCs, four lit
  { shots: ["dem"], draw(ts) {
    push(0, 1.0 + 0.01 * ts, 0, 540, 960, () => { cafe(ts); dim(0.72); room(ts, 1.3); });
    premise();
  } },
  // episode 3 in sepia: chú Ba lets him sit
  { shots: ["nho"], draw(ts, i, u, line) {
    out.save(); out.filter = "sepia(0.75) contrast(0.9) brightness(0.85)";
    push(0, 1.05 + 0.03 * ts, 0, 540, 1350, () => {
      cafe(ts);
      face("pg-coi-dung", 280, 1700, 680, 1);
      face("pg-chu-ba", 760, 1690, 790, -1);
    });
    out.restore();
    if (line === 0) tag("HẾT TIỀN NET", 80, 640, -0.04, pop(0.5, ts), 60);
    else tag("CHƠI FREE KHÔNG?", 380, 640, 0.04, pop(firstLine("nho") + 0.1, u), 60);
    premise();
  } },
  // the idea, and its price
  { shots: ["nghi"], draw(ts, i, u, line) {
    const [knows, idea] = window.CUT.find((c) => c.label === "nghi").lines.map((l) => l.dur);
    push(0, 1.05 + 0.02 * ts, 0, [540, 380, 700][line], 1300, () => friends(ts, line === 2 ? 1 : -1));
    if (line === 0) tag("CẢ HAI ĐỀU BIẾT", 80, 640, -0.04, pop(0.8, ts), 60);
    else if (line === 1) tag("CẢ SERVER SẼ TỚI", 80, 640, -0.04, pop(knows + 1.2, u), 60);
    else tag("LỘ NÓ THÌ SAO?", 480, 660, 0.04, pop(knows + idea + 0.1, u), 62);
    premise();
  } },
  // he decides, and types the invitation on the server channel
  { shots: ["go"], draw(ts) {
    const cut = durOf("go") - 0.1;
    if (ts < cut) {
      push(0, 1.3 + 0.05 * ts, 0, 620, 1300, () => { cafe(ts); face("pg-coi-may-nghi", 520, 1640, 640, -1); });
      tag("KHÔNG PHẢI ĐỂ ĐƯỢC NỂ", 100, 640, -0.04, pop(2.6, ts), 54);
    } else { plate("pl-sanh", ts, 4); invite(ts, cut + 0.2); }
    premise();
  } },
  // the server answers; then Tuấn does the sum
  { shots: ["kết"], draw(ts, i, u, line) {
    const said = durOf("kết"), first = firstLine("kết") + 0.5;
    if (u < first) {
      plate("pl-sanh", ts, 4);
      chat(ANSWERS, ts, 90, 560, 900, 8);
    } else {
      push(0, 1.12 + 0.03 * Math.min(u - first, 4), 0, 560, 1300, () => {
        cafe(ts);
        face("pg-tuan-cho", 270, 1710, 800, 1);
        face("pg-coi-may", 790, 1640, 580, -1);
      });
      tag("20 MÁY · 100 NGƯỜI", 90, 640, -0.04, pop(first + 0.6, u), 62);
      tag("VÔ ĐỐI NGỒI ĐÂU?", 400, 780, 0.04, pop(said - 0.8, u), 58);
    }
    if (u > said + 0.3) dim(0.25);
    premise();
    tag("TẬP 29 · MỘT TRĂM NGƯỜI", 110, 1590, -0.03, pop(said + 0.8, u), 56);
  } },
];

start({ plates: PLATES, cuts: CUTS, scenes: SCENES, card: ["Tập 28 · Lv 75", "VÔ ĐỐI", ""] });
