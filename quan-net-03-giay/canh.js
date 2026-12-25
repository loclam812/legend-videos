// The scenes of "Chuyện quán net chú Ba", "Mẹ của Tùng". The engine is giay/may.js; the layers are listed in anh.js. Real
// life in grey paper: the old woman at PC 5, chú Ba beside her, and the game's chat on PC 5's screen drawn by code as a
// plain window, and his character, our own swordsman in our own town in the look of the games of that time (nothing of the real game is shown). The first tag is on screen from frame 0.
const PLATES = ["pl-quan-net", "pl-thanh"];
const CUTS = ["pg-ba-may", "pg-ba-mat", "pg-ba-cuoi", "pg-tung", "pg-hiep-khach", "pg-chu-ba", "pc-crt"];
// which way the generated pieces face, found by looking at them: 1 means the piece faces left as generated
const LEFT = { "ba-may": 0, "ba-mat": 0, "ba-cuoi": 0, "tung": 1, "chu-ba": 1 };
// the black screen inside pc-crt's visible box: [left, top, width, height] as fractions, measured on the image (Vô Đối episode 1)
const SCREEN = [0.108, 0.138, 0.79, 0.642];
const NICK = "Tùng_ĐẹpTrai";
const GUILD = [["Gió_Bắc", "Chào bác!"], ["TiểuLong", "Bác ngủ sớm nhé."], ["Hắc_Ưng", "Tùng sắp về rồi bác ơi."]];
const ASK = ["Gió_Bắc", "Tùng ơi, sao im thế?"];
const ANSWER = ["Bác là mẹ Tùng.", "Tùng đi bộ đội rồi."];
const WELCOME = ["Gió_Bắc", "TiểuLong", "Hắc_Ưng", "MâyHồng", "KiếmSầu", "LãoĐao"];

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
// her face alone, lit by the screen she looks at on the right
const close = (name, t) => push(t, 1.02, 0.03, 540, 1200, () => {
  cafe(t); dim(0.35);
  const g = out.createRadialGradient(1080, 1000, 60, 1080, 1000, 800); g.addColorStop(0, "rgba(170,205,235,.5)"); g.addColorStop(1, "rgba(170,205,235,0)");
  out.save(); out.fillStyle = g; out.fillRect(0, 0, 1080, 1920); out.restore();
  face(name, 440, 1980, 1450, 1);
});
const alone = (ts) => { cafe(ts); face("pg-ba-may", 560, 1640, 640, 1); };
// PC 5's monitor, close, with fn drawing the screen's contents into the clipped box (sx, sy, sw, sh)
function monitor(ts, fn) {
  const k = 1 + 0.02 * ts;
  out.save(); out.translate(540, 900); out.scale(k, k); out.translate(-540, -900);
  cafe(ts);
  const w = 900, h = tall("pc-crt", w), x0 = 540 - w / 2, top = 1350 - h;
  P("pc-crt", 540, 1350, w);
  const [sx, sy, sw, sh] = [x0 + SCREEN[0] * w, top + SCREEN[1] * h, SCREEN[2] * w, SCREEN[3] * h];
  out.save(); out.beginPath(); out.rect(sx, sy, sw, sh); out.clip();
  const g = out.createLinearGradient(sx, sy, sx, sy + sh); g.addColorStop(0, "#22303a"); g.addColorStop(1, "#141a20");
  out.fillStyle = g; out.fillRect(sx, sy, sw, sh);
  fn(sx, sy, sw, sh);
  out.restore();
  out.restore();
}
// a plain guild chat box: rows of [name, text, alpha], newest at the bottom
function guild(sx, sy, sw, sh, rows, title = "Kênh bang") {
  const x = sx + sw * 0.05, y = sy + sh * 0.08, w = sw * 0.9, h = sh * 0.84;
  out.fillStyle = "rgba(10,12,16,.75)"; out.fillRect(x, y, w, h);
  out.strokeStyle = "#c9a25a"; out.lineWidth = 3; out.strokeRect(x, y, w, h);
  out.fillStyle = "#c9a25a"; out.font = `800 36px ${UI_FONT}`; out.textAlign = "left"; out.fillText(title, x + 20, y + 46);
  rows.forEach(([name, text, alpha = 1], n) => {
    out.save(); out.globalAlpha = alpha; out.font = `800 34px ${UI_FONT}`;
    out.fillStyle = name ? "#7fd18b" : "#f2d27a"; const who = name ? `${name}: ` : "";
    out.fillText(who, x + 24, y + 110 + 54 * n);
    out.fillStyle = "#eef0f3"; out.fillText(text, x + 24 + out.measureText(who).width, y + 110 + 54 * n);
    out.restore();
  });
}
// the son's character standing in the town square, his name over his head, with a plain game bar along the bottom
function town(sx, sy, sw, sh, ts) {
  const img = L["pl-thanh"], k = Math.max(sw / img.width, sh / img.height) * 1.12;
  out.drawImage(img, sx + sw / 2 - (img.width * k) / 2, sy + sh * 0.46 - (img.height * k) / 2, img.width * k, img.height * k);
  const x = sx + sw / 2, y = sy + sh * 0.79, h = sh * 0.5 + 2 * Math.sin(ts * 2);
  out.fillStyle = "rgba(0,0,0,.35)"; out.beginPath(); out.ellipse(x, y - 4, 56, 15, 0, 0, Math.PI * 2); out.fill();
  P("pg-hiep-khach", x, y, wide("pg-hiep-khach", sh * 0.5), { shadow: 0 });
  out.font = `800 34px ${UI_FONT}`; out.textAlign = "center"; out.lineWidth = 7; out.strokeStyle = "#1a1408"; out.lineJoin = "round";
  out.strokeText(NICK, x, y - h - 30); out.fillStyle = "#ffe27a"; out.fillText(NICK, x, y - h - 30);
  out.fillStyle = "#1a1408"; out.fillRect(x - 52, y - h - 20, 104, 12); out.fillStyle = "#d8352a"; out.fillRect(x - 49, y - h - 17, 98, 6);
  const by = sy + sh * 0.88;
  out.fillStyle = "rgba(38,28,18,.94)"; out.fillRect(sx, by, sw, sh * 0.12); out.fillStyle = "#c9a25a"; out.fillRect(sx, by, sw, 4);
  [["#c22d24", 0.07], ["#2b62c4", 0.93]].forEach(([colour, f]) => {
    out.fillStyle = colour; out.strokeStyle = "#c9a25a"; out.lineWidth = 5; out.beginPath(); out.arc(sx + sw * f, by + 18, 36, 0, Math.PI * 2); out.fill(); out.stroke();
  });
  out.strokeStyle = "#c9a25a"; out.lineWidth = 3;
  for (let n = 0; n < 8; n++) { out.fillStyle = "#17110a"; out.fillRect(sx + sw * 0.2 + n * 54, by + 14, 44, 44); out.strokeRect(sx + sw * 0.2 + n * 54, by + 14, 44, 44); }
}
// the notebook page with his account written in it
function notebook(x, y) {
  out.save(); out.translate(x, y); out.rotate(-0.05);
  out.fillStyle = "#ece8dd"; out.strokeStyle = "#2a2c31"; out.lineWidth = 5; out.fillRect(-300, -170, 600, 340); out.strokeRect(-300, -170, 600, 340);
  out.strokeStyle = "rgba(60,90,140,.35)"; out.lineWidth = 2; for (let n = 0; n < 6; n++) { out.beginPath(); out.moveTo(-280, -110 + n * 50); out.lineTo(280, -110 + n * 50); out.stroke(); }
  out.fillStyle = "#24304a"; out.font = `700 44px ${UI_FONT}`; out.textAlign = "left";
  out.fillText(`nick: ${NICK}`, -260, -60); out.fillText("mk: ••••••••", -260, 40);
  out.restore();
}
const fade = (u, at) => Math.min(1, Math.max(0, (u - at) / 0.3));

const SCENES = [
  // frame 0: her face; then the one character she looks at
  { shots: ["mo"], draw(ts, i, u, line) {
    if (line === 0) { close("pg-ba-mat", ts); tag("KHÔNG BIẾT CHƠI GAME", 60, 330, -0.05, 1, 62); }
    else if (u < firstLine("mo") + 1.6) push(ts, 1.3, 0.04, 560, 1300, () => alone(ts));
    else monitor(ts, (sx, sy, sw, sh) => town(sx, sy, sw, sh, ts));
  } },
  // her son is away in the army; his password in his notebook
  { shots: ["con"], draw(ts, i, u, line) {
    if (line === 0) {
      push(0, 1.45 + 0.04 * ts, 0, 600, 1250, () => alone(ts));
      tag("CON ĐI BỘ ĐỘI · 2 NĂM", 60, 560, -0.04, pop(0.3, ts), 58);
    } else {
      push(0, 1.0, 0, 540, 960, () => { cafe(ts); dim(0.45); });
      notebook(540, 1000);
      tag("MẬT KHẨU TRONG VỞ", 90, 640, -0.04, pop(0.3, u), 60);
    }
  } },
  // she only looks at his character standing in the town
  { shots: ["nhin"], draw(ts, i, u, line) {
    if (line === 0) {
      monitor(ts, (sx, sy, sw, sh) => town(sx, sy, sw, sh, ts));
      tag("CHỈ NGỒI NHÌN", 120, 380, -0.04, pop(0.6, ts), 64);
    } else {
      close("pg-ba-mat", u - firstLine("nhin"));
    }
  } },
  // the guild asks why Tùng is silent
  { shots: ["hoi"], draw(ts) {
    const said = durOf("hoi");
    monitor(ts, (sx, sy, sw, sh) => guild(sx, sy, sw, sh, [[ASK[0], ASK[1], fade(ts, said * 0.6)]]));
    tag("ĐÊM NÀO CŨNG ONLINE", 60, 380, -0.04, pop(0.3, ts), 58);
    tag("TÙNG ƠI?", 300, 1600, 0.04, pop(said * 0.65, ts), 70);
  } },
  // chú Ba types her answer
  { shots: ["go"], draw(ts) {
    const said = durOf("go"), cut = said * 0.35;
    if (ts < cut) {
      push(0, 1.05 + 0.03 * ts, 0, 540, 1350, () => {
        cafe(ts);
        face("pg-ba-may", 680, 1640, 620, 1);
        face("pg-chu-ba", 300, 1680, 820, 1);
      });
      tag("TÔI GÕ GIÚP", 90, 560, -0.04, pop(0.4, ts), 62);
    } else {
      const n = Math.floor((ts - cut) / 0.07), first = ANSWER[0].length;
      const rows = [ASK, [NICK, ANSWER[0].slice(0, n)]];
      if (n > first) rows.push([NICK, ANSWER[1].slice(0, n - first)]);
      monitor(ts, (sx, sy, sw, sh) => guild(sx, sy, sw, sh, rows));
      tag("BÁC LÀ MẸ TÙNG", 120, 1600, -0.04, pop(cut + 0.4, ts), 62);
    }
  } },
  // the guild greets her every night
  { shots: ["bang"], draw(ts) {
    const said = durOf("bang"), step = said / 4;
    if (ts > said * 0.78) { close("pg-ba-cuoi", ts - said * 0.78); return; }
    monitor(ts, (sx, sy, sw, sh) => guild(sx, sy, sw, sh, GUILD.map(([n, t], k) => [n, t, fade(ts, 0.6 + 0.75 * step * k)])));
    tag("ĐÊM NÀO CŨNG NHẮN", 90, 380, -0.04, pop(0.3, ts), 60);
  } },
  // the day he comes back: the whole guild is waiting
  { shots: ["kết"], draw(ts, i, u) {
    const said = durOf("kết"), first = firstLine("kết");
    if (u < first) { push(ts, 1.25, 0.04, 540, 1250, () => { cafe(ts); face("pg-tung", 540, 1660, 760, -1); }); return; }
    const rows = [["", `${NICK} đã đăng nhập.`, fade(u, 0.3)]];
    WELCOME.forEach((n, k) => rows.push([n, "Chào mừng Tùng về!", fade(u, first + 0.2 + 0.35 * k)]));
    monitor(ts, (sx, sy, sw, sh) => guild(sx, sy, sw, sh, rows));
    if (u > said + 0.3) dim(0.2);
    tag("CẢ BANG ĐÃ CHỜ", 120, 1600, -0.04, pop(first + 0.4, u), 62);
  } },
];

start({ plates: PLATES, cuts: CUTS, scenes: SCENES, card: ["Chuyện quán net chú Ba", "MẸ CỦA TÙNG", ""] });
