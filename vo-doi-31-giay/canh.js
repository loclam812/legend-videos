// The scenes of Vô Đối, episode 31 (Lv 80), "Server trống", the end of the series. The engine is giay/may.js; the layers
// are listed in anh.js. Real life is grey paper, the game is flat. The notice, the notebook of episode 1 and its last page,
// the friend list, the chat and the countdown to midnight are drawn by code. The premise strip is put in the past. The
// first frame is the last of episode 30 (FOUR, outside, notice and shutter are copied from its canh.js), and the friends
// vanish from it one by one as sixteen years go by; the last frame is the four there again, so the Short loops.
const BPM = 128; // keep in step with PIECES.dance2.bpm in giay/nhac.js: the HUD follows the music's beat grid
const NICK = "x_VôĐối_x";
const HOT = "HotGirl_9x";
const PLATES = ["pl-phong-moi", "pl-san-khau", "pl-quan-net"];
const CUTS = ["pg-dau-vui", "pg-dau-ngau", "pg-than-dung", "pg-than-a", "pg-than-b", "pg-than-c", "pg-than-sao", "pg-king",
  "pg-hotgirl", "pg-may-trang", "pg-minh-lon", "pg-bon-ban", "pg-tuan-mat-cuoi"];
const LEFT = { "tuan-mat-cuoi": 1 };
// where each body's neck is, for pasting the shared head (measured in episode 1)
const HEAD = { "pg-than-dung": [0.501, 0.435, 1.034], "pg-than-a": [0.472, 0.444, 0.935], "pg-than-b": [0.498, 0.446, 0.675], "pg-than-c": [0.47, 0.449, 0.983], "pg-than-sao": [0.494, 0.42, 0.79] };

const wide = (name, height) => (height * L[name].w) / L[name].h;
const me = (body, mood, x, y, height, opts) => avatar(body, `pg-dau-${mood}`, x, y, wide(body, height), HEAD[body], opts);
function push(t, k0, rate, cx, cy, fn) {
  const k = k0 + rate * t;
  out.save(); out.translate(cx, cy); out.scale(k, k); out.translate(-cx, -cy); fn(); out.restore();
}
const face = (name, x, y, height, dir, opts = {}) => P(name, x, y, wide(name, height), { ...opts, flip: (LEFT[name.slice(3)] === 1) === (dir > 0) ? 1 : 0 });
const durOf = (label) => window.CUT.find((c) => c.label === label).lines.reduce((sum, l) => sum + l.dur, 0);
const firstLine = (label) => window.CUT.find((c) => c.label === label).lines[0].dur;
const startOf = (label) => window.STARTS.find((s) => s[0] === label)[1];
const dim = (a) => { out.save(); out.fillStyle = `rgba(8,8,16,${a})`; out.fillRect(0, 0, 1080, 1920); out.restore(); };
const clamp = (x) => Math.min(1, Math.max(0, x));
// whatever fn draws, out of focus: the backdrop behind a close-up
const soft = (px, fn) => { out.save(); out.filter = `blur(${px}px)`; fn(); out.restore(); };
// a face filling the frame, looking `dir`, over `back` out of focus
const closeUp = (name, t, dir, back, { x = 540, y = 1960, height = 1440 } = {}) => {
  soft(14, back); dim(0.25);
  view(540, 960 - 6 * t, 1.02 + 0.025 * t, () => face(name, x, y, height, dir));
};
// drawn enlarged, as the grey plates come back on a sheet of paper with a pale border
const flat = (ts) => { out.save(); out.translate(540, 960); out.scale(1.14, 1.14); out.translate(-540, -960); plate("pl-phong-moi", ts, 9); out.restore(); };
// Minh's face in the light of his laptop
const nearHim = (ts, t) => view(560, 1190, 1.9 + 0.04 * t, () => { soft(5, () => flat(ts)); P("pg-minh-lon", 500, 1720, 740); });
const home = (ts) => { flat(ts); P("pg-minh-lon", 500, 1720, 740); };
// drawn enlarged: the plate came back on a sheet of paper with a pale border
const cafe = (ts) => {
  out.save(); out.translate(540, 960); out.scale(1.14, 1.14); out.translate(-540, -960); plate("pl-quan-net", ts, 9); out.restore();
  out.save(); out.fillStyle = "#16181c"; out.fillRect(0, 1500, 1080, 420); out.restore();
};
// chú Ba's handwritten notice, centred at (x, y), `w` wide; `old` (0 to 1) yellows it
function notice(x, y, w, old = 0) {
  const h = w * 0.74, u = w / 100;
  out.save(); out.translate(x, y); out.rotate(-0.025);
  out.shadowColor = "rgba(0,0,0,.45)"; out.shadowBlur = 3 * u; out.shadowOffsetY = u;
  out.fillStyle = `rgb(${246 - 40 * old},${239 - 62 * old},${220 - 100 * old})`; out.fillRect(-w / 2, -h / 2, w, h);
  out.shadowColor = "transparent";
  out.fillStyle = "rgba(200,190,150,.85)";
  for (const s of [-1, 1]) { out.save(); out.translate(s * w * 0.44, -h * 0.46); out.rotate(s * 0.7); out.fillRect(-7 * u, -2.5 * u, 14 * u, 5 * u); out.restore(); }
  out.textAlign = "center"; out.fillStyle = "#23262d";
  out.font = `800 ${11 * u}px ${UI_FONT}`; out.fillText("THÔNG BÁO", 0, -h * 0.22);
  out.fillStyle = "#a32626"; out.font = `800 ${10.5 * u}px ${UI_FONT}`; out.fillText("HẾT HÈ NÀY", 0, h * 0.06);
  out.fillText("QUÁN NGHỈ HẲN", 0, h * 0.3);
  out.restore();
}
// the cafe's closed shutter, as at the end of episode 30. `old` (0 to 1) rusts it, yellows the notice and lets it drop off
function shutter(old) {
  const y = 1500;
  for (let k = 0; k * 58 < y + 58; k++) {
    const top = y - (k + 1) * 58;
    out.fillStyle = k % 2 ? "#4d535d" : "#474d57"; out.fillRect(0, top, 1080, 58);
    out.fillStyle = "rgba(0,0,0,.35)"; out.fillRect(0, top + 50, 1080, 8);
    out.fillStyle = "rgba(255,255,255,.08)"; out.fillRect(0, top, 1080, 5);
  }
  // rust running down from the slats
  for (let n = 0; n < 60 && old > 0; n++) {
    const x = 1080 * rnd(n, 1), top = 58 * Math.floor((y / 58) * rnd(n, 2)), w = 7 + 22 * rnd(n, 3), h = Math.min(y - top, (50 + 230 * rnd(n, 4)) * old);
    const g = out.createLinearGradient(0, top, 0, top + h); g.addColorStop(0, `rgba(128,76,46,${0.7 * old})`); g.addColorStop(1, "rgba(128,76,46,0)");
    out.fillStyle = g; out.fillRect(x, top, w, h);
  }
  const drop = sm(0.62, 1, old);
  out.save(); out.beginPath(); out.rect(0, 0, 1080, y); out.clip();
  out.translate(540, 725 + 1200 * drop); out.rotate(0.5 * drop + 0.12 * sm(0.3, 0.6, old)); notice(0, 0, 470, old); out.restore();
  out.fillStyle = "#23262c"; out.fillRect(0, y - 26, 1080, 30);
}
const outside = (ts, old = 0) => { cafe(ts); shutter(old); dim(0.18); };
// the four from behind where episode 30 left them, as four strips of one picture: here(n) is how much of HotGirl, Minh,
// Tuấn and Mây_Trắng is left. The cuts are in the picture's own pixels; Mây_Trắng's sleeve overlaps Tuấn's arm.
const FOUR = { x: 540, y: 1740, w: 900 };
const EDGES = [[[0, 0], [0, 1024]], [[306, 0], [306, 1024]], [[507, 0], [507, 1024]], [[768, 0], [768, 400], [759, 446], [774, 456], [772, 530], [768, 1024]], [[1024, 0], [1024, 1024]]];
function group(here) {
  const l = L["pg-bon-ban"], s = FOUR.w / l.w;
  const at = ([px, py]) => [FOUR.x - FOUR.w / 2 + (px - l.x0) * s, FOUR.y - (l.y0 + l.h - py) * s];
  for (let n = 0; n < 4; n++) {
    if (here(n) <= 0) continue;
    out.save(); out.beginPath();
    [...EDGES[n], ...[...EDGES[n + 1]].reverse()].map(at).forEach(([x, y], k) => out[k ? "lineTo" : "moveTo"](x, y));
    out.closePath(); out.clip(); P("pg-bon-ban", FOUR.x, FOUR.y, FOUR.w, { alpha: here(n), shadow: 0 }); out.restore();
  }
}
function spot(x, color, t, alpha = 0.18) {
  out.save(); out.globalAlpha = alpha; out.fillStyle = color; out.globalCompositeOperation = "lighter";
  const sway = 120 * Math.sin(t * 1.3 + x);
  out.beginPath(); out.moveTo(x - 40, 0); out.lineTo(x + 40, 0); out.lineTo(540 + sway + 260, 1300); out.lineTo(540 + sway - 260, 1300); out.closePath(); out.fill();
  out.restore();
}
// the dance starts on the first bar line after the scene begins, so its taps land on the music
const barAfter = (t) => (Math.ceil(beats(t, BPM) / 4) * 4 * 60) / BPM;
function notebook(x, y, w, { rot = 0, squash = 1 } = {}) {
  const h = w * 1.4, line = Math.max(2, w * 0.012);
  out.save(); out.translate(x, y); out.rotate(rot); out.scale(1, squash);
  out.fillStyle = "rgba(0,0,0,.25)"; out.fillRect(-w / 2 + w * 0.03, -h / 2 + w * 0.04, w, h);
  out.fillStyle = "#8fa3bd"; out.fillRect(-w / 2, -h / 2, w, h);
  out.fillStyle = "#6f829c"; out.fillRect(-w / 2, -h / 2, w * 0.08, h);
  out.strokeStyle = "#2a2f38"; out.lineWidth = line; out.strokeRect(-w / 2, -h / 2, w, h);
  out.fillStyle = "#f4f1e8"; out.textAlign = "center"; out.font = `800 ${w * 0.11}px ${UI_FONT}`; out.fillText("VỞ", w * 0.04, -h * 0.34);
  const lw = w * 0.84, lh = h * 0.3, ly = -h * 0.08;
  out.fillRect(-lw / 2 + w * 0.04, ly - lh / 2, lw, lh); out.strokeRect(-lw / 2 + w * 0.04, ly - lh / 2, lw, lh);
  out.strokeStyle = "#b9bcc4"; out.lineWidth = line * 0.6;
  for (let r = 1; r < 4; r++) { out.beginPath(); out.moveTo(-lw / 2 + w * 0.1, ly - lh / 2 + (r * lh) / 4); out.lineTo(lw / 2 - w * 0.02, ly - lh / 2 + (r * lh) / 4); out.stroke(); }
  out.save(); out.translate(w * 0.04, ly + w * 0.035); out.rotate(-0.09);
  out.fillStyle = "#2343a8"; out.font = `700 ${w * 0.15}px "Marker Felt", "Noteworthy", "Comic Sans MS", sans-serif`; out.fillText(NICK, 0, 0);
  out.restore();
  out.strokeStyle = "#2343a8"; out.lineWidth = line;
  for (const [sx, sy] of [[-0.3, 0.22], [0.32, 0.3], [0.25, -0.3]]) {
    out.beginPath();
    for (let p = 0; p <= 5; p++) { const a = -Math.PI / 2 + (p * 4 * Math.PI) / 5; out[p ? "lineTo" : "moveTo"](sx * w + 0.06 * w * Math.cos(a), sy * h + 0.06 * w * Math.sin(a)); }
    out.stroke();
  }
  out.restore();
}

const panel = (x, y, w, h, stroke = NEON.gold) => {
  out.save(); out.fillStyle = "rgba(10,8,30,.86)"; out.strokeStyle = stroke; out.lineWidth = 5;
  out.beginPath(); out.roundRect(x, y, w, h, 26); out.fill(); out.stroke(); out.restore();
};
// the server's last minute, from the shot in which he types to midnight in the last one, squeezed into the time they take
const MIDNIGHT = 1.4;
function clock(y = 440) {
  const from = startOf("go"), to = startOf("kết") + MIDNIGHT, left = Math.ceil(60 * (1 - clamp((window.NOW - from) / (to - from))));
  const text = left > 0 ? `23:59:${String(60 - left).padStart(2, "0")}` : "00:00:00";
  glowText(text, 540, y, 84, left > 10 ? NEON.white : NEON.pink);
}
const FRIENDS = ["KingDance", HOT, "Mây_Trắng"];
// the friend list; `on(n)` is how far the n-th name has lit up, 0 to 1
function friends(y, on) {
  panel(120, y, 840, 420, NEON.cyan);
  glowText("BẠN BÈ (3)", 540, y + 65, 50, NEON.cyan);
  FRIENDS.forEach((name, n) => {
    const a = on(n), ry = y + 160 + 90 * n;
    out.save(); out.globalAlpha = 1; out.fillStyle = a > 0 ? "#58f09a" : "#6d7280"; out.beginPath(); out.arc(190, ry, 14, 0, 7); out.fill(); out.restore();
    if (a > 0) glowText(name, 230, ry, 48, NEON.white, { align: "left" });
    else { out.save(); out.fillStyle = "#8b90a0"; out.font = `800 48px ${UI_FONT}`; out.textAlign = "left"; out.textBaseline = "middle"; out.fillText(name, 230, ry); out.restore(); }
    out.save(); out.textAlign = "right"; out.textBaseline = "middle"; out.font = `700 36px ${UI_FONT}`; out.fillStyle = a > 0 ? "#58f09a" : "#8b90a0"; out.fillText(a > 0 ? "online" : "16 năm trước", 910, ry); out.restore();
  });
}
// the empty stage, one light on him
const alone = (ts, x = 540, h = 620) => {
  plate("pl-san-khau", ts, 8); dim(0.62); spot(540, NEON.white, 0, 0.16);
  me("pg-than-sao", "ngau", x, 1290 + 5 * Math.sin(ts * 1.6), h);
};
// the four of them on the stage, each popping in: k(n) for KingDance, HotGirl and Mây_Trắng, 0 to 1
const PALS = [["pg-king", 750, 520], ["pg-hotgirl", 960, 430], ["pg-may-trang", 125, 430]];
function four(ts, b, k) {
  const up = (phase, h) => (b < 0 ? 0 : h * Math.abs(Math.sin(Math.PI * (b + phase))));
  PALS.slice(1).forEach(([name, x, h], n) => { if (k(n + 1) > 0) P(name, x, 1240 - up(0.2 + 0.25 * n, 24), wide(name, h) * k(n + 1), { shadow: 0, rot: b < 0 ? 0 : 0.05 * Math.sin(b * Math.PI / 2 + n) }); });
  if (k(0) > 0) P("pg-king", PALS[0][1], 1290 - up(0.5, 26), wide("pg-king", PALS[0][2]) * k(0), { shadow: 0, rot: b < 0 ? 0 : 0.05 * Math.sin(b * Math.PI / 2) });
  me("pg-than-sao", b < 0 ? "ngau" : "vui", 400, 1290 - up(0, 26), 560);
}
const premise = () => {
  out.save();
  out.fillStyle = "rgba(20,22,28,.8)"; out.fillRect(0, 200, 1080, 150);
  out.fillStyle = "#fbf3df"; out.textAlign = "center"; out.font = `800 50px ${UI_FONT}`;
  out.fillText("Hồi lớp 8, tôi là thằng Còi.", 540, 262);
  out.fillText("Trong game, tôi là Vô Đối, top 1 server.", 540, 325);
  out.restore();
};

const SCENES = [
  // frame 0: the last picture of episode 30, Tuấn's promise there, and sixteen years in which they vanish one by one
  { shots: ["mo"], draw(ts, i, u, line, v) {
    const first = firstLine("mo"), CLOSE = 1.0, len = durOf("mo") - first + 0.5;
    if (line === 0 && v > CLOSE) closeUp("pg-tuan-mat-cuoi", v - CLOSE, 1, () => outside(ts));
    else {
      const p = line === 0 ? 0 : clamp(v / len), gone = [0.3, 9, 0.8, 0.55];
      view(540, 900, 1 + 0.015 * ts, () => {
        outside(ts, p); group((n) => 1 - clamp((p - gone[n]) / 0.05));
      });
      // a day and a night go by as each of them does
      gone.forEach((g) => dim(0.75 * Math.max(0, 1 - Math.abs(p - g - 0.02) / 0.05)));
      if (line > 0) tag(String(2008 + Math.round(16 * p)), 385, 452, -0.03, pop(0, v), 92);
    }
    premise();
  } },
  // Minh at thirty, and the notice that brings him back
  { shots: ["ai"], draw(ts) {
    const seen = durOf("ai") * 0.42;
    if (ts < seen) view(540, 1200, 1.15 + 0.05 * ts, () => home(ts));
    else {
      const t = ts - seen;
      soft(12, () => home(ts)); dim(0.55);
      push(0, 1 + 0.02 * t, 0, 540, 800, () => {
        panel(80, 560, 920, 500, NEON.pink);
        glowText("THÔNG BÁO", 540, 670, 76, NEON.gold);
        glowText("Server sẽ ngừng hoạt động", 540, 800, 50, NEON.white);
        glowText("0:00 ĐÊM NAY", 540, 940, 104, NEON.pink, { k: pop(0.1, t) });
      });
    }
    premise();
  } },
  // the half-packed room; the notebook; its last page
  { shots: ["vo"], draw(ts) {
    const said = durOf("vo"), found = said * 0.2, turn = said * 0.5;
    push(0, 1.0 + 0.02 * ts, 0, 540, 1400, () => home(ts));
    if (ts > found) {
      dim(0.5 * clamp((ts - found) / 0.3));
      const k = pop(found, ts), flip = clamp((ts - turn) / 0.35), sx = Math.abs(Math.cos(Math.PI * flip));
      out.save(); out.translate(540, 860); out.scale(Math.max(0.02, k * sx), k);
      if (flip < 0.5) notebook(0, 0, 520, { rot: -0.05 });
      else {
        out.rotate(0.03);
        out.fillStyle = "#f4f1e8"; out.fillRect(-270, -370, 540, 740); out.strokeStyle = "#2a2f38"; out.lineWidth = 6; out.strokeRect(-270, -370, 540, 740);
        out.strokeStyle = "#b9c6da"; out.lineWidth = 3;
        for (let r = 0; r < 11; r++) { out.beginPath(); out.moveTo(-250, -290 + r * 62); out.lineTo(250, -290 + r * 62); out.stroke(); }
        out.fillStyle = "#2343a8"; out.textAlign = "center"; out.font = `700 58px "Marker Felt", "Noteworthy", "Comic Sans MS", sans-serif`;
        out.fillText("mật khẩu:", 0, -120); out.fillText("minh • • • •", 0, 4);
        out.font = `700 40px "Marker Felt", "Noteworthy", "Comic Sans MS", sans-serif`; out.fillText("(cấm đứa nào coi)", 0, 128);
      }
      out.restore();
    }
    premise();
  } },
  // logged in: his avatar has been standing there all along
  { shots: ["vao"], flat: true, draw(ts) {
    view(540, 1000, 1.9 - 0.9 * sm(0.9, 2.2, ts), () => { alone(ts); if (ts > 2) badge(80, NICK, 540, 610, pop(2, ts)); });
    glowText("ĐANG ONLINE: 1", 540, 470, 80, NEON.white, { k: pop(durOf("vao") * 0.45, ts) });
    premise();
  } },
  // three grey names
  { shots: ["ban"], flat: true, draw(ts) {
    plate("pl-san-khau", ts, 6); dim(0.68);
    out.save(); out.translate(540, 800); const k = 1.0 + 0.02 * ts; out.scale(k, k); out.translate(-540, -800); friends(590, () => 0); out.restore();
    premise();
  } },
  // a minute to midnight; he types to nobody
  { shots: ["go"], flat: true, draw(ts) {
    const typed = durOf("go") - 0.6;
    if (ts < typed - 0.9) { nearHim(ts, ts); clock(); premise(); return; }
    alone(ts, 540, 560);
    clock();
    if (ts > typed) chat([[typed, NICK, ts < typed + 0.35 ? "g" : "gg"]], ts, 90, 1400, 900, 1);
    premise();
  } },
  // the names light up; the three come in
  { shots: ["tra"], flat: true, draw(ts) {
    const at = [1.0, 3.3, 4.6];
    plate("pl-san-khau", ts, 8); dim(0.62 - 0.4 * clamp((ts - 1) / 4));
    at.forEach((t, n) => { if (ts > t) spot([830, 980, 120][n], [NEON.gold, NEON.pink, NEON.cyan][n], ts, 0.22); });
    four(ts, -1, (n) => (ts > at[n] ? pop(at[n], ts) : 0));
    clock();
    chat([[-9, NICK, "gg"], [1.0, null, "KingDance đã đăng nhập"], [1.7, "KingDance", "gg, Minh."], [2.6, "KingDance", "mẹ tao vẫn khỏe nha"], [3.3, null, `${HOT} đã đăng nhập`], [3.8, HOT, "em tới rồi nè ^^"], [4.6, null, "Mây_Trắng đã đăng nhập"], [5.1, "Mây_Trắng", "<3"]], ts, 60, 1420, 960, 4);
    premise();
  } },
  // the last dance
  { shots: ["nhay"], flat: true, draw(ts) {
    const now = window.NOW, from = barAfter(now - ts), b = beats(now, BPM) - beats(from, BPM);
    plate("pl-san-khau", ts, 7);
    spot(120, NEON.cyan, ts, 0.25); spot(540, NEON.gold, ts + 1, 0.25); spot(960, NEON.pink, ts, 0.25);
    confetti(ts, [NEON.pink, NEON.cyan, NEON.gold, NEON.white]);
    // two beats on each pair, then all four
    const [cx, k] = b >= 0 && b < 2 ? [720, 1.5] : b >= 2 && b < 4 ? [300, 1.5] : [540, 1];
    view(cx, 1050, k, () => four(ts, b, () => 1));
    clock();
    const { since } = hud(now, BPM, from);
    if (k === 1 && b >= 0 && since < 0.9) glowText("PERFECT x4", 540, 590, 90, NEON.gold, { k: pop(0, since, 0.3) * (since > 0.6 ? 1 - (since - 0.6) / 0.3 : 1) });
    premise();
  } },
  // midnight: the stage goes dark; then Minh's face, and the four at the shutter again
  { shots: ["kết"], draw(ts, i, u) {
    const said = durOf("kết"), first = firstLine("kết");
    if (u < first) {
      const off = clamp((u - MIDNIGHT) / 0.5);
      plate("pl-san-khau", ts, 7);
      four(ts, -1, () => 1);
      dim(0.92 * off);
      clock(620);
      if (off > 0) glowText("SERVER ĐÃ ĐÓNG", 540, 860, 84, NEON.white, { k: pop(MIDNIGHT + 0.4, u) });
    } else if (u < first + 1.1) nearHim(ts, u - first);
    else {
      const t = u - first - 1.1;
      out.save(); out.filter = "sepia(0.45) brightness(1.05)";
      view(540, 900, 1.12 - 0.12 * sm(0, 3.2, t), () => { outside(ts); group(() => 1); });
      out.restore();
      dim(0.9 * (1 - sm(0, 0.5, t)));
    }
    premise();
    tag("HẾT · CẢM ƠN BẠN ĐÃ XEM", 130, 1800, -0.02, pop(said + 1.6, u), 54);
  } },
];

start({ plates: PLATES, cuts: CUTS, scenes: SCENES, card: ["Tập cuối · Lv 80", "VÔ ĐỐI", ""] });
