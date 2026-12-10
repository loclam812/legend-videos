// Repaints a keyed layer whose background came back pale pink (min(R,B) - G under 100, so the page keys it only halfway)
// as pure magenta. It floods in from the picture's edges through every pixel close to the colour of the corners, and
// paints closed pockets of that colour too, so a colour inside the figure is left alone unless it matches the background. Regenerating the layer undoes this.
// Usage: node giay/nen.js <story-folder> <name> [<name> ...]     names of png layers in <story-folder>/anh/
const { execFileSync } = require("child_process");
const path = require("path");

const NEAR = 60;
const dir = path.resolve(process.argv[2] || "");
const names = process.argv.slice(3);
if (!names.length) { console.error("usage: node giay/nen.js <story-folder> <name> ..."); process.exit(1); }

for (const name of names) {
  const file = path.join(dir, "anh", `${name}.png`);
  const [w, h] = execFileSync("ffprobe", ["-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height", "-of", "csv=p=0", file]).toString().trim().split(",").map(Number);
  const p = execFileSync("ffmpeg", ["-v", "error", "-i", file, "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], { maxBuffer: 1 << 28 });
  const at = (x, y) => (y * w + x) * 3;
  // the background colour: the median of the four corners, channel by channel
  const corners = [at(2, 2), at(w - 3, 2), at(2, h - 3), at(w - 3, h - 3)];
  const bg = [0, 1, 2].map((c) => corners.map((i) => p[i + c]).sort((a, b) => a - b)[1]);
  const near = (i) => Math.abs(p[i] - bg[0]) + Math.abs(p[i + 1] - bg[1]) + Math.abs(p[i + 2] - bg[2]) < NEAR;
  const seen = new Uint8Array(w * h);
  // the background-coloured region reachable from the seeds, marked seen
  const flood = (seeds) => {
    const stack = [...seeds], region = [];
    while (stack.length) {
      const [x, y] = stack.pop();
      if (x < 0 || y < 0 || x >= w || y >= h || seen[y * w + x]) continue;
      if (!near(at(x, y))) continue;
      seen[y * w + x] = 1; region.push(at(x, y));
      stack.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]);
    }
    return region;
  };
  const edges = [];
  for (let x = 0; x < w; x++) edges.push([x, 0], [x, h - 1]);
  for (let y = 0; y < h; y++) edges.push([0, y], [w - 1, y]);
  const paint = flood(edges);
  // pockets of background closed in by the figure (between a desk's legs) are painted too when they are big enough
  // to be background rather than a speck of the figure's own colour
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    if (seen[y * w + x] || !near(at(x, y))) continue;
    const pocket = flood([[x, y]]);
    if (pocket.length > 0.002 * w * h) paint.push(...pocket);
  }
  for (const i of paint) { p[i] = 255; p[i + 1] = 0; p[i + 2] = 255; }
  const painted = paint.length;
  execFileSync("ffmpeg", ["-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", `${w}x${h}`, "-i", "-", file], { input: p });
  console.log(`${name}: background ${bg.join(",")} -> magenta on ${((100 * painted) / (w * h)).toFixed(0)} % of the picture`);
}
