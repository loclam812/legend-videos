// Shot r3 (the door that was never bolted) as a 3D cutaway of the tower top. canh.js imports it; it draws on the engine's
// canvas `out`, so captions, tags, grain and scene changes stay the engine's. Wood, stone and the lamp are cut from the
// story's generated plates, and the people are its paper puppets. Everything is a function of time, as in canh.js.
// The partition at x = 0 splits the storey: landing and stairs on the left, lamp room on the right. Units are metres.
import * as THREE from "../giay/three/three.module.js";
import { LineSegments2 } from "../giay/three/lines/LineSegments2.js";
import { LineSegmentsGeometry } from "../giay/three/lines/LineSegmentsGeometry.js";
import { LineMaterial } from "../giay/three/lines/LineMaterial.js";

const INK = "#0e1018", RAD = Math.PI / 180;
const R = 2.7, WALL = 0.4, H = 2.9;
const DOOR = { z0: -0.75, z1: 0.45, h: 2.1 };
const PLATE = { y: 1.15, z: 0.63, w: 0.2, h: 0.36 };

// built on the first frame of the shot, when the engine has loaded the layers
let drawTower;
export function tower(ts, line, v) { (drawTower ||= build())(ts, line, v); }

function build() {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(1);
  renderer.setSize(1920, 1080);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 16 / 9, 0.1, 60);
  const ink = new LineMaterial({ color: INK, linewidth: 3.5 });
  ink.resolution.set(1920, 1080);

  function texture(w, h, paint, repeat = [1, 1]) {
    const c = Object.assign(document.createElement("canvas"), { width: w, height: h }), g = c.getContext("2d");
    paint(g, w, h);
    const d = g.getImageData(0, 0, w, h);
    for (let i = 0; i < d.data.length; i += 4) { const n = (rnd(i / 4, 5) - 0.5) * 20; for (let k = 0; k < 3; k++) d.data[i + k] += n; }
    g.putImageData(d, 0, 0);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...repeat); t.anisotropy = 8;
    return t;
  }
  // plain painted stone inside pl-cau-thang, and the vertical boards of pl-khung-cua: [x, y, width, height] in plate pixels
  const STONES = [[180, 610, 150, 90], [1030, 625, 130, 70], [420, 315, 95, 50], [285, 440, 85, 80], [1140, 330, 110, 70]];
  const BOARDS = [462, 6, 212, 600];
  const stone = (repeat) => texture(1024, 512, (g, w, h) => {
    g.fillStyle = INK; g.fillRect(0, 0, w, h);
    for (let row = 0; row < 4; row++) for (let n = 0; n < 7; n++) {
      const bw = w / 7, bh = h / 4, x = n * bw + (row % 2) * bw * 0.5, j = (k) => (rnd(row * 7 + n, k) - 0.5) * 9;
      const from = STONES[Math.floor(rnd(row * 7 + n, 9) * STONES.length)];
      for (const at of [x, x - w]) {
        g.save(); g.beginPath(); g.moveTo(at + 7 + j(1), row * bh + 6); g.lineTo(at + bw - 5 + j(2), row * bh + 5); g.lineTo(at + bw - 6 + j(3), (row + 1) * bh - 5); g.lineTo(at + 6 + j(4), (row + 1) * bh - 6); g.closePath(); g.clip();
        g.drawImage(L["pl-cau-thang"], ...from, at - 8, row * bh, bw + 16, bh); g.restore();
      }
    }
  }, repeat);
  const boards = (repeat) => { const t = texture(424, 1200, (g, w, h) => g.drawImage(L["pl-khung-cua"], ...BOARDS, 0, 0, w, h), repeat); t.wrapS = t.wrapT = THREE.MirroredRepeatWrapping; return t; };
  const paperMat = (opts) => new THREE.MeshLambertMaterial(opts);

  function inked(geometry, material, parent = scene, angle = 30) {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.castShadow = mesh.receiveShadow = true;
    const lines = new LineSegments2(new LineSegmentsGeometry().fromEdgesGeometry(new THREE.EdgesGeometry(geometry, angle)), ink);
    mesh.add(lines); parent.add(mesh);
    return mesh;
  }
  const box = (w, h, d, material, x, y, z, parent) => { const m = inked(new THREE.BoxGeometry(w, h, d), material, parent); m.position.set(x, y, z); return m; };

  // a wall seen in section: angles in degrees, 0 = right, 90 = back, 180 = left
  function shell(y, h, from, to, map) {
    const a = (from + 90) * RAD, len = (to - from) * RAD;
    for (const [r, side] of [[R, THREE.BackSide], [R + WALL, THREE.FrontSide]]) {
      const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 64, 1, true, a, len), paperMat({ map, side }));
      m.position.y = y + h / 2; m.receiveShadow = true; scene.add(m);
    }
    const cap = inked(new THREE.RingGeometry(R, R + WALL, 64, 1, from * RAD, len), paperMat({ color: "#8b8f96", side: THREE.DoubleSide }));
    cap.rotation.x = -Math.PI / 2; cap.position.y = y + h;
    if (to - from < 360) for (const deg of [from, to]) {
      const end = box(WALL, h, 0.02, paperMat({ color: "#9a9da2" }), (R + WALL / 2) * Math.cos(deg * RAD), y + h / 2, -(R + WALL / 2) * Math.sin(deg * RAD));
      end.rotation.y = deg * RAD;
    }
  }
  function floorPart(from, to, r0, y, material) {
    const s = new THREE.Shape();
    s.absarc(0, 0, R, from * RAD, to * RAD, false);
    if (r0) s.absarc(0, 0, r0, to * RAD, from * RAD, true); else s.lineTo(0, 0);
    const m = inked(new THREE.ExtrudeGeometry(s, { depth: 0.14, bevelEnabled: false, curveSegments: 32 }), material);
    m.rotation.x = -Math.PI / 2; m.position.y = y - 0.14;
  }

  const wallMap = stone([2, 1]), towerMap = stone([4, 3]);
  const wood = paperMat({ map: boards([0.9, 0.35]), color: "#e6cfb4" });
  const partitionWood = paperMat({ map: boards([1, 1]), color: "#aab4d6" });
  const doorWood = paperMat({ map: boards([1, 1]), color: "#f0c795" });
  const frameWood = paperMat({ color: "#8d7c66" }), iron = paperMat({ color: "#2f323b" }), brass = paperMat({ color: "#d9a94c" });

  shell(0, H, -8, 188, wallMap);
  shell(-H, H, -8, 188, wallMap);
  shell(-H - 6, 6, 0, 360, towerMap);
  floorPart(-90, 100, 0, 0, wood);
  floorPart(168, 270, 0, 0, wood);
  floorPart(100, 168, 0.01, 0, wood);
  floorPart(0, 360, 0, -H, wood);

  // the stairs climb the back wall of the storey below and come out under the landing
  for (let n = 0; n < 15; n++) {
    const deg = 12 + n * 10.5, y = -H + ((n + 1) * H) / 15.5;
    const step = box(0.95, 0.09, 0.44, wood, (R - 0.5) * Math.cos(deg * RAD), y, -(R - 0.5) * Math.sin(deg * RAD));
    step.rotation.y = deg * RAD;
    const post = box(0.04, 0.85, 0.04, iron, (R - 0.98) * Math.cos(deg * RAD), y + 0.45, -(R - 0.98) * Math.sin(deg * RAD));
    post.castShadow = false;
  }

  // the partition with the only door; it stops at z = 1.3 so the cut shows both rooms
  const back = -Math.sqrt(R * R - 0.01);
  box(0.14, H - 0.05, DOOR.z0 - back, partitionWood, 0, H / 2 - 0.02, (DOOR.z0 + back) / 2);
  box(0.14, H - 0.05, 1.3 - DOOR.z1, partitionWood, 0, H / 2 - 0.02, (1.3 + DOOR.z1) / 2);
  box(0.14, H - 0.05 - DOOR.h, DOOR.z1 - DOOR.z0, partitionWood, 0, (H - 0.05 + DOOR.h) / 2, (DOOR.z1 + DOOR.z0) / 2);
  box(0.22, DOOR.h, 0.36, frameWood, 0, DOOR.h / 2, DOOR.z1 + 0.18);
  box(0.22, DOOR.h, 0.14, frameWood, 0, DOOR.h / 2, DOOR.z0 - 0.07);
  box(0.22, 0.14, DOOR.z1 - DOOR.z0 + 0.64, frameWood, 0, DOOR.h + 0.07, (DOOR.z1 + DOOR.z0) / 2 + 0.11);
  const door = new THREE.Group();
  door.position.set(0, 0, DOOR.z0); scene.add(door);
  box(0.08, DOOR.h - 0.04, DOOR.z1 - DOOR.z0 - 0.04, doorWood, 0, DOOR.h / 2, (DOOR.z1 - DOOR.z0) / 2, door);
  for (const y of [0.4, 1.7]) box(0.1, 0.09, 0.8, iron, 0, y, 0.42, door);

  // the pale patch and four clean holes the plate leaves on the frame
  const patch = box(0.012, PLATE.h, PLATE.w, paperMat({ color: "#e6d9b8" }), 0.116, PLATE.y, PLATE.z);
  const corners = [[-1, 1], [1, 1], [-1, -1], [1, -1]].map(([a, b]) => [a * 0.065, b * 0.135]);
  for (const [z, y] of corners) {
    const hole = new THREE.Mesh(new THREE.CircleGeometry(0.016, 20), new THREE.MeshBasicMaterial({ color: "#2a1c12" }));
    hole.rotation.y = Math.PI / 2; hole.position.set(0.0075, y, z); patch.add(hole);
  }
  const bolt = new THREE.Group();
  scene.add(bolt);
  box(0.03, PLATE.h, PLATE.w, iron, 0, 0, 0, bolt);
  box(0.05, 0.07, 0.3, iron, 0.035, 0, -0.08, bolt);
  const knob = inked(new THREE.CylinderGeometry(0.028, 0.028, 0.09, 16), iron, bolt); knob.rotation.z = Math.PI / 2; knob.position.set(0.1, 0, 0.02);
  const screws = corners.map(([z, y]) => {
    const s = new THREE.Group();
    const head = inked(new THREE.CylinderGeometry(0.021, 0.021, 0.014, 20), brass, s), shank = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.004, 0.1, 10), brass);
    head.rotation.z = shank.rotation.z = Math.PI / 2; shank.position.x = -0.05;
    const slot = new THREE.Mesh(new THREE.BoxGeometry(0.004, 0.032, 0.006), new THREE.MeshBasicMaterial({ color: "#5a3d12" })); slot.position.x = 0.009; s.add(slot);
    s.userData = { y, z }; scene.add(s);
    return s;
  });

  // the lamp room: the dead lamp and rain-lit windows
  const LAMP3 = [1.35, 0, -1.15];
  const base = inked(new THREE.CylinderGeometry(0.3, 0.42, 0.6, 24), iron); base.position.set(LAMP3[0], 0.3, LAMP3[2]);
  const glass = new THREE.MeshBasicMaterial({ color: "#7d8fa6", side: THREE.DoubleSide });
  for (const deg of [14, 44, 74, 128]) {
    const pane = inked(new THREE.CylinderGeometry(R - 0.03, R - 0.03, 1.15, 8, 1, true, (deg - 9 + 90) * RAD, 18 * RAD), glass);
    pane.position.y = 1.65; pane.castShadow = false;
  }

  scene.add(new THREE.HemisphereLight("#a9b9dd", "#3a3340", 2.9));
  const moon = new THREE.DirectionalLight("#c6d4f5", 1.5);
  moon.position.set(4, 8, 7); moon.castShadow = true; moon.shadow.mapSize.set(2048, 2048); moon.shadow.radius = 4; moon.shadow.bias = -0.0006; moon.shadow.normalBias = 0.02;
  Object.assign(moon.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5 }); scene.add(moon);
  const lanterns = [[-1.5, 2.2, -1.5], [1.7, 2.3, 0.4], [0.3, -0.9, -1.5]].map((p) => { const l = new THREE.PointLight("#ffc98a", 5, 7, 1.7); l.position.set(...p); scene.add(l); return l; });
  for (const l of lanterns.slice(0, 1)) { const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.09, 16, 12), new THREE.MeshBasicMaterial({ color: "#ffe3a6" })); bulb.position.copy(l.position); scene.add(bulb); }

  // the story's own paper puppets, standing as cards that turn to the camera
  function card(canvas, height, foot = 0) {
    const map = new THREE.CanvasTexture(canvas); map.colorSpace = THREE.SRGBColorSpace;
    const geometry = new THREE.PlaneGeometry((height * canvas.width) / canvas.height, height).translate(0, height / 2 - foot, 0);
    const m = new THREE.Mesh(geometry, new THREE.MeshLambertMaterial({ map, alphaTest: 0.5, side: THREE.DoubleSide, emissive: "#ffffff", emissiveMap: map, emissiveIntensity: 0.35 }));
    m.castShadow = true;
    return m;
  }
  function piece(w, h, paint) { const c = Object.assign(document.createElement("canvas"), { width: w, height: h }); paint(c.getContext("2d")); return c; }
  const layer = (name) => { const l = L[name]; return piece(l.w, l.h, (g) => g.drawImage(l.c, -l.x0, -l.y0)); };
  const puppet = (name, height) => { const m = card(layer(name), height); scene.add(m); return m; };

  const lamp = card(piece(330, 490, (g) => {
    g.translate(-58, -30);
    const cut = new Path2D(); cut.ellipse(223, 337, 157, 168, 0, 0, 7);
    const hood = new Path2D("M126 215 L128 158 L165 118 L203 104 L202 50 L228 36 L254 50 L253 104 L292 118 L323 158 L320 215 Z"); cut.addPath(hood);
    g.clip(cut); g.drawImage(L["pl-dinh-thap"], -550, -10);
  }), 1.35);
  lamp.position.set(LAMP3[0], 0.58, LAMP3[2]); scene.add(lamp);

  // Tom's near arm is cut off along the sweater's own seam and hung back on at the shoulder; pixels of pg-tom.png
  const TOM = 1.68, SHOULDER = [283, 322], ARM = new Path2D("M272 296 L300 322 L303 450 L292 640 L205 640 L205 480 L244 330 Z");
  const tl = L["pg-tom"], px = TOM / tl.h;
  const tom = card(piece(tl.w, tl.h, (g) => {
    g.translate(-tl.x0, -tl.y0); g.drawImage(tl.c, 0, 0);
    g.globalCompositeOperation = "destination-out"; g.fill(new Path2D("M200 345 L296 345 L301 450 L290 572 L284 640 L200 640 Z"));
    g.globalCompositeOperation = "source-over"; g.strokeStyle = "#1c2238"; g.lineWidth = 5; g.beginPath(); g.moveTo(296, 336); g.lineTo(301, 450); g.lineTo(290, 566); g.stroke();
  }), TOM);
  scene.add(tom);
  const arm = card(piece(120, 370, (g) => { g.translate(-195, -285); g.clip(ARM); g.drawImage(tl.c, 0, 0); }), 370 * px);
  arm.geometry.translate((195 + 60 - SHOULDER[0]) * px, (SHOULDER[1] - 285 - 370) * px, 0);
  arm.position.set((SHOULDER[0] - tl.x0 - tl.w / 2) * px, (tl.y0 + tl.h - SHOULDER[1]) * px, 0.012);
  tom.add(arm);
  const HAND = new THREE.Vector3((255 - SHOULDER[0]) * px, (SHOULDER[1] - 615) * px, 0);
  const hat = puppet("pc-mu", 0.3);
  hat.position.set(1.95, 0.01, 0.15);
  const others = [["pg-rees", 4], ["pg-eliza", 2], ["pg-fenn", 0]].map(([name, step]) => {
    const m = puppet(name, 1.6), deg = 12 + step * 10.5;
    m.position.set((R - 0.5) * Math.cos(deg * RAD), -H + ((step + 1) * H) / 15.5 + 0.05, -(R - 0.5) * Math.sin(deg * RAD));
    return m;
  });

  // the boatman waits at the foot of the stairs: higher up, the landing floor hides his head
  others[0].position.set(0.75, -H + 0.01, -0.5);

  const lerp = (a, b, k) => a + (b - a) * k;
  // [second of the shot, camera, target]
  const second = CUT.find((c) => c.label === "r3").lines[0].dur;
  const VIEWS = [
    [0, [-2.6, 1.0, 13.5], [0, -0.35, 0]],
    [3.4, [2.2, 1.3, 11.6], [0, -0.1, 0]],
    [5.2, [3.0, 1.75, 3.3], [0, 1.2, 0.35]],
    [second + 0.8, [2.0, 1.45, 2.0], [0, 1.18, 0.5]],
    [second + 2.7, [1.9, 1.45, 2.1], [0, 1.18, 0.5]],
    [second + 4.0, [3.6, 2.2, 6.0], [0.1, 0.85, 0]],
    [second + 8, [3.9, 2.3, 5.6], [0.25, 0.8, 0]],
  ];
  function aim(ts) {
    const n = Math.max(1, VIEWS.findIndex(([at]) => ts < at)), [t0, p0, q0] = VIEWS[n - 1], [t1, p1, q1] = VIEWS[n], k = sm(t0, t1, ts);
    camera.position.set(...p0.map((a, i) => lerp(a, p1[i], k)));
    camera.lookAt(...q0.map((a, i) => lerp(a, q1[i], k)));
  }
  const onScreen = (x, y, z) => { const p = new THREE.Vector3(x, y, z).project(camera); return [(p.x + 1) * 960, (1 - p.y) * 540]; };

  const OPEN = 4.5, DROP = 5.75;
  function pose(ts, line, v) {
    screws.forEach((s, n) => {
      const at = 0.5 + 0.4 * n, k = sm(at, at + 0.75, v), gone = sm(at + 0.7, at + 1.0, v);
      s.position.set(0.148 + 0.13 * k, PLATE.y + s.userData.y - 0.25 * gone, PLATE.z + s.userData.z);
      s.rotation.x = -k * 14; s.scale.setScalar(Math.max(0.001, 1 - gone)); s.visible = line === 1 && gone < 1;
    });
    door.rotation.y = 1.4 * sm(OPEN, OPEN + 0.6, v);
    const through = sm(OPEN + 0.35, OPEN + 1.1, v), near = sm(OPEN - 0.7, OPEN, v), walking = through * (1 - through) + near * (1 - near);
    tom.position.set(-1.15 + 0.5 * near + 1.0 * through, 0.01 + 0.12 * walking * Math.abs(Math.sin(ts * 12)), lerp(0.25, 0, near) + 0.15 * through);
    for (const m of [tom, hat, lamp, ...others]) m.rotation.set(0, Math.atan2(camera.position.x - m.position.x, camera.position.z - m.position.z), 0);
    tom.scale.x = -1; tom.rotation.z = 0.012 * Math.sin(ts * 1.5);
    // the arm pushes the door, holds the plate out, and falls back once it has dropped
    arm.rotation.z = -(1.35 * sm(OPEN - 0.5, OPEN, v) - 0.35 * sm(OPEN + 0.6, OPEN + 1.0, v) - 0.85 * sm(DROP + 0.1, DROP + 0.7, v));

    // the plate comes off its clean holes, and later drops from Tom's hand once he is through the door
    const off = sm(2.3, 2.7, v), fall = Math.min(1, Math.max(0, (v - DROP) / 0.4)), rest = Math.max(0, v - DROP - 0.4);
    if (v < OPEN) {
      bolt.position.set(0.13 + 0.25 * off, PLATE.y - 0.1 * off, PLATE.z); bolt.rotation.set(0, 0, 0);
      bolt.scale.setScalar(Math.max(0.001, pop(0, v, 0.25) * (1 - sm(2.7, 3.0, v))));
    } else {
      const now = arm.rotation.z;
      if (v >= DROP) arm.rotation.z = -1;
      tom.updateMatrixWorld(true);
      const hand = arm.localToWorld(HAND.clone());
      arm.rotation.z = now;
      const bounce = 0.09 * Math.abs(Math.sin(rest * 11)) * Math.exp(-rest * 7);
      bolt.position.set(lerp(hand.x, 0.95, fall), lerp(hand.y, 0.03, fall * fall) + bounce, lerp(hand.z, 0.75, fall));
      bolt.rotation.set(0, 0.5 * fall, (Math.PI / 2) * fall); bolt.scale.setScalar(1.2);
    }
    bolt.visible = line === 1 && (v < 3 || v > OPEN + 0.7);
    others.forEach((m, n) => { m.rotation.z = 0.02 * Math.sin(ts * 3 + n); });
    lanterns.forEach((l, n) => { l.intensity = 5 * (1 + 0.08 * Math.sin(ts * 13 + n) + 0.05 * Math.sin(ts * 29 + n * 2)); });
    glass.color.set((ts + 1.2) % 5.3 < 0.12 ? "#eef3ff" : "#7d8fa6");
  }

  const draw = (ts, line, v) => {
    const v1 = line === 1 ? v : 0;
    aim(ts); pose(ts, line, v1);
    const sky = out.createLinearGradient(0, 0, 0, OH); sky.addColorStop(0, "#232c42"); sky.addColorStop(1, "#0d1220");
    out.fillStyle = sky; out.fillRect(0, 0, OW, OH);
    rain(ts, 0.55);
    renderer.render(scene, camera);
    out.drawImage(renderer.domElement, 0, 0);
    rain(ts + 7, 0.12);
    if (line === 0) {
      tag("ONLY TOM SAW IT BOLTED", 80, 110, -0.02, pop(0.6, v), 52);
      const away = 1 - sm(3.3, 3.6, v);
      const [tx, ty] = onScreen(tom.position.x, 1.85, tom.position.z), [ox, oy] = onScreen(...others[2].position.toArray());
      tag("TOM", tx - 60, ty - 20, 0.02, pop(0.9, v) * away, 34);
      tag("A MINUTE BEHIND", ox + 90, oy - 90, 0.02, pop(1.5, v) * away, 34);
      tag("NO TORN WOOD", 1200, 260, 0.03, pop(4.5, v), 54);
      const [px, py] = onScreen(0.12, PLATE.y, PLATE.z);
      ring(px, py, 170, sm(4.9, 5.6, v));
      return;
    }
    tag("UNSCREWED BEFOREHAND", 80, 110, -0.02, pop(0.4, v), 54);
    const k = pop(3.8, v);
    if (k > 0) {
      out.save(); out.translate(1540, 175); out.rotate(-0.12); out.scale(k, k); out.shadowColor = "rgba(0,0,0,.5)"; out.shadowBlur = 16; out.shadowOffsetY = 8;
      out.fillStyle = "#fbf3df"; out.fillRect(-335, -72, 670, 144); out.restore();
      stamp("NEVER BOLTED", 1540, 175, k, RED, 64);
    }
  };
  return draw;
}
