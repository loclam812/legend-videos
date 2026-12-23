// Renders a paper-cut story frame by frame (no dropped frames) over xuat/am.m4a, the sound nhac.js writes.
// Usage: node giay/quay.js <story-folder>          <story-folder>/<story-folder>.mp4
//        node giay/quay.js <story-folder> sheet    xuat/kiem.jpg: three frames of every shot
//        node giay/quay.js <story-folder> srt      only <story-folder>/<story-folder>.srt, which every run writes
const { chromium } = require(process.env.PLAYWRIGHT_PATH);
const { execFileSync } = require("child_process");
const path = require("path");
const fs = require("fs");
const http = require("http");

const FPS = 25;
const repo = path.join(__dirname, "..");
const story = path.basename(path.resolve(process.argv[2]));
const dir = path.join(repo, story);
const mode = process.argv[3];
const ff = (args) => execFileSync("ffmpeg", ["-v", "error", "-y", ...args]);

const { SHOTS, WIDE, SUBS, SFX, VI } = new Function(fs.readFileSync(path.join(dir, "loi.js"), "utf8") + "\nreturn { SHOTS, WIDE: typeof WIDE !== \"undefined\" && WIDE, SUBS: typeof SUBS === \"undefined\" || SUBS, SFX: typeof SFX !== \"undefined\" && SFX, VI: typeof VI === \"undefined\" ? null : VI };")();
const durs = JSON.parse(fs.readFileSync(path.join(dir, "xuat", "durs.json"), "utf8"));
// `hold` in a shot of loi.js adds that many silent seconds after its last line, for a scene that plays without words
const cut = SHOTS.map((s, i) => ({ label: s.label, hot: s.hot || [], hold: s.hold || 0, lines: s.lines.map(([who, text], j) => ({ who, text, dur: durs[i][j] / 1000 })) }));
fs.writeFileSync(path.join(dir, "xuat", "cut.js"), `window.WIDE = ${!!WIDE};\nwindow.SUBS = ${!!SUBS};\nwindow.CUT = ${JSON.stringify(cut)};\n`);

// the subtitle timeline, one cue per sentence, for an editor such as CapCut; the gap and pad match may.js and doc.js
const stamp = (s) => new Date(Math.round(s * 1000)).toISOString().slice(11, 23).replace(".", ",");
// `const VI = { <shot label>: [sentence, ...] }` in loi.js also writes <story>.vi.srt, a Vietnamese track on the same timeline
function srt(file, textOf) {
  let at = 0;
  const cues = cut.flatMap((shot) => { const made = shot.lines.map((line, j) => { const from = at, text = textOf(shot, line, j); at += line.dur; return text ? `${stamp(from)} --> ${stamp(at - 0.3)}\n${text}` : null; }); at += 0.5 + shot.hold; return made; }).filter(Boolean);
  fs.writeFileSync(file, cues.map((cue, i) => `${i + 1}\n${cue}\n`).join("\n"));
}
srt(path.join(dir, `${story}.srt`), (shot, line) => line.text);
if (VI) srt(path.join(dir, `${story}.vi.srt`), (shot, line, j) => { if (line.text && !(VI[shot.label] || [])[j]) throw new Error(`VI has no line ${j} of shot ${shot.label}`); return line.text && VI[shot.label][j]; });
if (mode === "srt") process.exit(0);

// `const SFX = true` in loi.js: a short paper pop where each label first shows and a paper swish at each scene change
// (`const SFX = "swish"` keeps only the swishes),
// both synthesized here and mixed over am.m4a, so the narration and music files stay as nhac.js wrote them
function withSfx(sound, pops, swishes) {
  const x = path.join(dir, "xuat");
  const pop = path.join(x, "sfx-pop.wav"), swish = path.join(x, "sfx-swish.wav"), out = path.join(x, "am-sfx.m4a");
  ff(["-f", "lavfi", "-i", "anoisesrc=d=0.09:c=white:a=0.7:r=44100", "-f", "lavfi", "-i", "sine=f=150:d=0.09:r=44100",
    "-filter_complex", "[0]highpass=f=1800,lowpass=f=7000,afade=t=out:st=0.004:d=0.086[n];[1]afade=t=out:d=0.09,volume=0.8[s];[n][s]amix=inputs=2:normalize=0,volume=0.35", pop]);
  ff(["-f", "lavfi", "-i", "anoisesrc=d=0.4:c=pink:a=0.6:r=44100",
    "-af", "bandpass=f=1100:w=900,afade=t=in:d=0.12,afade=t=out:st=0.16:d=0.24,volume=0.3", swish]);
  const pts = pops.filter((t) => t >= 0), sws = swishes.map((t) => Math.max(0, t - 0.12));
  if (!pts.length && !sws.length) return sound;
  const ms = (t) => Math.round(t * 1000);
  const split = (src, name, times) => (times.length ? [`[${src}]asplit=${times.length}${times.map((_, i) => `[${name}${i}]`).join("")}`, ...times.map((t, i) => `[${name}${i}]adelay=${ms(t)}:all=1[${name}d${i}]`)] : []);
  const ins = [...pts.map((_, i) => `[pd${i}]`), ...sws.map((_, i) => `[wd${i}]`)];
  const graph = [...split(1, "p", pts), ...split(2, "w", sws), `[0]${ins.join("")}amix=inputs=${ins.length + 1}:normalize=0:duration=first[m]`].join(";");
  ff(["-i", sound, "-i", pop, "-i", swish, "-filter_complex", graph, "-map", "[m]", "-c:a", "aac", "-b:a", "192k", out]);
  return out;
}

// The page is served from this process on a port the system hands out. A python child on one fixed port let a second
// run borrow the first run's server and die with it, and it outlived a run that was killed.
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".json": "application/json", ".png": "image/png", ".jpg": "image/jpeg" };
const serve = () => new Promise((done, fail) => {
  const server = http.createServer((req, res) => {
    const file = path.join(repo, decodeURIComponent(new URL(req.url, "http://localhost").pathname));
    // nothing outside the repo and no dotfile (.env holds paths, .git the history)
    if (path.relative(repo, file).split(path.sep).some((part) => part.startsWith("."))) { res.writeHead(403).end(); return; }
    fs.readFile(file, (err, data) => {
      if (err) { res.writeHead(404).end(); return; }
      res.writeHead(200, { "Content-Type": TYPES[path.extname(file)] || "application/octet-stream" }).end(data);
    });
  }).once("error", fail);
  server.listen(0, "127.0.0.1", () => done(server));
});

(async () => {
  const server = await serve();
  const { port } = server.address();
  let browser;
  try {
    // CHROME (from .env) points at another installed build when this Playwright's own one is missing
    browser = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : {});
    const page = await browser.newPage({ viewport: WIDE ? { width: 960, height: 540 } : { width: 540, height: 960 }, deviceScaleFactor: 2 });
    page.on("pageerror", (e) => console.log("pageerror", e.message));
    await page.goto(`http://127.0.0.1:${port}/giay/trang.html?truyen=${story}`);
    await page.waitForFunction("window.ready === true || window.failed", null, { timeout: 60000 });
    const failed = await page.evaluate("window.failed");
    if (failed) throw new Error(failed);
    const shot = async (t, file) => {
      await page.evaluate((s) => new Promise((done) => { window.renderAt(s); requestAnimationFrame(() => requestAnimationFrame(done)); }), t);
      await page.screenshot({ path: file, type: "jpeg", quality: 93 });
    };
    const frames = path.join(dir, "xuat", "khung");
    fs.rmSync(frames, { recursive: true, force: true });
    fs.mkdirSync(frames);
    const name = (i) => path.join(frames, `${String(i).padStart(4, "0")}.jpg`);
    if (mode === "sheet") {
      const starts = await page.evaluate("window.STARTS");
      let n = 0;
      for (const [, t0, len] of starts) for (const k of [0.25, 0.6, 0.95]) await shot(t0 + (len - 0.5) * k, name(n++));
      const out = path.join(dir, "xuat", "kiem.jpg");
      ff(["-framerate", "1", "-i", path.join(frames, "%04d.jpg"), "-vf", WIDE ? `scale=384:216,tile=6x${Math.ceil(n / 6)}` : `scale=216:384,tile=12x${Math.ceil(n / 12)}`, "-frames:v", "1", out]);
      console.log(out);
    } else {
      const total = await page.evaluate("window.TOTAL");
      const count = Math.round(total * FPS);
      const started = Date.now();
      for (let i = 0; i < count; i++) await shot(i / FPS, name(i));
      console.log(`rendered ${count} frames in ${((Date.now() - started) / 1000).toFixed(0)}s`);
      const out = path.join(dir, `${story}.mp4`);
      let sound = path.join(dir, "xuat", "am.m4a");
      if (SFX) sound = withSfx(sound, SFX === "swish" ? [] : await page.evaluate("[...window.CUES.values()]"), await page.evaluate("window.SCENE_STARTS"));
      // crf 21: paper grain is expensive to encode, and 18 made a 100 s short weigh 180 MB
      ff(["-framerate", String(FPS), "-i", path.join(frames, "%04d.jpg"), "-i", sound, "-map", "0:v", "-map", "1:a",
        "-c:v", "libx264", "-crf", "21", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "160k", "-af", "apad", "-t", String(total), "-movflags", "+faststart", out]);
      console.log(out);
    }
    fs.rmSync(frames, { recursive: true, force: true });
  } finally {
    if (browser) await browser.close();
    server.close();
    server.closeAllConnections();
  }
})();
