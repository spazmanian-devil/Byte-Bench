import {
  coachNames,
  drawPet,
  makePrint,
  makeCertificate,
  cupImage,
  awards,
} from "./pixel-art.js";
import "./style.css";
import arrowStyles from "./arrows.css?raw";
import * as T from "three";

import trainingHTML from "./training.html?raw";

const root = document.querySelector("#app");
root.innerHTML = `<style>
body{margin:0;overflow:hidden}
#app{position:fixed;inset:0;max-width:none;padding:0;text-align:left;font: bold 14px/1.45 monospace;color:#fff1d2;background:#232038;isolation:isolate}
#app canvas{position:absolute;inset:0;width:100%;height:100%;image-rendering:pixelated;touch-action:none;z-index:-1}
#app section,#app nav{position:absolute;background:#201c33f5;border:2px solid #625771;box-shadow:4px 4px #13122588;padding:12px;left:16px}
#app section{top:16px;color:#74ead0;letter-spacing:2px}
#app aside{position:absolute;right:16px;top:16px;display:flex;gap:5px}
#app nav{bottom:16px;width:min(340px,calc(100% - 60px))}
#app button{background:#38334f;color:#fff1d2;font:inherit;border:1px solid #766b8e;border-radius:0;padding:7px 10px;cursor:pointer}
#app button:hover,#app button:focus-visible{background:#63577b}
#app button.primary{background:#ffd16a;color:#282038;border-color:#ffeaaf}
#app h2{font:bold 19px monospace;margin:0;color:#ffd16a}
#app p{margin:7px 0 12px;font:15px/1.35 system-ui}
#app footer{position:absolute;bottom:16px;right:16px;background:#201c33da;padding:8px}
#app i{display:block;height:5px;background:#514763;margin-top:7px}
#app b{display:block;height:100%;background:#6ce6c5}
@media(max-width:820px){#app footer{display:none}#app aside{top:90px;right:8px}#app nav{bottom:6px}#app section{top:6px}}
${arrowStyles}
</style><header id="workshop-bar"><section>▦ BYTE BENCH <span></span><i><b></b></i></section><aside></aside></header><div id="playfield"><nav></nav><footer>WASD / drag to pan · Q/E Rotate · Scroll Zoom · Esc Overview</footer></div>`;
const ui = (s) => root.querySelector(s),
  panel = ui("nav"),
  bar = ui("#workshop-bar"),
  field = ui("#playfield");
const scene = new T.Scene(),
  cam = new T.OrthographicCamera(-1, 1, 1, -1, 0.1, 140),
  canvas = document.createElement("canvas"),
  r = canvas.getContext("webgl2")
    ? new T.WebGLRenderer({ canvas, antialias: false })
    : fallback(canvas);
scene.background = new T.Color(0x242139);
field.append(r.domElement);
r.shadowMap.enabled = true;
r.shadowMap.type = T.PCFShadowMap;
scene.add(new T.HemisphereLight(0xfff5ea, 0xd4a6cc, 1.85));
const sun = new T.DirectionalLight(0xffdfad, 2.1);
sun.position.set(6, 14, 7);
sun.castShadow = true;
Object.assign(sun.shadow.camera, {
  left: -15,
  right: 15,
  top: 15,
  bottom: -15,
});
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.normalBias = 0.025;
scene.add(sun);
const pi = Math.PI,
  ink = 0x25263e,
  steel = 0xa8b7b0,
  wood = 0xb96a43,
  brown = 0x56372f,
  mint = 0x55dec1,
  gold = 0xffc452,
  red = 0xe56956,
  blue = 0x29455b,
  cream = 0xf4e6c8;
function group(p = scene, x = 0, y = 0, z = 0) {
  const g = new T.Group();
  p.add(g);
  g.position.set(x, y, z);
  return g;
}
const cube = new T.BoxGeometry(),
  materials = new Map();
function box(p, c, x, y, z, w, h, d, geo = cube) {
  if (!materials.has(c))
    materials.set(
      c,
      new T.MeshStandardMaterial({ color: c, flatShading: true }),
    );
  const m = new T.Mesh(geo, materials.get(c));
  m.scale.set(w, h, d);
  m.position.set(x, y, z);
  m.castShadow = m.receiveShadow = true;
  p.add(m);
  return m;
}
const disc = new T.CylinderGeometry(0.5, 0.5, 1, 12);
function fan(p, x, y, z, s, angle = 0) {
  const g = group(p, x, y, z);
  g.rotation.z = angle;
  g.scale.setScalar(s);
  box(g, ink, 0, 0, 0, 1, 0.13, 1);
  box(g, mint, 0, 0.075, 0, 0.92, 0.03, 0.92, disc);
  box(g, blue, 0, 0.1, 0, 0.81, 0.03, 0.81, disc);
  for (let j = 0; j < 6; j++) {
    const a = group(g);
    a.rotation.y = (j * pi) / 3;
    box(a, steel, 0.21, 0.13, 0, 0.27, 0.04, 0.12).rotation.y = 0.45;
  }
  box(g, gold, 0, 0.16, 0, 0.25, 0.06, 0.25, disc);
}
// Workshop
const back = group(),
  left = group();
box(scene, brown, 0, -0.29, 2, 20, 0.5, 20);
// Staggered oak strips. Seed the joinery so the floor stays put on reload.
let woodSeed = 298;
function grain() {
  woodSeed = (woodSeed * 16807) % 2147483647;
  return woodSeed / 2147483647;
}
const oak = [0x985c42, 0xa06446, 0x91553d, 0xa66546, 0x9c5b3e, 0x95593f];
for (let row = 0; row < 32; row++) {
  const z = -8 + (row + 0.5) * 0.625;
  let start = -10;
  while (start < 10) {
    let end = Math.min(10, start + (start === -10 ? 1.1 : 4.4) + grain() * 4.4);
    if (10 - end < 1.1) end = 10;
    const len = end - start;
    box(
      scene,
      oak[Math.floor(grain() * oak.length)],
      (start + end) / 2,
      -0.05,
      z,
      len - 0.025,
      0.1,
      0.606,
    );
    for (let k = 0; k < 6; k++) {
      const w = (0.07 + grain() * 0.54) * len;
      const x = start + 0.04 + w / 2 + grain() * (len - w - 0.08);
      box(
        scene,
        k % 2 ? 0xb5754f : 0x81492f,
        x,
        0.002,
        z + (grain() - 0.5) * 0.5,
        w,
        0.004,
        0.017 + grain() * 0.025,
      ).castShadow = false;
    }
    if (grain() < 0.38) {
      const x = start + len * (0.25 + grain() * 0.5);
      box(scene, 0x82452e, x, 0.007, z, 0.41, 0.006, 0.125, disc);
      box(scene, 0xb7764f, x, 0.012, z, 0.26, 0.006, 0.077, disc);
      box(scene, 0x673923, x, 0.017, z, 0.12, 0.006, 0.049, disc);
    }
    start = end;
  }
}
const wallHeight = 12.6;
box(back, 0x573739, 0, 1.85, -8, 20, 3.7, 0.25);
for (const x of [-8.1, 8.1]) box(back, 0x573739, x, 7.1, -8, 3.8, 6.8, 0.25);
box(back, 0x573739, 0, 11.55, -8, 20, 2.1, 0.25);
box(left, 0x66403d, -10, wallHeight / 2, 2, 0.25, wallHeight, 20);
for (const y of [0.28, wallHeight]) {
  box(left, wood, -9.84, y, 2, 0.28, 0.38, 20);
  box(back, wood, 0, y, -7.84, 20, 0.38, 0.28);
}
for (const x of [-6.2, 0, 6.2]) box(back, wood, x, 7.1, -7.82, 0.21, 6.8, 0.36);
box(back, wood, 0, 10.5, -7.73, 13, 0.32, 0.54);
box(back, wood, 0, 3.76, -7.52, 13, 0.28, 1.12);
// Three strands of jewel lights follow the top edge of the window.
const bulbs = [0xff8178, 0xffd865, 0x79f5cb, 0x89bdff, 0xfca4e4];
const fairyLights = [];
const sparkle = new T.Color(0xffffff);
const calm = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
for (let j = 0; j < 3; j++) {
  const loop = [];
  for (let i = 0; i <= 16; i++) {
    const t = i / 16,
      x = -6.2 + ((j + t) * 12.4) / 3,
      y = 10.54 - 2.72 * t * (1 - t);
    loop.push(new T.Vector3(x, y, -7.42));
    if (i % 2 === 1) {
      box(back, ink, x, y - 0.065, -7.42, 0.095, 0.16, 0.1);
      const light = box(
        back,
        cream,
        x,
        y - 0.21,
        -7.42,
        0.16,
        0.21,
        0.16,
        disc,
      );
      light.material = new T.MeshBasicMaterial({
        color: bulbs[(j * 8 + (i - 1) / 2) % 5],
      });
      light.castShadow = false;
      fairyLights.push({ light, tint: light.material.color.clone() });
      box(back, cream, x, y - 0.27, -7.42, 0.1, 0.13, 0.1);
    }
  }
  box(
    back,
    ink,
    0,
    0,
    0,
    1,
    1,
    1,
    new T.TubeGeometry(new T.CatmullRomCurve3(loop), 24, 0.025, 5),
  );
}
function succulent(x, size, color) {
  const pot = group(back, x, 3.9, -7.36);
  pot.scale.setScalar(size);
  box(pot, color, 0, 0.25, 0, 0.67, 0.5, 0.67, disc);
  box(pot, cream, 0, 0.45, 0, 0.76, 0.13, 0.76, disc);
  box(pot, brown, 0, 0.52, 0, 0.61, 0.03, 0.61, disc);
  for (let i = 0; i < 8; i++) {
    const stem = group(pot, 0, 0.51, 0);
    stem.rotation.y = i * 2.4;
    const h = 0.47 + (i % 3) * 0.16;
    box(
      stem,
      [0x448969, 0x7eb668, 0x94cf86][i % 3],
      0.19,
      h / 2,
      0,
      0.19,
      h,
      0.21,
    ).rotation.z = -0.38 - (i % 3) * 0.17;
  }
}
succulent(-5.55, 1.02, 0xce6c4d);
succulent(-4.7, 0.72, 0x508c9d);
succulent(5.51, 1.04, 0xd68161);
// Pocket console with two screens and an animated sprout creature.
const pocket = group(back, -2.66, 3.91, -7.34);
pocket.rotation.y = 0.12;
box(pocket, 0x985992, 0, 0.067, 0, 1.28, 0.13, 0.78);
box(pocket, ink, 0, 0.14, 0, 0.7, 0.03, 0.54);
box(pocket, 0x84c6e2, 0, 0.16, 0, 0.61, 0.02, 0.46);
for (let i = 0; i < 2; i++)
  box(pocket, cream, -0.48, 0.159, 0, i ? 0.08 : 0.26, 0.04, i ? 0.26 : 0.08);
for (let i = 0; i < 4; i++)
  box(
    pocket,
    bulbs[i],
    0.48 + Math.sin((i * pi) / 2) * 0.102,
    0.16,
    Math.cos((i * pi) / 2) * 0.102,
    0.081,
    0.046,
    0.081,
    disc,
  );
const lid = group(pocket, 0, 0.14, -0.32);
lid.rotation.x = -0.22;
box(lid, 0xb56daa, 0, 0.43, 0, 1.28, 0.87, 0.1);
box(lid, ink, 0, 0.43, 0.06, 1.11, 0.75, 0.025);
box(lid, 0x365676, 0, 0.43, 0.08, 1.01, 0.66, 0.024);
const sprite = group(lid, 0, 0.4, 0.107);
[
  "...gg..",
  "..g.g..",
  ".aaaaa.",
  "aababaa",
  "aaacaaa",
  ".accca.",
  "..a.a..",
].forEach((row, j) =>
  [...row].forEach((ch, i) => {
    const c = { g: mint, a: 0xf9aa63, b: ink, c: cream }[ch];
    if (c)
      box(sprite, c, (i - 3) * 0.061, (3 - j) * 0.061, 0, 0.063, 0.063, 0.014);
  }),
);
const sky = box(back, blue, 0, 7.1, -8.03, 12.6, 6.97, 0.05);
sky.castShadow = false;
const art = document.createElement("canvas");
art.width = 184;
art.height = 88;
const ctx = art.getContext("2d");
function rect(c, x, y, w, h) {
  ctx.fillStyle = c;
  ctx.fillRect(x, y, w, h);
}
// Pixel sunset and staggered rooftops
const bands = [
  "#4c508d",
  "#615d9e",
  "#8667ac",
  "#b975ab",
  "#dc819a",
  "#fa9883",
  "#ffba83",
  "#ffda99",
];
function city(t) {
  bands.forEach((c, i) => rect(c, 0, i * 11, 184, 11));
  for (let i = 0; i < 28; i++) {
    const x = 1 + ((i * 71) % 182),
      y = 2 + ((i * 29) % 32);
    const glow =
      0.5 + 0.5 * Math.sin((calm ? 0 : t) * (1.4 + (i % 3) * 0.52) + i * 2.4);
    ctx.globalAlpha = 0.26 + 0.74 * glow;
    rect("#fff7ce", x, y, 1, 1);
    if (glow > 0.88 && i % 2 === 0) {
      ctx.globalAlpha = (glow - 0.88) * 5;
      rect("#fff7ce", x - 1, y, 3, 1);
      rect("#fff7ce", x, y - 1, 1, 3);
    }
    ctx.globalAlpha = 1;
  }
  for (let y = -12; y <= 12; y++) {
    const w = Math.round(Math.sqrt(150 - y * y));
    rect("#fff2b2", 131 - w, 31 + y, 2 * w, 1);
  }
  for (const [offset, y] of [
    [7, 20],
    [52, 13],
    [102, 34],
    [153, 17],
    [19, 37],
  ]) {
    const x = ((offset + 36 + Math.floor(t * (0.75 + y * 0.035))) % 220) - 36;
    rect("#ffb39f", x, y, 25, 2);
    rect("#ffb39f", x + 6, y - 2, 12, 2);
    rect("#ffd2af", x + 8, y + 2, 23, 1);
  }
  for (let i = 0; i < 36; i++)
    rect("#99598b", i * 6, 41 + ((i * 31) % 14), 6, 47);
  for (let i = 0; i < 16; i++) {
    const x = i * 12,
      y = 46 + ((i * 17) % 22) - (i === 3 ? 19 : 0);
    rect("#414073", x, y, 11, 48);
    rect("#5a5184", x, y, 3, 48);
    rect("#414073", x + 2, y - 3, 6, 3);
    if (i % 3 === 0) {
      rect("#373560", x + 4, y - 12, 1, 10);
      rect("#ff9776", x + 4, y - 12, 2, 2);
    }
    for (let j = 0; j < 3; j++)
      for (let k = 0; k < 9; k++)
        rect(
          (j * 11 + i + k * 7) % 5 < 2 ? "#ffcc82" : "#7873ae",
          x + 1 + j * 3,
          y + 3 + k * 4,
          2,
          2,
        );
  }
  // The train crosses the viaduct behind the closest rooftops.
  rect("#252644", 0, 61, 184, 3);
  rect("#9b6ea5", 0, 61, 184, 1);
  for (let x = 3; x < 184; x += 24) rect("#252644", x, 64, 3, 20);
  const train = Math.floor(((t + 2) % 28) * 19) - 68;
  for (let car = 0; car < 3; car++) {
    const x = train + 22 * car;
    rect("#23233b", x, 54, 21, 7);
    rect("#c9dbdb", x + 1, 53, 19, 6);
    rect("#e96958", x, 58, 21, 2);
    for (let k = 0; k < 5; k++)
      rect(
        k === 2 ? "#4a5982" : "#ffe49a",
        x + 1 + 4 * k,
        54,
        3,
        k === 2 ? 5 : 3,
      );
    if (car === 2) rect("#ffffca", x + 20, 57, 2, 2);
  }
  for (let i = 0; i < 11; i++) {
    const x = i * 17,
      y = 64 + ((i * 13) % 15);
    rect("#252644", x, y, 18, 30);
    rect("#34335a", x + 4, y - 4, 9, 4);
    for (let j = 0; j < 3; j++) rect("#f7a86c", x + 3 + j * 4, y + 3, 2, 4);
  }
}
city(0);
function skyline(t) {
  t.colorSpace = T.SRGBColorSpace;
  t.magFilter = t.minFilter = T.NearestFilter;
  sky.material = new T.MeshBasicMaterial({ map: t });
}
skyline(new T.CanvasTexture(art));
let starTick = -1;
function twinkle(t) {
  const tick = Math.floor(t * 8);
  if (tick === starTick) return;
  starTick = tick;
  city(t);
  fairyLights.forEach(({ light, tint }, i) => {
    const glow =
      (1 + Math.sin((calm ? 0 : t) * (1.56 + (i % 4) * 0.31) + i * 2.4)) * 0.5;
    light.material.color
      .copy(tint)
      .multiplyScalar(0.46 + glow * 0.54)
      .lerp(sparkle, glow ** 5 * 0.45);
    const scale = 1 + 0.17 * glow;
    light.scale.set(0.16 * scale, 0.21 * scale, 0.16 * scale);
  });
  sky.material.map.needsUpdate = true;
}
const lift = 0.76;
function table(x, z, w, d) {
  // Molded silicone repair mat, with the parts wells along the far edge.
  const mat = group(scene, x, lift + 2.5, z);
  if (w < d) mat.rotation.y = pi / 2;
  const W = Math.max(w, d) - 0.46,
    D = Math.min(w, d) - 0.44,
    lip = 0x388795,
    grid = 0x356578;
  box(mat, 0x1d5269, 0, -0.04, 0, W, 0.08, D);
  // Keep the inside seam open on both sections of the L.
  for (const i of [-1, 1]) {
    if (w > d && i === 1)
      box(mat, lip, 1.87, 0.025, D / 2 - 0.05, W - 3.74, 0.06, 0.1);
    else box(mat, lip, 0, 0.025, i * (D / 2 - 0.05), W, 0.06, 0.1);
    if (w > d || i === -1)
      box(mat, lip, i * (W / 2 - 0.05), 0.025, 0, 0.1, 0.06, D);
  }
  const gw = W - 0.49,
    gd = D - 1.22;
  for (let j = 0; j <= Math.floor(gw / 0.32); j++)
    box(
      mat,
      j % 5 ? grid : 0x438396,
      -gw / 2 + j * 0.32,
      0.005,
      0.24,
      0.016,
      0.006,
      gd,
    );
  for (let j = 0; j <= Math.floor(gd / 0.32); j++)
    box(
      mat,
      j % 5 ? grid : 0x438396,
      0,
      0.006,
      0.24 - gd / 2 + j * 0.32,
      gw,
      0.006,
      0.016,
    );
  for (let j = 0; j <= gw / 0.12; j++) {
    if (w > d && j * 0.12 < 3.65) continue;
    const len = j % 5 ? 0.082 : 0.18;
    box(
      mat,
      0xa1d4cc,
      -gw / 2 + j * 0.12,
      0.012,
      D / 2 - 0.16 - len / 2,
      0.028,
      0.012,
      len,
    );
  }
  const count = w > d ? 14 : 5,
    unit = (W - 0.32) / count;
  for (let i = 0; i < count; i++) {
    const a = (i - (count - 1) / 2) * unit,
      b = -D / 2 + 0.455;
    if (w > d && i < 4) continue;
    box(mat, lip, a, 0.023, b, unit - 0.055, 0.051, 0.56);
    box(mat, 0x13374d, a, 0.051, b, unit - 0.17, 0.013, 0.43);
    if (i === 1 || i === 3)
      for (let j = 0; j < 3; j++) {
        let u = a + (j - 1) * 0.21,
          v = b + (j % 2 ? 0.06 : -0.065);
        box(mat, steel, u, 0.086, v, 0.14, 0.062, 0.14, disc);
        box(mat, ink, u, 0.121, v, 0.088, 0.015, 0.027);
      }
    if (i === count - 1)
      for (let j = 0; j < 5; j++)
        box(mat, lip, a + (j - 2) * 0.16, 0.067, b, 0.044, 0.028, 0.4);
  }
}
// Continuous L-shaped worktop. The two flush sections share one corner support.
function top(x, z, w, d) {
  box(scene, brown, x, lift + 2.14, z, w, 0.36, d);
  box(scene, wood, x, lift + 2.36, z, w, 0.12, d);
}
function leg(x, z) {
  box(scene, brown, x, 0.98 + lift / 2, z, 0.44, 1.96 + lift, 0.44);
  box(scene, ink, x, 0.08, z, 0.5, 0.16, 0.5);
}
top(-2.395, -4.8, 14.59, 4.18);
top(-7.6, 0.04, 4.18, 5.5);
for (const [x, z] of [
  [-9.3, -6.5],
  [4.5, -6.5],
  [4.5, -3.11],
  [-5.91, -3.11],
  [-9.3, 2.39],
  [-5.91, 2.39],
])
  leg(x, z);
// Magnetic tool rail and two cups at the back of the bench.
const rail = group(left, -9.59, 6.25, -0.86);
rail.rotation.y = pi / 2;
box(rail, ink, 0, 0, 0, 5.9, 0.4, 0.23);
box(rail, steel, 0, 0, 0.12, 5.76, 0.19, 0.03);
function driver(parent, x, y, z, color, len, tilt) {
  const tool = group(parent, x, y, z);
  tool.rotation.z = tilt;
  box(tool, steel, 0, -0.26, 0, 0.069, len, 0.069, disc);
  box(tool, ink, 0, -0.26 - len / 2, 0, 0.085, 0.14, 0.07);
  box(tool, color, 0, 0.33, 0, 0.21, 0.68, 0.21, disc);
  box(tool, ink, 0, 0.09, 0, 0.23, 0.1, 0.23, disc);
  box(tool, cream, 0, 0.55, 0, 0.217, 0.06, 0.217, disc);
}
for (let i = 0; i < 5; i++)
  driver(
    rail,
    -2.46 + i * 0.55,
    0,
    0.26,
    [mint, red, gold, blue, red][i],
    0.81 + i * 0.14,
    0,
  );
for (const side of [-1, 1]) {
  box(
    rail,
    steel,
    0.86 + side * 0.095,
    -0.32,
    0.23,
    0.071,
    1.45,
    0.087,
  ).rotation.z = side * 0.115;
  box(rail, red, 1.98 + side * 0.16, 0.34, 0.25, 0.17, 0.84, 0.14).rotation.z =
    -side * 0.32;
  box(
    rail,
    steel,
    1.98 + side * 0.095,
    -0.32,
    0.25,
    0.13,
    0.55,
    0.12,
  ).rotation.z = side * 0.16;
}
box(rail, ink, 1.98, -0.05, 0.26, 0.39, 0.33, 0.16);
for (const [x, z, c] of [
  [-5.89, -6.27, 0x597a85],
  [-5.06, -6.27, 0xa75b45],
]) {
  const cup = group(scene, x, lift + 2.58, z);
  box(cup, c, 0, 0.32, 0, 0.54, 0.64, 0.54, disc);
  box(cup, cream, 0, 0.61, 0, 0.58, 0.09, 0.58, disc);
  box(cup, ink, 0, 0.66, 0, 0.47, 0.02, 0.47, disc);
  for (let i = -1; i <= 1; i++)
    driver(
      cup,
      i * 0.16,
      0.9 - 0.08 * i,
      i === 0 ? -0.12 : 0.04,
      [red, mint, gold][i + 1],
      0.87,
      -i * 0.39,
    );
}
// Flat prints use a single texture per design. Clicking a frame opens the pixel art.
const gallery = document.createElement("dialog");
gallery.id = "wall-print";
gallery.setAttribute("aria-labelledby", "print-name");
gallery.innerHTML =
  '<h2 id="print-name"></h2><div></div><button type="button">Close ×</button>';
gallery.querySelector("button").onclick = () => gallery.close();
document.body.append(gallery);
function wallPrint(wall, u, y, size, title, kind) {
  const side = wall === left;
  const frame = group(wall, side ? -9.79 : u, y, side ? u : -7.79);
  if (side) frame.rotation.y = pi / 2;
  frame.scale.setScalar(size);
  box(frame, ink, 0, 0, 0, 3.15, 3.76, 0.09);
  box(frame, cream, 0, 0, 0.055, 3, 3.61, 0.04);
  const canvas = makePrint(kind);
  const texture = new T.CanvasTexture(canvas);
  texture.colorSpace = T.SRGBColorSpace;
  texture.minFilter = texture.magFilter = T.NearestFilter;
  texture.generateMipmaps = false;
  const face = new T.Mesh(
    new T.PlaneGeometry(2.84, 3.44),
    new T.MeshBasicMaterial({ map: texture }),
  );
  face.position.z = 0.085;
  frame.add(face);
  function setImage(image) {
    texture.image = image;
    texture.needsUpdate = true;
    face.userData.paper = image.getContext("2d").getImageData(0, 0, 72, 88);
  }
  setImage(canvas);
  frame.userData.openPrint = () => {
    keys.clear();
    gallery.querySelector("h2").textContent =
      kind === "portrait" ? coachNames[pet] : title;
    gallery.querySelector("div").replaceChildren(texture.image);
    gallery.showModal();
  };
  return setImage;
}
wallPrint(left, -5.73, 9.27, 0.93, "Game On", "pad");
const changePortrait = wallPrint(
  left,
  -2.42,
  9.27,
  0.93,
  coachNames[0],
  "portrait",
);
wallPrint(left, 0.89, 9.27, 0.93, "Dragon Page Inposition", "dragon");
wallPrint(left, 4.2, 9.27, 0.93, "Tony Squawk • Pro Skater", "hawk");
wallPrint(back, -8.17, 8.98, 0.95, "Pulp Friction", "pulp");
wallPrint(back, 8.02, 8.98, 0.97, "Back to the Past", "past");
// Round billiard-ball rug with stitched rings and a block numeral.
const rug = group(scene, -0.59, 0, 1.78);
rug.scale.set(1.87, 1.45, 1.87);
rug.rotation.y = pi / 4;
const circle = new T.CylinderGeometry(0.5, 0.5, 1, 64);
for (const [i, c, w] of [
  [0, 0x171725, 6.52],
  [1, cream, 6.34],
  [2, 0x191925, 6.16],
  [3, 0x282837, 5.79],
  [4, 0x191925, 5.66],
  [5, cream, 3.18],
]) {
  box(rug, c, 0, 0.018 + i * 0.012, 0, w, 0.016, w, circle);
}
for (const z of [-0.93, 0, 0.93]) box(rug, ink, 0, 0.1, z, 1.13, 0.02, 0.34);
for (const x of [-0.55, 0.55])
  for (const z of [-0.47, 0.47]) box(rug, ink, x, 0.1, z, 0.36, 0.02, 0.76);
for (const [x, z, w] of [
  [-1.8, -1.3, 0.34],
  [-1.52, -1.57, 0.42],
  [-1.13, -1.8, 0.46],
  [-0.69, -2.02, 0.46],
])
  box(rug, 0x70778c, x, 0.07, z, w, 0.014, 0.24);
// Soft tufts of yarn along the edge and scattered through the pile.
for (let i = 0; i < 168; i++) {
  const a = (i * 2 * pi) / 168,
    rad = 3.25 + 0.045 * Math.sin(17 * i);
  const tuft = box(
    rug,
    [0x333348, 0x242339, 0x1c1a2d, 0x49465c][i % 4],
    Math.sin(a) * rad,
    0.053,
    Math.cos(a) * rad,
    0.136,
    0.087 + 0.04 * Math.cos(i * 7),
    0.15 + 0.11 * Math.sin(i * 9),
  );
  tuft.rotation.y = a + 0.19;
}
for (let i = 0; i < 160; i++) {
  const a = i * 2.39996,
    rad = 1.7 + (1.36 * ((i * 73) % 161)) / 161;
  box(
    rug,
    [0x29293a, 0x353446, 0x111222][i % 3],
    Math.sin(a) * rad,
    0.065,
    Math.cos(a) * rad,
    0.057,
    0.04,
    0.102,
  ).rotation.y = a + 0.45;
}
table(-2.395, -4.8, 14.59, 4.18);
table(-7.6, -0.185, 4.18, 5.95);
// A swivel chair pulled out beside the worktop.
const chair = group(scene, 5.47, 0, -0.42);
chair.rotation.y = -0.47;
chair.scale.y = 1.22;
for (let i = 0; i < 5; i++) {
  const spoke = group(chair);
  spoke.rotation.y = (i * 2 * pi) / 5;
  box(spoke, ink, 0, 0.28, 0.61, 0.17, 0.14, 1.23);
  box(spoke, ink, 0, 0.15, 1.17, 0.31, 0.23, 0.33);
  box(spoke, steel, 0, 0.15, 1.17, 0.34, 0.1, 0.14);
}
box(chair, steel, 0, 0.76, 0, 0.28, 0.99, 0.28, disc);
box(chair, ink, 0, 1.23, 0, 2.03, 0.24, 1.86);
box(chair, 0x2c8183, 0, 1.47, 0, 1.98, 0.32, 1.84);
box(chair, ink, 0, 2.58, 0.92, 1.91, 2.47, 0.32);
box(chair, 0x337679, 0, 2.64, 0.71, 1.65, 2.17, 0.24);
box(chair, mint, 0, 3.68, 0.9, 1.69, 0.17, 0.4);
box(chair, ink, 0, 3.09, 1.1, 1.31, 0.43, 0.14);
for (let i of [-1, 1]) {
  box(chair, ink, i * 1.05, 1.65, 0, 0.14, 0.9, 0.2);
  box(chair, ink, i * 1.05, 2.13, -0.07, 0.25, 0.16, 1.13);
  box(chair, mint, i * 0.84, 2.65, 1.1, 0.08, 1.91, 0.06);
}
const pythonBook = new T.Group();
const routerBook = new T.Group();
const bookSpines = new Map();
function collectibles(g, y) {
  const skin = 0xffd5b7;
  for (let i = 0; i < 4; i++) {
    const toy = group(g, -1.5 + i, y, 0.67);
    toy.rotation.y = [0.19, -0.09, 0.14, -0.22][i];
    const hair = [0x323153, 0xe48787, 0x6f519e, 0xe7b34e][i];
    const cloth = [0x387d96, 0x9a3258, 0x282a49, 0x347674][i];
    box(toy, ink, 0, 0.045, 0, 0.8, 0.09, 0.7, disc);
    box(toy, cloth, 0, 0.57, 0, 0.33, 0.38, 0.25);
    box(toy, cream, 0, 0.67, 0.139, 0.22, 0.16, 0.04);
    box(toy, red, 0, 0.63, 0.17, 0.075, 0.14, 0.04);
    box(toy, cloth, 0, 0.45, 0, 0.49, 0.13, 0.37);
    box(toy, hair, 0, 1.04, -0.08, 0.66, 0.61, 0.41);
    box(toy, skin, 0, 1, 0.09, 0.56, 0.47, 0.35);
    box(toy, hair, 0, 1.26, 0.04, 0.67, 0.16, 0.51);
    for (const sign of [-1, 1]) {
      box(toy, ink, sign * 0.115, 0.25, 0, 0.099, 0.3, 0.135);
      box(toy, brown, sign * 0.115, 0.15, 0.048, 0.15, 0.119, 0.23);
      const arm = group(toy, sign * 0.19, 0.68, 0);
      arm.rotation.z = sign * (i % 2 === 0 && sign === 1 ? 2.33 : 0.39);
      box(arm, cloth, 0, -0.106, 0, 0.124, 0.26, 0.148);
      box(arm, skin, 0, -0.27, 0, 0.097, 0.098, 0.105);
      box(toy, ink, sign * 0.134, 0.99, 0.272, 0.108, 0.155, 0.021);
      box(toy, cloth, sign * 0.134, 0.96, 0.287, 0.075, 0.076, 0.02);
      box(toy, cream, sign * 0.134 - 0.018, 1.025, 0.3, 0.037, 0.038, 0.012);
      box(toy, 0xf38d91, sign * 0.202, 0.902, 0.27, 0.073, 0.033, 0.016);
      box(toy, hair, sign * 0.298, 1.01, 0.144, 0.098, 0.36, 0.27);
      if (i === 1 || i === 2)
        box(toy, hair, sign * 0.33, 0.87, -0.06, 0.16, 0.78, 0.2).rotation.z =
          sign * 0.14;
    }
    for (let j = -2; j <= 2; j++)
      box(
        toy,
        hair,
        j * 0.119,
        1.194,
        0.289,
        0.114,
        j === 0 ? 0.243 : 0.167,
        0.087,
      ).rotation.z = 0.28;
    box(toy, red, 0, 0.855, 0.27, 0.061, 0.019, 0.012);
    if (i === 3)
      box(toy, red, -0.31, 1.25, 0.17, 0.21, 0.17, 0.18).rotation.z = 0.4;
    if (i === 0)
      for (let j = -1; j < 2; j++)
        box(toy, hair, 0.17 * j, 1.349, 0, 0.137, 0.161, 0.26).rotation.z =
          -0.55;
  }
}
// A pair of plush cat slippers.
const slippers = group(scene);
for (const side of [-1, 1]) {
  const shoe = group(slippers, 7.48 + side * 0.415, 0, -4.31 + side * 0.08);
  shoe.rotation.y = side * 0.15 - 0.24;
  box(shoe, 0x945969, 0, 0.075, 0, 0.699, 0.15, 1.31, circle);
  box(shoe, 0xffbcaa, 0, 0.153, 0, 0.69, 0.102, 1.27, circle);
  box(shoe, 0xc3777c, 0, 0.213, 0.25, 0.49, 0.024, 0.59, circle);
  box(shoe, cream, 0, 0.312, -0.277, 0.71, 0.32, 0.755, disc);
  for (const sign of [-1, 1]) {
    box(
      shoe,
      0xffb5a1,
      sign * 0.21,
      0.48,
      -0.48,
      0.167,
      0.172,
      0.18,
    ).rotation.z = -sign * 0.31;
    box(shoe, ink, sign * 0.13, 0.482, -0.266, 0.074, 0.025, 0.06);
  }
  box(shoe, 0xe97f87, 0, 0.481, -0.16, 0.089, 0.028, 0.062);
}
function shelf(x, z, angle) {
  const g = group(scene, x, 0, z);
  g.rotation.y = angle;
  const levels = x < 0 ? 5 : 3,
    height = 0.28 + 1.6 * levels;
  for (let i = 0; i < 9; i++)
    box(
      g,
      i % 2 ? 0x764333 : 0x693b32,
      (i - 4) * 0.482,
      height / 2,
      -0.98,
      0.477,
      height,
      0.09,
    );
  for (let sign of [-1, 1]) {
    box(g, 0x9c593a, sign * 2.12, height / 2, 0, 0.123, height, 2.13);
    box(g, 0xe49b63, sign * 2.12, height / 2, 1.07, 0.096, height, 0.031);
    for (let i = 0; i < 12; i++)
      box(
        g,
        i % 2 ? 0xad6a44 : 0x83482e,
        sign * 2.183,
        0.8 + ((i * 1.7) % (height - 1.6)),
        -0.97 + i * 0.17,
        0.009,
        1.2 + (i % 3) * 0.2,
        0.026,
      );
  }
  for (let k = 0; k <= levels; k++) {
    const y = 0.21 + 1.6 * k;
    box(g, 0xb67348, 0, y, 0, 4.4, 0.14, 2.26);
    box(g, 0xdb965c, 0, y + 0.025, 1.135, 4.4, 0.054, 0.021);
    for (let i = 0; i < 6; i++)
      box(
        g,
        0x8b5237,
        -1.76 + 0.62 * i,
        y - 0.027,
        1.139,
        0.37 + (i % 2) * 0.27,
        0.021,
        0.016,
      );
    if (k === levels) break;
    if (x < 0 && k === 2) {
      collectibles(g, y + 0.07);
      continue;
    }
    for (let j = 0; j < 10; j++) {
      const a = -1.8 + j * 0.4,
        h = 0.87 + ((j * 7 + k * 3) % 5) * 0.1;
      let book = g;
      if (x < 0 && k === 3 && j === 5) book = pythonBook;
      if (x > 0 && k === 1 && j === 7) book = routerBook;
      if (book !== g) {
        g.add(book);
        book.position.z = 0.25;
        bookSpines.set(g, { book, emblem: new T.Vector3(a, y + 0.66, 1.08) });
      }
      if (book === pythonBook) {
        box(book, gold, a, y + 0.66, 1.08, 0.24, 0.22, 0.05);
        box(book, blue, a, y + 0.79, 1.09, 0.19, 0.14, 0.05);
      } else if (book === routerBook) {
        // A pocket-sized signal meter on the spine.
        for (let bar = 0; bar < 3; bar++) {
          const barHeight = 0.1 * (bar + 1);
          box(
            book,
            gold,
            a + (bar - 1) * 0.096,
            y + 0.5 + barHeight / 2,
            1.08,
            0.066,
            barHeight,
            0.05,
          );
        }
      }
      box(
        book,
        book === routerBook
          ? 0x167e87
          : [
              0x47676b, 0x995542, 0xe1ba85, 0x324257, 0xbc814a, 0x694454,
              0x39817d,
            ][(j * 3 + k * 4 + (j % 3)) % 7],
        a,
        y + 0.07 + h / 2,
        0.46,
        0.36,
        h,
        1.2,
      );
      box(book, 0x613b32, a, y + 0.35, 1.065, 0.36, 0.07, 0.04);
      box(book, 0xebcc95, a, y + h - 0.08, 1.066, 0.28, 0.05, 0.04);
    }
  }
  return g;
}
shelf(-8.53, 8.85, pi / 2);
shelf(7.46, -6.42, 0);
// Ginger tabby napping on a tufted cushion
const bed = group(scene, 7.46, 5.08, -6.42);
// Oval quilted pad and a padded rim that dips in front.
box(bed, 0x276075, 0, 0.13, 0, 4.12, 0.26, 2.24, circle);
box(bed, 0xffd7b7, 0, 0.27, 0, 3.84, 0.16, 2.03, circle);
const puff = new T.SphereGeometry(0.5, 8, 6);
for (let i = 0; i < 28; i++) {
  const a = (i * 2 * pi) / 28,
    front = Math.cos(a);
  const height = 0.77 - 0.56 * T.MathUtils.smoothstep(front, 0.69, 0.96);
  const x = 1.82 * Math.sin(a),
    z = 0.91 * front;
  const roll = box(
    bed,
    i % 2 ? 0x399c9e : 0x409fa1,
    x,
    0.22 + height / 2,
    z,
    0.69,
    height,
    0.47,
    puff,
  );
  roll.rotation.y = Math.atan2(Math.sin(a), 2 * front);
  const trim = box(bed, 0x9bf2d9, x, 0.2 + height, z, 0.57, 0.105, 0.24, puff);
  trim.rotation.y = roll.rotation.y;
}
// Companions share the same bed design. Keep their scene roots separate for inspection.
const pupBed = bed.clone();
pupBed.position.set(7.56, 0, -3.81);
pupBed.scale.setScalar(0.92);
pupBed.rotation.y = -0.24;
scene.add(pupBed);
const pup = group(pupBed, 0, 0.38, 0);
const sand = 0xf2c078,
  muzzle = 0xffe4b3,
  pink = 0xf98296;
box(pup, sand, -0.33, 0.64, -0.09, 1.56, 0.87, 0.89);
box(pup, muzzle, 0.32, 0.59, 0.08, 0.52, 0.77, 0.89);
box(pup, sand, -1.12, 0.83, -0.1, 0.25, 0.25, 0.29);
for (const x of [-0.74, 0.24])
  for (const z of [-0.3, 0.35]) {
    box(pup, sand, x, 0.24, z, 0.37, 0.45, 0.33);
    box(pup, muzzle, x + 0.05, 0.08, z + 0.065, 0.39, 0.18, 0.36);
  }
const face = group(pup, 0.61, 1.04, 0.09);
face.rotation.y = 0.45;
box(face, sand, 0, 0, 0, 1.13, 0.96, 0.9);
box(face, muzzle, 0, 0.16, 0.46, 0.18, 0.61, 0.03);
for (const i of [-1, 1]) {
  const ear = group(face, i * 0.409, 0.63, -0.09);
  ear.rotation.z = -i * 0.18;
  box(ear, sand, 0, 0, 0, 0.36, 0.66, 0.25);
  box(ear, sand, 0, 0.35, 0, 0.24, 0.13, 0.21);
  box(ear, 0xd58267, 0, 0.08, 0.13, 0.227, 0.414, 0.04);
  box(face, ink, i * 0.301, 0.058, 0.474, 0.198, 0.235, 0.058);
  box(face, cream, i * 0.301 - 0.04, 0.115, 0.51, 0.063, 0.066, 0.03);
  box(face, muzzle, i * 0.148, -0.227, 0.515, 0.336, 0.29, 0.19);
}
box(face, ink, 0, -0.145, 0.64, 0.238, 0.142, 0.104);
box(face, pink, 0.04, -0.432, 0.59, 0.16, 0.173, 0.078);
box(pup, 0x298e94, 0.276, 0.86, 0.01, 0.23, 0.68, 1.01);
box(pup, gold, 0.26, 0.68, 0.546, 0.175, 0.06, 0.175, disc).rotation.x = pi / 2;
const terrarium = group(scene, 7.46, 5.08, -6.42),
  ship = group(scene, 7.46, 5.08, -6.42);
function pane(parent, x, y, z, w, h, d, geo) {
  const m = box(parent, 0xa0e5ef, x, y, z, w, h, d, geo);
  m.userData.clearPane = true;
  m.material = new T.MeshBasicMaterial({
    color: 0x96edff,
    transparent: true,
    opacity: 0.115,
    depthWrite: false,
  });
  m.castShadow = false;
  return m;
}
for (const y of [0.095, 2.25]) box(terrarium, ink, 0, y, 0, 4.05, 0.17, 2.04);
for (const side of [-1, 1]) {
  pane(terrarium, 0, 1.18, side * 0.966, 3.94, 2.11, 0.035);
  pane(terrarium, side * 1.96, 1.18, 0, 0.035, 2.11, 1.92);
  for (const z of [-0.96, 0.96])
    box(terrarium, blue, side * 1.96, 1.18, z, 0.09, 2.11, 0.09);
}
box(terrarium, 0x866342, 0, 0.245, 0, 3.9, 0.16, 1.88);
for (let i = -7; i <= 7; i++)
  box(terrarium, steel, 0.218 * i, 2.348, 0, 0.065, 0.03, 1.64);
function twig(x, y, z, length, tilt) {
  box(terrarium, 0x995d3d, x, y, z, length, 0.145, 0.17).rotation.z = tilt;
}
twig(-0.05, 0.84, 0.05, 3.7, 0.275);
twig(0.57, 0.67, 0.07, 1.1, 1.18);
twig(-1.2, 0.81, 0.04, 0.72, 1.27);
for (const side of [-1, 1])
  for (let i = 0; i < 5; i++)
    box(
      terrarium,
      [0x44875a, 0x89be53, 0x4da771][i % 3],
      side * (1.2 + i * 0.135),
      0.55 + i * 0.098,
      -0.55,
      0.26,
      0.67 + i * 0.17,
      0.26,
    ).rotation.z = side * (0.5 - i * 0.14);
const cami = group(terrarium, 0.06, 1.19, 0.15);
cami.rotation.z = 0.24;
const leaf = 0x8adc54;
box(cami, leaf, 0, 0, 0, 1.08, 0.47, 0.43);
box(cami, 0xc0ed6c, 0.07, 0.267, 0, 0.68, 0.127, 0.39);
for (let i = -1; i <= 1; i++)
  box(cami, 0x3aa672, i * 0.272, 0.045, 0.224, 0.1, 0.329, 0.044).rotation.z =
    -0.22;
for (let i = 0; i < 27; i++) {
  const a = i * 0.32,
    r = 0.39 - i * 0.013;
  box(
    cami,
    leaf,
    -0.89 + r * Math.cos(a),
    -0.09 + r * Math.sin(a),
    0.045,
    0.16,
    0.16,
    0.19,
  );
}
box(cami, leaf, 0.66, 0.14, 0, 0.64, 0.55, 0.55);
for (const side of [-1, 1]) {
  box(cami, 0x50b963, side * 0.38, -0.25, 0.178, 0.18, 0.21, 0.241);
  box(cami, 0xc8f17e, 0.71, 0.22, side * 0.31, 0.274, 0.274, 0.14);
  box(cami, ink, 0.768, 0.235, side * 0.4, 0.112, 0.12, 0.045);
}
box(cami, 0x246754, 0.86, 0.006, 0.282, 0.23, 0.046, 0.037);
// Model ship in a horizontal glass bottle.
box(ship, brown, 0, 0.13, 0, 3.41, 0.26, 1.19);
for (const x of [-1, 1]) box(ship, wood, x, 0.33, 0, 0.16, 0.25, 1.33);
pane(ship, -0.23, 1.18, 0, 1.72, 2.89, 1.72, disc).rotation.z = pi / 2;
pane(ship, 1.52, 1.18, 0, 0.71, 0.72, 0.71, disc).rotation.z = pi / 2;
box(ship, 0xc28755, 1.92, 1.18, 0, 0.57, 0.32, 0.57, disc).rotation.z = pi / 2;
for (const x of [-1.65, 1.17])
  box(
    ship,
    mint,
    x,
    1.18,
    0,
    1.74,
    0.052,
    1.74,
    new T.CylinderGeometry(0.5, 0.5, 1, 12, 1, true),
  ).rotation.z = pi / 2;
box(ship, 0x3284a1, -0.23, 0.565, 0, 2.58, 0.141, 0.82);
box(ship, 0x964535, -0.23, 0.767, 0, 1.97, 0.29, 0.49);
box(ship, gold, -0.23, 0.918, 0, 2.21, 0.075, 0.53);
box(ship, ink, -0.34, 1.387, 0, 0.066, 1.124, 0.07);
for (let i = 0; i < 6; i++) {
  box(
    ship,
    cream,
    -0.46 - i * 0.058,
    1.735 - i * 0.131,
    0,
    0.178 + i * 0.116,
    0.134,
    0.064,
  );
  box(
    ship,
    0xffd797,
    -0.204 + i * 0.063,
    1.59 - i * 0.109,
    0,
    0.15 + i * 0.124,
    0.112,
    0.06,
  );
}
box(ship, red, -0.126, 1.881, 0, 0.4, 0.13, 0.07);
const cat = group(bed, 0, 0.35, 0),
  fur = 0xf79b45,
  stripe = 0xb95632;
cat.scale.setScalar(0.65);
const torso = group(cat);
const dreams = Array.from({ length: 3 }, () => {
  const z = group(bed);
  for (const y of [-0.19, 0.19]) box(z, cream, 0, y, 0, 0.43, 0.088, 0.06);
  for (let j = -1; j <= 1; j++)
    box(z, cream, j * 0.102, j * 0.098, 0, 0.125, 0.109, 0.06);
  return z;
});
box(torso, fur, -0.36, 0.46, -0.09, 2.18, 0.85, 1.41);
box(torso, fur, -0.36, 0.89, -0.09, 1.68, 0.18, 1.12);
for (let x of [-0.99, -0.53, -0.07]) {
  box(torso, stripe, x, 0.99, -0.28, 0.16, 0.04, 0.76);
  box(torso, stripe, x, 0.75, -0.79, 0.16, 0.27, 0.04);
}
box(cat, fur, 0.83, 0.55, 0.18, 1.21, 0.97, 1.15);
box(cat, cream, 0.86, 0.32, 0.77, 0.84, 0.35, 0.12);
box(cat, 0x9c4945, 0.86, 0.45, 0.86, 0.14, 0.11, 0.08);
for (let i of [-1, 1]) {
  const x = 0.84 + i * 0.38;
  box(cat, fur, x, 1.13, 0.15, 0.36, 0.33, 0.38);
  box(cat, fur, x + i * 0.06, 1.35, 0.13, 0.21, 0.16, 0.33);
  box(cat, 0xf27774, x, 1.15, 0.35, 0.21, 0.21, 0.04);
  box(cat, ink, 0.86 + i * 0.31, 0.61, 0.77, 0.22, 0.052, 0.045).rotation.z =
    i * 0.12;
  box(cat, cream, 0.83 + i * 0.39, 0.1, 0.67, 0.38, 0.2, 0.49);
}
box(cat, stripe, -1.44, 0.28, 0.26, 0.37, 0.46, 1.18);
box(cat, fur, -0.93, 0.25, 0.78, 1.27, 0.41, 0.38);
box(cat, cream, -0.16, 0.25, 0.78, 0.39, 0.41, 0.38);
// Accept hits on the bedding or tank glass as well as the small pets.
// Only the pet itself gets outlined. These discoveries never enter the build steps.
const discoveries = new Map([
  [
    bed,
    {
      obj: cat,
      name: coachNames[0],
      info: "Prrrr… Rufus is dreaming about chasing the mouse.",
    },
  ],
  [
    pupBed,
    {
      obj: pup,
      name: coachNames[1],
      info: "Enzo heard “fetch the driver” and came back with a screwdriver.",
    },
  ],
  [
    terrarium,
    {
      obj: cami,
      name: coachNames[2],
      info: "Pascal is hiding in plain sight. He calls it incognito mode.",
    },
  ],
  [
    pythonBook,
    {
      obj: pythonBook,
      name: "Python for Chumps",
      info: "Chapter 1 • Why does my snake care about indentation?",
    },
  ],
  [
    routerBook,
    {
      obj: routerBook,
      name: "How to Train Your Router",
      info: "Chapter 1 • Sit. Stay. Stop dropping the connection.",
    },
  ],
]);
const tv = group(scene, -8.43, 8.29, 8.85);
tv.rotation.y = pi / 2 + 0.36;
box(tv, brown, 0, 1.23, 0, 3.05, 2.4, 1.86);
box(tv, ink, -0.25, 1.23, 0.95, 2.3, 1.96, 0.15);
box(tv, blue, -0.25, 1.23, 1.05, 2.03, 1.67, 0.08);
for (let i of [1.35, 1.94])
  box(tv, steel, 1.13, i, 1, 0.4, 0.22, 0.4, disc).rotation.x = pi / 2;
for (let i = 0; i < 4; i++)
  box(tv, ink, 1.12, 0.4 + i * 0.16, 0.96, 0.52, 0.06, 0.1);
for (let i of [-1, 1])
  box(tv, steel, i * 0.43, 3, 0, 0.06, 1.52, 0.06).rotation.z = -i * 0.67;
// Sky Paws, an original looping pixel cartoon.
const film = document.createElement("canvas");
film.width = 96;
film.height = 80;
const pen = film.getContext("2d");
const reel = new T.CanvasTexture(film);
reel.magFilter = reel.minFilter = T.NearestFilter;
reel.colorSpace = T.SRGBColorSpace;
const crt = box(tv, ink, -0.25, 1.23, 1.099, 2.01, 1.65, 0.012);
crt.material = new T.MeshBasicMaterial({ map: reel });
crt.castShadow = crt.receiveShadow = false;
const coat = {
  x: "#422e47",
  w: "#fff1cf",
  o: "#ec975a",
  p: "#ff9384",
  r: "#e94559",
  y: "#ffcf53",
};
const puppy = [
  ".............xxxxxx...",
  "...........xxoooooox..",
  "..........xooooowwoox.",
  ".........xooooowwwwwx.",
  ".........xooooxwwxwwxx",
  "...xxxxxxxooooxwwxwwwx",
  "..xwwwwooxoooppwwwwxxx",
  ".xwwwwwwooxowwwwwwwxx.",
  "xwwwowwwwrrxwwxxwwx...",
  "xwwoowwwwrrrxxxxxx....",
  ".xwwwwwwwwrrwwwwwx....",
  "..xxxxxxxxxxxxxxxx....",
];
let channel = 0;
let filmTick = -1;
function television(time) {
  const tick = Math.floor(time * 16);
  if (tick === filmTick) return;
  filmTick = tick;
  function block(c, x, y, w, h) {
    pen.fillStyle = c;
    pen.fillRect(Math.round(x), Math.round(y), w, h);
  }
  ["#4270af", "#558cca", "#78b5df", "#9acfe3", "#ffcfb5"].forEach((c, i) =>
    block(c, 0, i * 16, 96, 16),
  );
  for (let i = 0; i < 8; i++) {
    const x = 96 - ((tick * ((i % 3) + 1) + i * 47) % 136),
      y = 4 + i * 10;
    block("#fbebe5", x, y, 27, 4);
    block("#fff9e5", x + 4, y - 3, 17, 4);
    block("#fff9e5", x + 10, y - 6, 7, 4);
  }
  const x = 29 + Math.round(4 * Math.sin(time * 1.7)),
    y = 25 + Math.round(6 * Math.sin(time * 3));
  const flap = Math.round(3 * Math.sin(time * 9));
  for (let i = 0; i < 22; i++) {
    block(
      coat.r,
      x + 17 - i * 2,
      y + 16 + Math.sin(time * 8 - i * 0.54) * 2,
      2,
      5,
    );
    if (i % 6 < 2)
      block(
        coat.y,
        x + 17 - i * 2,
        y + 17 + Math.sin(time * 8 - i * 0.54) * 2,
        2,
        2,
      );
  }
  for (const [a, b] of [
    [-5, 19 + flap],
    [29, 20 - flap],
  ]) {
    block(coat.x, x + a, y + b, 14, 7);
    block(coat.w, x + a + 2, y + b + 2, 10, 3);
  }
  for (let i = 0; i < 5; i++)
    block(coat.w, x - i * 2, y + 14 - i * (1 + flap / 3), 5, 4);
  puppy.forEach((row, j) =>
    [...row].forEach((s, i) => {
      if (coat[s]) block(coat[s], x + i * 2, y + j * 2, 2, 2);
    }),
  );
  for (let i = 0; i < 7; i++) {
    const h = y + 4 + Math.round((i * flap) / 3);
    block(coat.x, x + 21 - i * 2, h, 5, 9);
    block("#a85440", x + 22 - i * 2, h + 2, 4, 5);
  }
  for (let i = 0; i < 4; i++) {
    const sx = 94 - ((tick * 2 + i * 29) % 98),
      sy = 10 + ((i * 19) % 63);
    block("#fff5af", sx, sy, 5, 1);
    block("#fff5af", sx + 2, sy - 2, 1, 5);
  }
  if (channel === 1) {
    block("#20204b", 0, 0, 96, 80);
    for (let i = 0; i < 32; i++)
      block(
        i % 3 ? "#fff4bb" : "#9978df",
        95 - ((tick + i * 41) % 96),
        (i * 31) % 80,
        2,
        2,
      );
    block("#fd9077", 61, 13, 18, 23);
    block("#fd9077", 58, 16, 24, 17);
    block("#ffdda4", 51, 23, 38, 3);
    const y = 41 + Math.sin(time * 2) * 9;
    block("#f9bc42", 12 - (tick % 6), y + 5, 19, 5);
    block("#99dfe2", 22, y, 21, 14);
    block("#e64e72", 43, y + 3, 6, 8);
    block("#222150", 33, y + 4, 7, 6);
    block("#f25d69", 23, y - 5, 6, 24);
  } else if (channel === 2) {
    block("#115d79", 0, 0, 96, 80);
    block("#f5c17f", 0, 73, 96, 7);
    for (let i = 0; i < 11; i++)
      block("#6fca98", 8 * i, 66 + 5 * Math.sin(i), 3, 7);
    for (let i = 0; i < 4; i++) {
      const x = ((tick + i * 37) % 125) - 22,
        y = 9 + 14 * i + 3 * Math.sin(i + time * 3);
      block(i % 2 ? "#ff897b" : "#ffcd58", x, y, 15, 9);
      block("#ffb28f", x - 4, y + 2, 5, 6);
      block("#fcf0d6", x + 5, y, 3, 9);
      block("#281f44", x + 11, y + 2, 2, 2);
      block("#85e2dd", x + 17, y - 4 - (tick % 6), 2, 2);
    }
  }
  reel.needsUpdate = true;
}
television(0);
function tuneTV() {
  if (focus === tv) {
    channel = (channel + 1) % 3;
    filmTick = -1;
    say(["Sky Paws", "Moon patrol", "Reef cam"][channel], true);
    return;
  }
  clear();
  pan.set(0, 0, 0);
  zoom = 1;
  focus = tv;
  angle = tv.rotation.y;
  show();
}
// Turn the glass into the room during assembly, then turn it sideways at the test station.
const hardwareScale = 0.56;
const buildAngle = pi / 4;
const tower = group(scene, -7.82, lift + 2.52, -4.9);
tower.rotation.y = buildAngle - pi / 2;
function caseViewAngle() {
  return n < testStart ? buildAngle : pi / 2;
}
box(tower, ink, 0, 0.09, 0, 2.68, 0.18, 5.32);
for (const sign of [-1, 1]) {
  box(tower, ink, sign * 1.08, 6.12, 0, 0.52, 0.18, 5.32);
  box(tower, ink, 0, 6.12, sign * 2.55, 1.64, 0.18, 0.22);
}
for (let j = -12; j <= 12; j++)
  box(tower, blue, 0, 6.12, j * 0.195, 1.64, 0.09, 0.067);
box(tower, 0x454b61, -1.25, 3.1, 0, 0.18, 6, 5.32);
for (let z of [-2.57, 2.57]) {
  box(tower, ink, 1.24, 3.1, z, 0.17, 6, 0.18);
  for (let j = 0; j < 8; j++)
    box(tower, blue, -1 + j * 0.29, 3.1, z, 0.12, 6, 0.14);
}
tower.scale.setScalar(hardwareScale);
const glass = box(tower, 0, 1.35, 3.1, 0, 0.05, 5.94, 5.14);
glass.material = new T.MeshBasicMaterial({
  color: 0x97eaff,
  transparent: true,
  opacity: 0.16,
  depthWrite: false,
});
glass.castShadow = false;
const board = group(scene, -4.12, lift + 2.56, -4.59);
board.scale.setScalar(hardwareScale);
box(board, 0x397b70, 0, 0, 0, 4, 0.18, 2.8);
box(board, 0x285c58, 1.31, 0.14, -0.62, 0.91, 0.12, 0.8);
for (let i = 0; i < 6; i++)
  box(board, steel, -1.79 + i * 0.27, 0.27, 1.14, 0.24, 0.36, 0.46);
box(board, ink, -0.7, 0.14, 0, 0.74, 0.1, 0.74);
for (let i = 0; i < 4; i++)
  box(board, ink, -0.65, 0.15, -0.68 - i * 0.16, 1.53, 0.12, 0.105);
box(board, ink, 0.33, 0.16, 0.43, 0.13, 0.15, 1.62);
for (let x of [-1.88, 1.88])
  for (let z of [-1.29, 1.29])
    box(board, gold, x, 0.12, z, 0.13, 0.06, 0.13, disc);
const steps = [];
function part(name, info, x, z, parent, pos, rot = 0) {
  const obj = group(
    scene,
    x < -6 ? x : x - 2.83,
    lift + 2.52,
    x < -6 ? z + 0.38 : z,
  );
  obj.scale.setScalar(hardwareScale);
  steps.push({ name, info, obj, parent, pos, rot });
  return obj;
}
for (const i of [-1, 1]) {
  box(board, steel, -0.7 + i * 0.34, 0.21, 0, 0.07, 0.06, 0.74);
  box(board, steel, -0.7, 0.21, i * 0.34, 0.68, 0.06, 0.07);
}
box(board, gold, -1.04, 0.25, 0.34, 0.1, 0.03, 0.1);
box(board, ink, 1.41, 0.13, 1.31, 0.36, 0.08, 0.1);
box(board, ink, -0.55, 0.15, -1.29, 1.24, 0.13, 0.14);
box(board, ink, -1.86, 0.15, 0.58, 0.2, 0.13, 0.38);
const cpu = part(
  "CPU",
  "Match the gold corner triangle to the socket marker. Lower the chip without force and close the retention frame.",
  1.52,
  -3.65,
  board,
  [-0.7, 0.19, 0],
);
box(cpu, steel, 0, 0.09, 0, 0.56, 0.18, 0.56);
box(cpu, gold, -0.22, 0.19, 0.22, 0.1, 0.03, 0.1);
const ram = part(
  "RAM • A2 + B2",
  "Insert the two RAM sticks into A2 and B2, the second and fourth slots from the CPU on this board. Match each notch and press until the latches close.",
  1.48,
  -4.55,
  board,
  [-0.65, 0.21, -0.84],
);
for (let z of [0, -0.32]) {
  box(ram, ink, 0, 0.25, z, 1.45, 0.5, 0.09);
  box(ram, mint, 0, 0.51, z, 1.45, 0.06, 0.1);
}
const ssd = part(
  "M.2 NVMe SSD",
  "Insert at an angle, lower it and secure the free end. This drive gets power and data through its slot.",
  1.48,
  -5.57,
  board,
  [1.41, 0.11, 0.74],
  pi / 2,
);
box(ssd, 0x176859, 0, 0.05, 0, 1.12, 0.1, 0.34);
for (let i of [-0.34, 0, 0.34]) box(ssd, ink, i, 0.12, 0, 0.26, 0.08, 0.28);
box(ssd, gold, 0.54, 0.11, 0, 0.08, 0.05, 0.31);
steps.push({
  obj: board,
  name: "Motherboard",
  info: "Support the attached radiator. Align the rear ports and secure the board to its standoffs. Fasten the 360 mm radiator under the case roof with all three 120 mm fans exhausting upward.",
  parent: tower,
  pos: [-1, 3.45, 0.44],
  vertical: true,
});
const psu = part(
  "Power supply",
  "Fit the PSU in the lower bay with its fan facing a vent. Keep mains power disconnected during assembly.",
  -8.21,
  -2.8,
  tower,
  [-0.21, 0.2, 1.01],
);
box(psu, ink, 0, 0.51, 0, 1.82, 1, 1.88);
fan(psu, 0, 1.02, 0, 1.34);
const hdd = part(
  "3.5″ SATA HDD",
  "Mount the hard drive in the lower drive cage. It will need separate SATA data and power cables.",
  -6.8,
  -2.8,
  tower,
  [-0.23, 0.24, -1.13],
);
box(hdd, steel, 0, 0.24, 0, 1.56, 0.44, 1.82);
box(hdd, blue, 0, 0.47, 0, 1.18, 0.04, 1.18, disc);
box(hdd, cream, 0, 0.5, 0, 0.88, 0.03, 0.42);
const fans = part(
  "Intake fans",
  "Mount both fans at the front. Use the airflow arrows to point air into the case.",
  -6.83,
  -1.28,
  tower,
  [0.12, 3.26, -2.26],
);
fans.rotation.y = pi / 2;
for (let x of [-0.84, 0.84]) fan(fans, x, 0.11, 0, 1.6);
const paste = part(
  "Thermal paste",
  "Apply paste to the metal top of the installed CPU, never the socket. It fills tiny gaps under the cooler. Skip this if the cooler has pre-applied paste.",
  -6.74,
  0.13,
  null,
  [],
);
box(paste, cream, 0, 0.17, 0, 1.1, 0.31, 0.32);
box(paste, mint, 0, 0.18, 0, 0.6, 0.33, 0.34);
box(paste, steel, 0.74, 0.17, 0, 0.45, 0.1, 0.1);
box(paste, ink, -0.69, 0.17, 0, 0.3, 0.24, 0.24);
// 80 mm per local unit. Three 120 mm fans plus radiator end tanks.
const cooler = part(
  "360 mm AIO • Pump block",
  "On the workbench, remove the cold plate film and seat the pump block on the pasted CPU. Tighten evenly in a cross pattern. Support the attached radiator beside the board.",
  -8.29,
  -0.98,
  null,
  [],
);
const radiator = group(cooler);
box(radiator, ink, 0, 0.15, 0, 1.57, 0.3, 4.86);
for (const z of [-1.5, 0, 1.5]) fan(radiator, 0, 0.4, z, 1.5);
const pump = group(cooler, 0.85, 0.02, 2.86);
box(pump, 0xb66e47, 0, 0.035, 0, 0.73, 0.07, 0.73);
box(pump, ink, 0, 0.26, 0, 0.83, 0.42, 0.83);
box(pump, mint, 0, 0.49, 0, 0.69, 0.07, 0.69, disc);
box(pump, blue, 0, 0.53, 0, 0.49, 0.04, 0.49, disc);
const hoses = group(cooler);
function tube(parent, points) {
  const curve = new T.CatmullRomCurve3(points.map((a) => new T.Vector3(...a)));
  box(
    parent,
    ink,
    0,
    0,
    0,
    1,
    1,
    1,
    new T.TubeGeometry(curve, 32, 0.066, 7, false),
  );
}
for (const j of [-1, 1])
  tube(hoses, [
    [j * 0.18, 0.2, 2.34],
    [-0.26 + j * 0.18, 0.68, 2.83],
    [0.42, 0.32, 2.86 + j * 0.17],
  ]);
const gpu = part(
  "Graphics card",
  "Seat the card in the primary PCIe x16 slot and secure its rear bracket. This model uses one 8-pin PCIe power plug.",
  0.56,
  -4.65,
  board,
  [0.33, 0.2, 0.38],
);
box(gpu, gold, 0.45, 0.05, 0.05, 0.112, 0.065, 1.43);
box(gpu, ink, 0, 0.17, 0, 0.79, 0.3, 2.82);
for (let z of [-0.88, 0, 0.88]) fan(gpu, 0, 0.34, z, 0.77);
box(gpu, steel, 0, 0.19, 1.41, 1, 0.38, 0.08);
// Cable routes in case coordinates
function wire(c, points, radius = 0.047) {
  const curve = new T.CatmullRomCurve3(points.map((a) => new T.Vector3(...a)));
  const line = box(
    tower,
    c,
    0,
    0,
    0,
    1,
    1,
    1,
    new T.TubeGeometry(curve, 32, radius, 6, false),
  );
  const [x, y, z] = points.at(-1);
  line.userData.route = true;
  box(tower, c, x, y, z, 0.17, 0.17, 0.17).userData.route = true;
  return line;
}
const spools = [[], [], []];
const power = [0.68, 0.84, 0.33],
  edge = -0.84;
function cable(label, note, color, ...paths) {
  const j = spools.flat().length;
  const stack = spools[j % 3];
  const o = part(label, note, -8.59 + (j % 3) * 1.05, 1.55, null, []);
  // First cable used sits on top. Each new cable slides under earlier ones.
  for (const above of stack) above.position.y += 0.19;
  stack.push(o);
  // Count a click in the middle of the coil, even between the windings.
  o.raycast = (caster, hits) => {
    if (!o.visible) return;
    const point = caster.ray.intersectBox(
      new T.Box3().setFromObject(o),
      new T.Vector3(),
    );
    if (point)
      hits.push({
        object: o,
        point,
        distance: caster.ray.origin.distanceTo(point),
      });
  };
  const radius = [0.63, 0.56, 0.59, 0.5, 0.53, 0.49, 0.47][j] ?? 0.5;
  const path = [];
  for (let i = 0; i <= 48; i++) {
    const a = (i * pi) / 8;
    path.push(
      new T.Vector3(
        radius * Math.cos(a),
        0.06 + i * 0.0045,
        radius * Math.sin(a),
      ),
    );
  }
  box(
    o,
    color,
    0,
    0,
    0,
    1,
    1,
    1,
    new T.TubeGeometry(new T.CatmullRomCurve3(path), 60, 0.052, 6),
  );
  box(o, ink, -radius, 0.17, 0, 0.15, 0.325, 0.16);
  box(o, cream, -radius, 0.17, 0, 0.16, 0.335, 0.065);
  for (const side of [-1, 1]) {
    const y = side > 0 ? 0.27 : 0.07;
    box(o, color, radius, y, side * 0.22, 0.105, 0.1, 0.45);
    box(o, ink, radius, y, side * 0.51, j === 0 ? 0.34 : 0.22, 0.14, 0.21);
    box(o, steel, radius, y, side * 0.64, j === 0 ? 0.29 : 0.18, 0.1, 0.07);
  }
  steps.at(-1).connect = () => paths.forEach((path) => wire(color, path));
}
cable(
  "24-pin ATX",
  "Connect PSU motherboard power to the long header beside the RAM.",
  gold,
  [power, [0.89, 2, -1.28], [0.16, 4, -1.24], [edge, 4, -0.88]],
);
cable(
  "8-pin EPS",
  "Route CPU power to the top edge near the CPU socket. Use the EPS cable.",
  red,
  [power, [0.99, 2, 1.85], [0.8, 5.32, 1.94], [edge, 5.34, 1.02]],
);
cable(
  "PCIe power",
  "Connect the PSU PCIe lead to the graphics card. EPS and PCIe plugs are wired differently.",
  mint,
  [power, [0.92, 1.88, 0.71], [0.72, 2.71, 0.61], [0.01, 3.12, 0.6]],
);
cable(
  "SATA data",
  "Connect the HDD to a SATA port near the lower edge of the motherboard.",
  0xf17aaf,
  [
    [0.52, 0.55, -0.55],
    [0.58, 1.4, -0.7],
    [edge, 1.66, -0.64],
  ],
);
cable(
  "SATA power",
  "Connect the wide PSU SATA plug to the drive beside its data port.",
  cream,
  [power, [0.96, 0.45, -0.2], [0.52, 0.45, -0.93]],
);
cable(
  "Cooling headers",
  "Connect the pump to AIO_PUMP, radiator fans via a splitter to CPU_FAN and case fans to SYS_FAN.",
  0x83afff,
  [
    [-0.33, 4.15, 0.43],
    [0, 4.8, 0.45],
    [edge, 5.2, 0.31],
  ],
  [
    [0, 5.62, -0.72],
    [-0.25, 5.26, -0.48],
    [edge, 5.31, -0.29],
  ],
  [
    [0.19, 2.5, -1.73],
    [0.03, 2.15, -1.23],
    [edge, 2.12, -0.85],
  ],
);
cable(
  "Front panel",
  "Match the power switch and LED leads to the F_PANEL pinout in the motherboard manual. Observe LED polarity.",
  0xd896ff,
  [
    [0.91, 5.82, -2.09],
    [1.11, 1.48, -1.96],
    [edge, 1.56, -0.19],
  ],
);
// The tower joins the peripherals only after internal assembly is complete.
const testX = 1.66,
  testZ = -4.8;
const testStart = steps.length;
const station = group(scene, testX, lift + 2.52, testZ);

const accessories = group(station);
const monitor = group(accessories, 0.68, 0, -0.72);
box(monitor, ink, 0, 0.06, 0, 1.54, 0.12, 0.65);
box(monitor, steel, 0, 0.49, 0, 0.2, 0.9, 0.22);
box(monitor, ink, 0, 1.72, 0, 3.58, 2.14, 0.22);
const display = box(monitor, 0x172039, 0, 1.72, 0.12, 3.31, 1.86, 0.04);
const led = box(monitor, red, 1.5, 0.71, 0.12, 0.1, 0.05, 0.05);
const keyboard = group(accessories, 0.37, 0, 1.03);
box(keyboard, ink, 0, 0.08, 0, 2.59, 0.15, 0.83);
for (let i = 0; i < 12; i++)
  for (let j = 0; j < 4; j++) {
    if (j === 3 && i >= 3 && i <= 8) continue;
    box(
      keyboard,
      !j && !i ? red : i === 11 ? mint : cream,
      (i - 5.5) * 0.207,
      0.18,
      (j - 1.5) * 0.19,
      0.18,
      0.07,
      0.156,
    );
  }
box(keyboard, steel, 0, 0.18, 0.285, 1.21, 0.07, 0.15);
const mouseUnit = group(accessories, 2.32, 0, 1);
box(mouseUnit, ink, 0, 0.095, 0, 0.46, 0.18, 0.7);
for (let i of [-1, 1])
  box(mouseUnit, cream, i * 0.118, 0.21, -0.015, 0.21, 0.12, 0.6);
box(mouseUnit, mint, 0, 0.28, -0.14, 0.06, 0.075, 0.15);
const headset = group(accessories, -1.64, 0, -0.34);
box(headset, ink, 0, 0.05, 0, 0.96, 0.1, 0.68);
box(headset, steel, 0, 0.64, 0, 0.085, 1.24, 0.09);
for (let i of [-1, 1]) {
  box(headset, ink, i * 0.48, 0.85, 0, 0.12, 0.82, 0.18);
  box(headset, mint, i * 0.45, 0.52, 0, 0.24, 0.53, 0.49);
  box(headset, ink, i * 0.3, 0.52, 0, 0.11, 0.46, 0.43);
}
box(headset, ink, 0, 1.28, 0, 1.06, 0.16, 0.22);
box(headset, ink, 0.45, 0.38, 0.41, 0.075, 0.07, 0.54);
box(headset, steel, 0.42, 0.38, 0.69, 0.23, 0.12, 0.13);
const towerOffset = -3.6;
function device(obj, name, info, color, port, route) {
  const path = [port, ...route];
  steps.push({
    obj,
    name,
    info,
    device: true,
    connect() {
      const line = new T.CatmullRomCurve3(path.map((a) => new T.Vector3(...a)));
      box(
        station,
        color,
        0,
        0,
        0,
        1,
        1,
        1,
        new T.TubeGeometry(line, 48, 0.032, 6, false),
      );
      box(station, color, ...port, 0.14, 0.11, 0.19);
    },
  });
}
device(
  monitor,
  "Monitor • HDMI",
  "The monitor displays video. Plug its HDMI cable into the graphics card on this build.",
  gold,
  [towerOffset, 1.75, 1.48],
  [
    [towerOffset + 0.05, 1.7, 1.67],
    [-2.48, 0.15, 1.39],
    [-2.43, 0.09, -1.12],
    [0.68, 0.14, -1.18],
    [0.68, 1.25, -0.83],
  ],
);
device(
  keyboard,
  "Keyboard • USB",
  "The keyboard sends keystrokes to the PC. Connect it to a rear USB port.",
  mint,
  [towerOffset - 0.38, 2.87, 1.48],
  [
    [towerOffset - 0.34, 2.8, 1.72],
    [-2.57, 0.23, 1.6],
    [-1.31, 0.1, 0.42],
    [0.37, 0.1, 0.61],
  ],
);
device(
  mouseUnit,
  "Mouse • USB",
  "The mouse controls the pointer. Connect it to the second rear USB port.",
  0xae9cff,
  [towerOffset - 0.38, 2.63, 1.48],
  [
    [towerOffset - 0.35, 2.55, 1.77],
    [-2.36, 0.14, 1.49],
    [-1.37, 0.08, 0.26],
    [1.92, 0.09, 0.25],
    [2.32, 0.11, 0.65],
  ],
);
device(
  headset,
  "Headset • USB",
  "This USB headset combines headphones and a microphone. Use the remaining USB port for sound and voice.",
  red,
  [towerOffset - 0.38, 2.39, 1.48],
  [
    [towerOffset - 0.28, 2.35, 1.82],
    [-2.49, 0.15, 0.88],
    [-2.09, 0.5, -0.12],
  ],
);
const powerSwitch = group(station, towerOffset, 3.5, -0.94);
powerSwitch.visible = false;
box(powerSwitch, red, 0, 0, 0, 0.3, 0.09, 0.3, disc);
steps.push({
  obj: powerSwitch,
  name: "Power-on test",
  info: "Power on the PC to test the connections and launch PC Builder Training on the monitor.",
  power: true,
});
// Reports stay on the left bench for the current campaign.
const clipboard = group(scene, -7.35, lift + 2.54, 0.44);
clipboard.rotation.y = 1.13;
clipboard.visible = false;
box(clipboard, brown, 0, 0.05, 0, 1.58, 0.1, 2.05);
box(clipboard, cream, 0, 0.114, 0, 1.4, 0.04, 1.86);
box(clipboard, steel, 0, 0.159, -0.87, 0.71, 0.06, 0.31);
box(clipboard, ink, 0, 0.196, -0.9, 0.31, 0.025, 0.08);
for (let i = 0; i < 5; i++) {
  box(clipboard, 0x268472, -0.48, 0.15, -0.5 + i * 0.29, 0.16, 0.025, 0.15);
  box(clipboard, blue, 0.14, 0.15, -0.5 + i * 0.29, 0.79, 0.025, 0.049);
}
const reports = new Map();
// The empty corner of the workbench becomes a trophy stand after assembly.
const rack = group(scene, -7.82, lift + 2.52, -4.9);
rack.rotation.y = pi / 4;
const cups = awards.map((title, i) => {
  const cup = group(rack, (i - 1) * 1.24, 0, 0);
  cup.visible = false;
  cup.userData.level = i + 1;
  const finish = [0xd18456, 0xbad4e3, 0xffc04a][i],
    shine = [0xffc696, 0xf0f7ff, 0xffed99][i];
  box(cup, ink, 0, 0.126, 0, 0.84, 0.252, 0.69);
  box(cup, finish, 0, 0.129, 0.353, 0.61, 0.154, 0.026);
  for (let j = 0; j <= i; j++)
    box(cup, ink, (j - i / 2) * 0.12, 0.133, 0.372, 0.05, 0.1, 0.023);
  box(cup, shine, 0, 0.286, 0, 0.61, 0.09, 0.52, disc);
  box(cup, finish, 0, 0.46, 0, 0.152, 0.345, 0.152);
  box(
    cup,
    finish,
    0,
    0.706,
    0,
    0.687,
    0.388,
    0.687,
    new T.CylinderGeometry(0.51, 0.19, 1, 10),
  );
  box(cup, shine, 0, 0.92, 0, 0.771, 0.102, 0.77, disc);
  box(cup, brown, 0, 0.977, 0, 0.585, 0.016, 0.585, disc);
  for (const side of [-1, 1]) {
    box(cup, finish, side * 0.407, 0.853, 0, 0.238, 0.066, 0.077);
    box(cup, shine, side * 0.51, 0.744, 0, 0.068, 0.248, 0.077);
    box(cup, finish, side * 0.38, 0.622, 0, 0.321, 0.066, 0.077);
  }
  // Identify the trophy components that can change color
  cup.traverse((part) => {
    if (!part.isMesh) return;

    if (part.material === materials.get(finish)) {
        part.userData.trophyColor = "finish";
    } else if (part.material === materials.get(shine)) {
        part.userData.trophyColor = "shine";
    }
});
  cup.scale.setScalar(0.91 + i * 0.085);
  return cup;
});
// Update the physical trophy based on assessment performance
function updateTrophyColor(level, achievement) {

    // Select the appropriate metal color
    const index =
        achievement === "Gold Trophy" ? 2 :
        achievement === "Silver Trophy" ? 1 :
        achievement === "Bronze Trophy" ? 0 :
        level - 1;

    const finish = [0xd18456, 0xbad4e3, 0xffc04a][index];
    const shine = [0xffc696, 0xf0f7ff, 0xffed99][index];

    // Locate the trophy for the completed level
    const cup = cups[level - 1];

    // Update only the identified trophy components
    cup.traverse((part) => {
        if (part.userData.trophyColor === "finish") {
            part.material = materials.get(finish);
        } else if (part.userData.trophyColor === "shine") {
            part.material = materials.get(shine);
        }
    });
}
let completedOn = "",
  trainee = "";
const certificate = document.createElement("dialog");
certificate.id = "certificate";
certificate.setAttribute("aria-label", "Byte Bench certificate of completion");
certificate.innerHTML =
  '<header><strong>Byte Bench complete!</strong><button type="button">Close ×</button></header><label>Name on certificate (optional)<input maxlength="50" autocomplete="off" placeholder="Name or nickname"></label><div></div><a download="Byte-Bench-Certificate.png">Download certificate (PNG)</a>';
document.body.append(certificate);
const nameField = certificate.querySelector("input");
const download = certificate.querySelector("a");
certificate.querySelector("button").onclick = () => certificate.close();
let previewTimer;
function updateCertificate() {
  clearTimeout(previewTimer);
  trainee = nameField.value.trim();
  // Retrieve the actual trophies earned in all three levels
const earnedTrophies = [1, 2, 3].map(
    level => reports.get(level)?.award
);

// Generate the certificate using the earned trophies
const image = makeCertificate(
    trainee,
    completedOn,
    pet,
    pets[pet].species,
    earnedTrophies
);
  certificate.querySelector("div").replaceChildren(image);
  download.href = image.toDataURL("image/png");
}
nameField.oninput = () => {
  clearTimeout(previewTimer);
  previewTimer = setTimeout(updateCertificate, 180);
};
download.onclick = () => {
  if (trainee !== nameField.value.trim()) updateCertificate();
};
function viewCertificate() {
  if (!completedOn) return;
  keys.clear();
  updateCertificate();
  certificate.showModal();
}
const monitorAward = document.createElement("button");
monitorAward.textContent = "Certificate";
monitorAward.onclick = viewCertificate;
monitorAward.hidden = true;
// Display the achievement earned by the player
function showPrize(level) {

    // Retrieve the player's assessment results
    const report = reports.get(level);
    const passed = report?.passed !== false;
    const achievement = report?.award || "Trophy";

    const prize = document.createElement("div");
    prize.className = "prize";

    // Select the trophy color based on assessment performance
    const trophyIndex =
    achievement === "Gold Trophy" ? 2 :
    achievement === "Silver Trophy" ? 1 :
    achievement === "Bronze Trophy" ? 0 :
    level - 1;

    // Display a trophy or participation ribbon
    const cup = passed
    ? cupImage(trophyIndex)
    : document.createElement("span");

    if (!passed) {
        cup.textContent = "🎗️";
        cup.style.fontSize = "36px";
    }

    cup.setAttribute("aria-label", achievement);

    // Display the achievement title
    const label = document.createElement("strong");
    label.textContent = passed
        ? awards[level - 1]
        : "Keep Building Your Skills";

    // Display assessment results
    const desc = document.createElement("div");

    desc.append(
        label,
        document.createElement("br"),
        achievement + " earned"
    );

    // Display the assessment percentage when available
    if (typeof report?.percentage === "number") {
        desc.append(
            document.createElement("br"),
            "Assessment: " +
            report.percentage.toFixed(1) + "% — " +
            (passed ? "PASSED" : "REVIEW & RETRY")
        );
    }

    prize.append(cup, desc);

    // Preserve the existing certificate functionality
    if (level === 3 && completedOn)
        button(prize, "Get certificate", viewCertificate, true);

    sheet.querySelector("header").after(prize);
}

const sheet = document.createElement("dialog");
sheet.id = "bench-report";
sheet.setAttribute("aria-label", "Level reports");
document.body.append(sheet);
const sections = [
  "Parts tray 1",
  "Mini-quiz",
  "Parts tray 2",
  "Connect external peripherals",
  "Verify wireless connectivity",
  "Final exam",
];
const bookmarks = new Map();
function review(
  level = Array.from(reports.keys()).at(-1),
  missed = false,
  section = bookmarks.get(level) || "",
) {
  const data = reports.get(level);
  if (!data) return;
  bookmarks.set(level, section);
  const pages = [...reports.keys()].sort((a, b) => a - b);
  const page = pages.indexOf(level);
  sheet.innerHTML =
    '<header><strong>BENCH REPORTS</strong><button aria-label="Close report">Close ×</button></header><div class="pager"></div><div class="tabs" role="group" aria-label="Report section"></div><p aria-live="polite"></p><ol></ol><footer></footer>';
  sheet.querySelector("header button").onclick = () => sheet.close();
  showPrize(level);
  const pager = sheet.querySelector(".pager");
  function turn(direction) {
    review(pages[page + direction]);
    if (
      sheet.animate &&
      !window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches
    )
      sheet.animate(
        [
          {
            transform: "perspective(900px) rotateY(" + direction * 13 + "deg)",
            opacity: 0.72,
          },
          { transform: "none", opacity: 1 },
        ],
        { duration: 240, easing: "ease-out" },
      );
    sheet.querySelector(".pager strong").focus();
  }
  button(pager, "‹ Prev", () => turn(-1)).disabled = page === 0;
  const heading = document.createElement("strong");
  heading.textContent =
    "Level " + level + " · " + (page + 1) + " / " + pages.length;
  heading.tabIndex = -1;
  pager.append(heading);
  button(pager, "Next ›", () => turn(1)).disabled = page === pages.length - 1;
  const tabs = sheet.querySelector(".tabs");
  const names = [...new Set(data.rows.map((row) => row.section))];
  const order =
    level === 1
      ? [
          ...sections.filter((x) => names.includes(x)),
          ...names.filter((x) => !sections.includes(x)),
        ]
      : names;
  for (const name of ["", ...order]) {
    const tab = button(
      tabs,
      name || "All",
      () => {
        review(level, missed, name);
        sheet.querySelector(".tabs .primary").focus();
      },
      name === section,
    );
    tab.setAttribute("aria-pressed", String(name === section));
  }
  const rows = section
    ? data.rows.filter((row) => row.section === section)
    : order.flatMap((name) => data.rows.filter((row) => row.section === name));
  // Count all recorded attempts in the selected category
const count = rows.filter((row) => row.correct).length;

// Locate the report summary
const summary = sheet.querySelector("p");

// Display the graded assessment results
const assessment = document.createElement("span");
assessment.style.display = "block";
assessment.style.fontWeight = "bold";

assessment.textContent = data.total != null
    ? `Assessment: ${data.correct}/${data.total} correct · ${data.incorrect} incorrect`
    : "Assessment results unavailable";

// Display the learning activity, including retries
const activity = document.createElement("span");
activity.style.display = "block";
activity.style.marginTop = "5px";

activity.textContent =
    `All attempts: ${count} correct · ${rows.length - count} incorrect`;

// Display the cumulative game score
const points = document.createElement("span");
points.style.display = "block";
points.style.marginTop = "5px";
points.textContent = `${data.score} total points`;

// Combine the three summaries
summary.replaceChildren(assessment, activity, points);
  const list = sheet.querySelector("ol");
  rows.forEach((row, i) => {
    if (missed && row.correct) return;
    const item = document.createElement("li");
    item.className = row.correct ? "right" : "miss";
    const line = (tag, value) => {
      const el = document.createElement(tag);
      el.textContent = value;
      item.append(el);
    };
    line(
      "small",
      i +
        1 +
        " · " +
        (row.correct ? "✓ Correct" : "✕ Incorrect") +
        " · " +
        (row.topic || row.section),
    );
    line("strong", row.question);
    line("div", "You chose “" + row.choice + "”");
    if (!row.correct) line("div", "Correct answer “" + row.expected + "”");
    list.append(item);
  });
  if (!list.children.length)
    list.textContent = missed
      ? "No incorrect answers."
      : "No answers recorded.";
  const footer = sheet.querySelector("footer");
  button(footer, missed ? "All attempts" : "Incorrect only", () =>
    review(level, !missed),
  );
  button(
    footer,
    "Back to monitor",
    () => {
      sheet.close();
      openMonitor();
    },
    true,
  );
  if (!sheet.open) sheet.showModal();
  if (level === 3 && completedOn)
    introduce("certificate", sheet.querySelector(".prize button"));
  else if (pages.length > 1)
    introduce("pages", sheet.querySelector(".pager button:not(:disabled)"));
  list.scrollTop = 0;
}
sheet.addEventListener("close", () => {
  if (inTraining) return;
  angle = pi / 4;
  overview();
  introduce("reports", panel.querySelector(".clipboard"));
});

const checks = group(monitor);
const warning = group(monitor, 0, 1.72, 0.175);
warning.visible = false;
const alarm = new T.MeshBasicMaterial({ color: 0xffbd52 });
for (let row = 0; row < 10; row++) {
  for (const sign of [-1, 1]) {
    box(
      warning,
      gold,
      sign * row * 0.092,
      0.69 - row * 0.142,
      0,
      0.155,
      0.155,
      0.025,
    ).material = alarm;
  }
}
box(warning, gold, 0, -0.6, 0, 1.8, 0.13, 0.025).material = alarm;
box(warning, gold, 0, 0.04, 0, 0.14, 0.58, 0.025).material = alarm;
box(warning, gold, 0, -0.4, 0, 0.14, 0.14, 0.025).material = alarm;
// Render the vent plume with the same geometry in WebGL and Canvas mode.
const plume = group(scene);
plume.visible = false;
let plumeTime = 0;
const pixels = Array.from({ length: 46 }, (_, i) => {
  const hot = i % 4 === 0;
  const color = hot
    ? [0xff8954, 0xffcf72][(i / 4) % 2]
    : [0x90889e, 0xb8b3c4, 0xded5d2, 0x68677e, 0xaca4b4][i % 5];
  const m = box(plume, color, 0, 0, 0, 1, 1, 1);
  m.material = new T.MeshBasicMaterial({ color });
  m.castShadow = m.receiveShadow = false;
  m.raycast = () => {};
  return m;
});
function drift(dt) {
  plumeTime += dt;
  plume.rotation.y = tower.rotation.y;
  plume.position.copy(tower.position);
  plume.position.y += 6.22 * hardwareScale;
  pixels.forEach((m, i) => {
    const hot = i % 4 === 0;
    const phase = (plumeTime / (hot ? 1.18 : 2.6) + i * 0.618034) % 1;
    const a = i * 2.4 + phase * 2.1;
    m.position.set(
      Math.sin(a) * (0.21 + 0.32 * phase) + 0.52 * phase * phase,
      phase * (hot ? 1.55 : 2.82),
      Math.cos(i * 3.7) * (0.93 - 0.48 * phase) + 0.13 * Math.sin(a),
    );
    const size =
      (hot ? 0.075 : 0.15 + 0.16 * phase) *
      Math.min(1, phase * 12, (1 - phase) * 3);
    m.scale.set(size, size * (hot ? 1.48 : 1), size);
  });
}
function heatAlert(active) {
  plume.visible = warning.visible = active;
  checks.visible = !active;
  display.material.color.setHex(active ? 0x582631 : 0x134844);
  led.material.color.setHex(active ? red : mint);
}
function boot() {
  display.material = new T.MeshBasicMaterial({ color: 0x134844 });
  led.material = new T.MeshBasicMaterial({ color: mint });
  for (let i = 0; i < 4; i++) {
    box(checks, mint, -1.21, 2.29 - i * 0.39, 0.16, 0.17, 0.17, 0.03);
    box(checks, cream, -0.27, 2.29 - i * 0.39, 0.16, 1.38, 0.065, 0.03);
  }
  for (let [x, y] of [
    [0.71, 1.72],
    [0.83, 1.6],
    [0.95, 1.48],
    [1.07, 1.6],
    [1.19, 1.72],
    [1.31, 1.84],
    [1.43, 1.96],
  ])
    box(checks, mint, x, y, 0.16, 0.14, 0.14, 0.03);
}
steps.push({
  name: "PC Builder Training",
  info: "Power-on test passed. Click the monitor to resume your training.",
  obj: monitor,
});
// Fit the block on the bench before transferring the connected assembly.
const coolingSteps = steps.splice(7, 2);
steps.splice(3, 0, ...coolingSteps);
const last = steps.length - 1;
let n = 0,
  selected = null,
  focus = null,
  angle = pi / 4,
  zoom = 1,
  base = 0,
  inTraining = false;
const ray = new T.Raycaster(),
  keys = new Set(),
  mouse = new T.Vector2();
const halo = document.createElement("canvas"),
  paint = halo.getContext("2d"),
  tag = document.createElement("div");
halo.style.cssText = "pointer-events:none;z-index:-1";
tag.style.cssText =
  "pointer-events:none;position:absolute;transform:translate(-50%,-100%);padding:4px 9px;color:white;background:#211c33;border:2px solid white;white-space:nowrap;z-index:-1";
tag.hidden = true;
field.append(halo, tag);
function highlight(obj) {
  paint.clearRect(0, 0, halo.width, halo.height);
  const shape = new Path2D(),
    v = new T.Vector3(),
    matrix = new T.Matrix4(),
    pv = new T.Matrix4().multiplyMatrices(
      cam.projectionMatrix,
      cam.matrixWorldInverse,
    );
  let left = Infinity,
    right = -Infinity,
    top = Infinity;
  obj.traverseVisible((m) => {
    if (!m.isMesh) return;
    matrix.multiplyMatrices(pv, m.matrixWorld);
    const geo = m.geometry,
      attr = geo.attributes.position,
      idx = geo.index;
    const pts = Array.from({ length: attr.count }, (_, i) => {
      v.fromBufferAttribute(attr, i).applyMatrix4(matrix);
      const x = ((v.x + 1) * viewW) / 2,
        y = ((1 - v.y) * viewH) / 2;
      left = Math.min(left, x);
      right = Math.max(right, x);
      top = Math.min(top, y);
      return [x, y];
    });
    for (let i = 0; i < idx.count; i += 3) {
      const a = pts[idx.getX(i)],
        b = pts[idx.getX(i + 1)],
        c = pts[idx.getX(i + 2)];
      if ((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]) >= 0)
        continue;
      shape.moveTo(...a);
      shape.lineTo(...b);
      shape.lineTo(...c);
      shape.closePath();
    }
  });
  paint.strokeStyle = "white";
  paint.lineWidth = 5;
  paint.lineJoin = "round";
  paint.stroke(shape);
  paint.globalCompositeOperation = "destination-out";
  paint.fill(shape);
  paint.globalCompositeOperation = "source-over";
  tag.hidden = false;
  tag.textContent = selected.name;
  tag.style.left = (left + right) / 2 + "px";
  tag.style.top = Math.max(42, top - 10) + "px";
}
function button(where, label, fn, primary = false) {
  const el = document.createElement("button");
  el.textContent = label;
  el.onclick = () => {
    el.blur();
    fn();
  };
  if (primary) el.className = "primary";
  where.append(el);
  return el;
}
function clear() {
  if (selected && !selected.easterEgg) selected.obj.position.y = base;
  tag.hidden = true;
  paint.clearRect(0, 0, halo.width, halo.height);
  selected = null;
}
// Pixel portraits are shared between the menu and both coaching views.
const pets = [
  {
    name: coachNames[0],
    species: "Tabby",
    bio: "I’ll supervise. You do the clicking.",
    bg: "#ffba83",
    welcome:
      "Rufus here. I’ve cleared the mat for you. Click the CPU or use Find CPU below.",
  },
  {
    name: coachNames[1],
    species: "Frenchie",
    bio: "We get to build a PC?! Let’s go!",
    bg: "#ffdf88",
    welcome: "Enzo here! Let’s find the CPU. Click it or use Find CPU below.",
  },
  {
    name: coachNames[2],
    species: "Chameleon",
    bio: "Um… I’m great at blending in.",
    bg: "#87e4c3",
    welcome:
      "I’m Pascal. The CPU blends in a bit. Click it or use Find CPU below.",
  },
];
function portrait(id) {
  const parts = [];
  function px(c, x, y, w, h) {
    parts.push(
      '<rect fill="' +
        c +
        '" x="' +
        x +
        '" y="' +
        y +
        '" width="' +
        w +
        '" height="' +
        h +
        '"/>',
    );
  }
  drawPet(id, px);
  return (
    '<svg aria-hidden="true" viewBox="0 0 32 32" shape-rendering="crispEdges" style="background:' +
    pets[id].bg +
    '">' +
    parts.join("") +
    "</svg>"
  );
}
let pet = 0,
  started = false;
const start = document.createElement("div");
start.id = "intro";
document.body.append(start);
root.inert = true;
root.classList.add("opening");
function wordmark() {
  const letters = {
    B: "e99e99e",
    Y: "9996222",
    T: "f222222",
    E: "f88e88f",
    N: "9ddbb99",
    C: "7888887",
    H: "999f999",
  };
  return ["BYTE", "BENCH"]
    .map((word, k) => {
      let path = "";
      [...word].forEach((c, x) =>
        [...letters[c]].forEach((row, y) => {
          for (let i = 0; i < 4; i++)
            if (parseInt(row, 16) & (8 >> i))
              path += "M" + (x * 5 + i) + " " + y + "h1v1h-1z";
        }),
      );
      return (
        '<svg aria-hidden="true" viewBox="0 0 24 7"><path fill="' +
        (k ? "#ffbc61" : "#fff1ce") +
        '" d="' +
        path +
        '"/></svg>'
      );
    })
    .join("");
}
function titleScreen() {
  start.className = "title";
  start.innerHTML =
    '<div class="splash"><div class="eyebrow">✦ &nbsp; PC BUILDING SIMULATOR</div><h1 aria-label="Byte Bench">' +
    wordmark() +
    '</h1><p>Build a PC. Solve the fault.<br>Secure your system.</p><button id="play">▶ &nbsp; PLAY</button>' +
    '<div class="creator-credit">' +
    '<div class="lod-text">' +
        '<span class="lod-label">DEVELOPED BY</span>' +
        '<span class="lod-name">LEGION OF DEFENSE</span>' +
        '<span class="lod-motto">BUILD. LEARN. DEFEND.</span>' +
    '</div>' +
'</div></div>';
  start.querySelector("#play").onclick = () => {
    start.className = "choosing";
    start.innerHTML =
      '<div class="choices"><div class="eyebrow">BYTE BENCH &nbsp; / &nbsp; WORKSHOP</div><h1>Choose your coach</h1><div class="cards"></div><button class="back">← Back</button></div>';
    pets.forEach((p, id) => {
      const card = button(start.querySelector(".cards"), p.name, () =>
        begin(id),
      );
      card.innerHTML =
        portrait(id) +
        "<div><strong>" +
        p.name +
        "</strong><small>" +
        p.species +
        "</small><p>“" +
        p.bio +
        "”</p></div>";
    });
    start.querySelector(".back").onclick = titleScreen;
    start.querySelector(".cards button").focus();
  };
}
const coach = document.createElement("div");
coach.id = "coach";
coach.innerHTML =
  '<button aria-label="Toggle coaching tip" aria-expanded="true"></button><div class="speech" role="status"></div>';
const avatar = coach.firstChild,
  speech = coach.lastChild;
// A tip is spoken once per playthrough. The portrait always recalls the current
// objective, even after its bubble has been dismissed or a task is revisited.
const heard = new Set();
const introductions = new Set();
let objective = "";
let noteOpen = false;
function showBubble(text, visible) {
  if (speech.textContent !== text) {
    speech.textContent = text;
    speech.scrollTop = 0;
  }
  speech.hidden = !visible;
  avatar.setAttribute("aria-expanded", String(visible));
}
function say(text, requested = false) {
  if (!text) return;
  if (requested) {
    noteOpen = true;
    showBubble(text, true);
    return;
  }
  if (text === objective && !noteOpen) return;
  noteOpen = false;
  objective = text;
  showBubble(text, !heard.has(text));
  heard.add(text);
}
function introduce(feature, target) {
  if (!target || introductions.has(feature)) return;
  introductions.add(feature);
  target.classList.add("coach-arrow");
  const done = () => target.classList.remove("coach-arrow");
  target.addEventListener("click", done, { once: true });
  target.addEventListener("animationend", done, { once: true });
}
avatar.onclick = () => {
  const showTip = noteOpen || speech.hidden;
  noteOpen = false;
  showBubble(objective, showTip);
};
function begin(id) {
  pet = id;
  changePortrait(makePrint("portrait", id));
  bed.visible = id === 0;
  slippers.visible = id !== 1;
  ship.visible = pupBed.visible = id === 1;
  terrarium.visible = id === 2;
  avatar.innerHTML = portrait(id);
  avatar.title = pets[id].name + " • Show or hide tip";
  avatar.setAttribute("aria-label", avatar.title);
  bar.prepend(coach);
  started = true;
  root.inert = false;
  root.classList.remove("opening");
  start.remove();
  overview();
  resize();
  if (!audio) toggleMusic();
}
ship.visible = pupBed.visible = terrarium.visible = false;
titleScreen();
const references = new Map(
  [
    ...trainingHTML.matchAll(
      /\{ id: '([a-z]+)', name: '[^']*', category: '[^']*', desc: '([^']*)'/g,
    ),
  ].map(([, key, value]) => [key, value.replace(/\\u2014/g, "—")]),
);
const refIds = new Map([
  [board, "board"],
  [cpu, "cpu"],
  [ram, "ram"],
  [ssd, "ssd"],
  [hdd, "hdd"],
  [gpu, "gpu"],
  [fans, "fan"],
  [cooler, "cooler"],
  [paste, "paste"],
  [psu, "psu"],
]);
// Each pair covers finding a component and then working with that component.
// Keys use the object for parts and the printed label for cables.
const partTips = new Map([
  [
    cpu,
    [
      null,
      "Line up the gold triangle with the socket marker. Choose Install to seat the chip.",
    ],
  ],
  [
    ram,
    [
      "Find the pair of RAM sticks. The ⓘ beside a part’s name opens my notes.",
      "Match the notches, then install the sticks in A2 and B2.",
    ],
  ],
  [
    ssd,
    [
      "Look for the thin M.2 SSD on the mat.",
      "Slide the SSD in at an angle, then lower it and secure the free end.",
    ],
  ],
  [
    paste,
    [
      "Find the thermal paste before we mount the pump.",
      "Apply a small dot to the top of the CPU. Keep the socket clean.",
    ],
  ],
  [
    cooler,
    [
      "Pick up the liquid cooler with three fans.",
      "Peel off the protective film. Mount the pump while the board is still on the bench.",
    ],
  ],
  [
    board,
    [
      "Select the motherboard to move the assembly into the case.",
      "Support the radiator as you line up the standoffs. The radiator goes under the roof.",
    ],
  ],
  [
    psu,
    [
      "The power supply goes in the lower bay. Find the PSU.",
      "Face the fan toward the vent. Leave the wall cord unplugged.",
    ],
  ],
  [
    hdd,
    [
      "Let’s add the second drive. Find the 3.5-inch HDD.",
      "Secure the drive in its cage. We’ll connect its data and power cables later.",
    ],
  ],
  [
    fans,
    [
      "Find the intake fans for the front of the case.",
      "Check the arrows on the frames. Air should move into the case.",
    ],
  ],
  [
    gpu,
    [
      "Look for the graphics card with three fans.",
      "Line up the GPU with the long PCIe slot and secure its bracket.",
    ],
  ],
  [
    "24-pin ATX",
    [
      "Time for cables. Pick the gold 24-pin ATX bundle.",
      "Use Connect to run motherboard power to the long socket beside the RAM.",
    ],
  ],
  [
    "8-pin EPS",
    [
      "Find the red EPS lead for CPU power.",
      "Check the EPS label before connecting it near the CPU socket.",
    ],
  ],
  [
    "PCIe power",
    [
      "Find the mint PCIe cable to power the GPU.",
      "This lead goes to the graphics card. The CPU cable stays where it is.",
    ],
  ],
  [
    "SATA data",
    [
      "The HDD needs a data path. Pick the pink SATA cable.",
      "Link the small port on the HDD to a motherboard SATA port.",
    ],
  ],
  [
    "SATA power",
    [
      "Find the wider SATA plug from the power supply.",
      "Power goes to the wide port next to the HDD data cable.",
    ],
  ],
  [
    "Cooling headers",
    [
      "Pick the blue leads for the pump and fans.",
      "Check AIO_PUMP, CPU_FAN and SYS_FAN before connecting the cooling leads.",
    ],
  ],
  [
    "Front panel",
    [
      "One bundle left. Select the front panel leads.",
      "Use the F_PANEL diagram to match the switch pins and LED polarity.",
    ],
  ],
  [
    monitor,
    [
      null,
      "Route HDMI to the graphics card so the monitor gets a video signal.",
    ],
  ],
  [
    keyboard,
    [
      "Find the keyboard so we can type during setup.",
      "Use a rear USB port for the keyboard.",
    ],
  ],
  [
    mouseUnit,
    [
      "Select the mouse next.",
      "Give the mouse its own USB port beside the keyboard connection.",
    ],
  ],
  [
    headset,
    [
      "Pick the headset for sound and voice.",
      "Connect the headset to the remaining USB port.",
    ],
  ],
  [
    powerSwitch,
    [
      "Find the red power button on top of the tower.",
      "Choose Power on to start training on the monitor.",
    ],
  ],
]);
function workshopTip(s) {
  if (s.easterEgg) return say(s.info);
  const primary = panel.querySelector("button.primary");
  if (focus === tv && !selected && !plume.visible)
    return say(
      "Click the TV to change channels. Use Room to return to the bench.",
    );
  if (plume.visible) {
    introduce("overheat", primary);
    return say(
      ["That’s too hot for a nap!", "Whoa, smoke!", "Uh… that’s not fog."][
        pet
      ] + " Open the monitor to check the cooling system.",
    );
  }
  if (completedOn)
    return say(
      "You completed Byte Bench! Click a trophy for a report or Certificate to save a copy.",
    );
  if (n === last) {
    return say(
      reports.size
        ? "Your Level " +
            reports.size +
            " report is on the clipboard. Resume training on the monitor."
        : hasSession
          ? "Click the monitor to pick up where you left off."
          : "Open the monitor to start your first mission.",
    );
  }
  if (selected && s !== steps[n])
    return say(
      "You found " + s.name + ". Use Next to locate " + steps[n].name + ".",
    );
  if (!n && !selected) {
    introduce("find", primary);
    return say(pets[pet].welcome);
  }
  if (selected && !s.connect && !s.power) introduce("install", primary);
  if (!selected && s.obj === ram)
    introduce("info", panel.querySelector(".learn"));
  if (selected && s.connect) introduce("connect", primary);
  if (!selected && s.power) introduce("boot", primary);
  const tips = partTips.get(s.obj) || partTips.get(s.name);
  if (!selected && s.obj === monitor)
    return say(
      [
        "I saved you a seat. Select the monitor at the test desk.",
        "We built it! Let’s fetch a picture. Pick the monitor.",
        "The tower moved. I swear it wasn’t camouflage. Select the monitor.",
      ][pet],
    );
  say(
    tips?.[selected ? 1 : 0] ||
      (selected ? s.info : "Find " + s.name + " on the bench."),
  );
}
const pad = document.createElement("div");
pad.id = "dpad";
pad.hidden = true;
field.append(pad);
const padToggle = button(ui("aside"), "✜ Pad", () => {
  pad.hidden = !pad.hidden;
  keys.clear();
  padToggle.setAttribute("aria-pressed", String(!pad.hidden));
});
padToggle.id = "padSwitch";
padToggle.setAttribute("aria-pressed", "false");
padToggle.setAttribute("aria-label", "Toggle directional pad");
for (const [key, caption, arrow] of [
  ["w", "Up", "▲"],
  ["a", "Left", "◀"],
  ["s", "Down", "▼"],
  ["d", "Right", "▶"],
]) {
  const el = button(pad, arrow, () => {});
  el.setAttribute("aria-label", "Pan " + caption);
  el.className = key;
  el.onpointerdown = (e) => {
    e.preventDefault();
    el.setPointerCapture(e.pointerId);
    keys.add(key);
    movePan(
      +(key === "d") - +(key === "a"),
      +(key === "s") - +(key === "w"),
      span * 0.027,
    );
  };
  el.onpointerup =
    el.onpointercancel =
    el.onlostpointercapture =
      () => keys.delete(key);
  el.onclick = (e) => {
    if (!e.detail)
      movePan(
        +(key === "d") - +(key === "a"),
        +(key === "s") - +(key === "w"),
        span * 0.06,
      );
  };
}

const pan = new T.Vector3();
function overview() {
  angle = viewAngle = pi / 4;
  keys.clear();
  drag = null;
  pan.set(0, 0, 0);
  clear();
  focus = null;
  zoom = 1;

  show();
}
function pick(s, locate = true) {
  clear();
  selected = s;
  base = s.obj.position.y;
  if (locate) {
    angle = s.device || s.power ? 0 : pi / 4;
    focus = s.obj;
    zoom = 1;
    pan.set(0, 0, 0);
  }
  show();
}
function show() {
  const s =
    plume.visible && !selected?.easterEgg
      ? {
          name: "Level 2 • Overheating",
          info: "Smoke is coming from the PC vents. Click the monitor to investigate the cooling failure.",
        }
      : selected || steps[n];
  ui("span").textContent = " / " + n + " of " + last;
  ui("b").style.width = (100 * n) / last + "%";
  panel.innerHTML =
    "<h2>" +
    s.name +
    "</h2><p>" +
    s.info +
    (s.device && n < testStart ? " Finish the build to connect it." : "") +
    "</p>";
  if (n === last && (!selected || plume.visible))
    button(
      panel,
      plume.visible
        ? "Resume Level 2"
        : hasSession
          ? "Resume training"
          : "Play on monitor",
      openMonitor,
      true,
    );
  else if (selected && selected !== steps[n])
    button(panel, "Next • " + steps[n].name, () => pick(steps[n]), true);
  else if (!selected) button(panel, "Find " + s.name, () => pick(s), true);
  else
    button(
      panel,
      s.power
        ? "Power on"
        : n === last
          ? "Open training"
          : s.obj === cooler
            ? "Mount pump"
            : s.obj === board
              ? "Fit board + radiator"
              : s.obj === paste
                ? "Apply paste"
                : s.connect
                  ? "Connect"
                  : "Install",
      install,
      true,
    );

  if (!s.easterEgg && !plume.visible && n !== last) {
    const help = button(panel.querySelector("h2"), "ⓘ", () =>
      say(references.get(refIds.get(s.obj)) || s.info, true),
    );
    help.className = "learn";
    help.setAttribute("aria-label", "About " + s.name);
  }
  if (selected)
    button(panel, "Close", () => {
      clear();
      show();
    });
  if (reports.size)
    button(panel, "Clipboard", () => review()).className = "clipboard";
  if (completedOn) button(panel, "Certificate", viewCertificate);
  if (focus !== station)
    button(panel, "Test area", () => {
      clear();
      focus = station;
      pan.set(0, 0, 0);
      angle = 0.12;
      zoom = 1;
      show();
    });
  if (focus) button(panel, "Room", overview);
  else
    button(panel, "View PC", () => {
      pan.set(0, 0, 0);
      focus = tower;
      angle = caseViewAngle();
      zoom = 1;
      show();
    });
  if (started && !inTraining) workshopTip(s);
}
function install() {
  const s = steps[n];
  clear();
  if (n === last) return openMonitor();
  const o = s.obj;
  if (o === paste) {
    box(cpu, 0xdde3e9, 0, 0.197, 0, 0.16, 0.034, 0.16, disc);
    o.visible = false;
  }
  if (o === cooler) {
    board.add(pump, radiator, hoses);
    pump.position.set(-0.7, 0.37, 0);
    radiator.position.set(-3.13, -0.07, 0);
    hoses.clear();
    for (const j of [-1, 1])
      tube(hoses, [
        [-3.13 + j * 0.18, 0.13, 2.33],
        [-2.31 + j * 0.18, 0.94, 1.51],
        [-1.6, 1.07, 0.34 + j * 0.18],
        [-1.09, 0.64, j * 0.17],
      ]);
    scene.remove(cooler);
  }
  if (s.parent) {
    s.parent.add(o);
    o.scale.setScalar(1);
    o.position.set(...s.pos);
    o.rotation.set(0, s.rot || 0, s.vertical ? -pi / 2 : 0);
    if (o === fans) o.rotation.set(pi / 2, 0, pi / 2, "ZXY");
    if (o === gpu) {
      o.rotation.z = -pi / 2;
      o.position.y = 0.68;
    }
    if (o === board) {
      hoses.clear();
      tower.add(radiator);
      radiator.position.set(0, 6.01, 0);
      radiator.rotation.set(0, 0, pi);
      for (let i of [-1, 1])
        wire(
          ink,
          [
            [-0.2, 4.15, 0.44 + i * 0.21],
            [0.73, 4.44, 0.21 + i * 0.25],
            [0.81, 5.25, -1 + i * 0.2],
            [0.18 * i, 5.84, -2.3],
          ],
          0.077,
        );
    }
  } else if (s.connect) {
    s.connect();
    if (!s.device) o.visible = false;
  }
  if (s.power) boot();
  n++;
  if (n === testStart) {
    tower.rotation.y = 0;
    tower.position.set(testX + towerOffset, station.position.y, testZ);
    powerSwitch.visible = true;
  }

  pan.set(0, 0, 0);
  focus = o === paste ? cpu : board.parent === scene ? board : tower;
  angle = focus === tower ? caseViewAngle() : pi / 4;
  zoom = o === paste ? 2.2 : 1;
  if (n >= testStart) {
    focus = station;
    angle = 0.12;
  }
  show();
  if (s.power) openMonitor();
}
// Load the self-contained training game only when the completed PC is used.
let hasSession = false;
const consoleView = document.createElement("div");
consoleView.id = "pc-training";
consoleView.hidden = true;
consoleView.innerHTML = `<header><button type="button">← Back to workshop</button><strong>PC BUILDER</strong></header><iframe title="PC Builder Training" sandbox="allow-scripts"></iframe>`;
document.body.append(consoleView);
const trainingFrame = consoleView.querySelector("iframe");
function syncTraining() {
  trainingFrame.contentWindow?.postMessage(
    { type: "bench-visibility", active: inTraining && !document.hidden },
    "*",
  );
}
trainingFrame.addEventListener("load", syncTraining);
// Side inspection uses the assembled tower itself, with obstructing layers hidden.
let inspecting = false;
const examined = new Set();
const cutawayLayers = [];
const devices = [
  ["cpu", "CPU", cpu, "The processor sits beneath the cooler block."],
  ["ram", "RAM", ram, "Both RAM sticks are seated in the DIMM slots."],
  ["ssd", "SSD", ssd, "The NVMe drive sits directly in the M.2 slot."],
  ["hdd", "HDD", hdd, "The SATA drive sits in the lower drive bay."],
].map(([id, name, part, detail], i) => {
  const pin = document.createElement("button");
  pin.className = "part-pin";
  pin.hidden = true;
  pin.textContent = String(i + 1);
  pin.setAttribute("aria-label", "Inspect " + name);
  pin.onclick = () => inspectPart(i);
  field.append(pin);
  return { id, name, part, detail, pin };
});
function startInspection() {
  if (inspecting || !inTraining) return;
  leaveMonitor();
  inspecting = true;
  clear();
  keys.clear();
  pan.set(0, 0, 0);
  zoom = 1;
  focus = tower;
  angle = pi / 2;
  root.classList.add("inspect-pc");
  // Isolate the case so the bookshelf cannot obscure the drives.
  for (const item of [
    ...scene.children.filter((o) => o !== tower && !o.isLight),
    glass,
    pump,
    gpu,
    ...tower.children.filter((o) => o.userData.route),
  ]) {
    if (item.visible) {
      cutawayLayers.push(item);
      item.visible = false;
    }
  }
  drawChecklist();
}
function drawChecklist(active) {
  const complete = examined.size === devices.length;
  panel.innerHTML =
    "<h2>PC inspection · " +
    examined.size +
    "/4</h2><p>Select each part or its numbered marker. This cutaway hides the cooler block, GPU and cables.</p>";
  devices.forEach(({ id, name, pin }, i) => {
    const done = examined.has(id);
    const row = document.createElement("div");
    row.className = "inspection-row";
    row.textContent = (done ? "✓ " : "□ ") + (i + 1) + "  " + name;
    if (done) row.classList.add("checked");
    panel.append(row);
    pin.textContent = done ? "✓" : String(i + 1);
    pin.classList.toggle("checked", done);
    pin.setAttribute("aria-pressed", String(done));
  });
  const message = document.createElement("p");
  message.setAttribute("role", "status");
  message.textContent = active
    ? active.name + " • " + active.detail
    : "Find the four components inside the PC.";
  panel.append(message);
  const remaining = devices
    .filter((d) => !examined.has(d.id))
    .map((d) => d.name);
  say(
    complete
      ? "All four found! Return to UEFI."
      : examined.size
        ? "Still to check in the case: " + remaining.join(", ") + "."
        : "Click a numbered marker or its part to check what the firmware should detect.",
  );
  if (complete)
    introduce(
      "return-uefi",
      button(panel, "Return to UEFI", endInspection, true),
    );
  else button(panel, "Back to monitor", endInspection);
}
function inspectPart(i) {
  if (!inspecting) return;
  const part = devices[i];
  examined.add(part.id);
  drawChecklist(part);
}
function endInspection() {
  if (!inspecting) return;
  inspecting = false;
  for (const { pin } of devices) pin.hidden = true;
  for (const obj of cutawayLayers.splice(0)) obj.visible = true;
  root.classList.remove("inspect-pc");
  trainingFrame.contentWindow.postMessage(
    { type: "bench-inspected", ids: [...examined] },
    "*",
  );
  show();
  openMonitor();
}
function projectPins() {
  const pos = new T.Vector3();
  for (const { part, pin } of devices) {
    new T.Box3().setFromObject(part, true).getCenter(pos).project(cam);
    pin.style.left = ((1 + pos.x) * viewW) / 2 + "px";
    pin.style.top = ((1 - pos.y) * viewH) / 2 + "px";
    pin.hidden =
      Math.abs(viewAngle - angle) > 0.06 ||
      Math.abs(span - inspectionSpan) > 0.15;
    if (!pin.hidden && !examined.size) introduce("inspect", pin);
  }
}
let inspectionSpan = 0;
function openMonitor() {
  if (n !== last || inTraining) return;
  clear();
  keys.clear();
  inTraining = true;
  root.inert = true;
  root.classList.add("monitor-view");
  focus = monitor;
  angle = 0;
  pan.set(0, 0, 0);
  zoom = 1;
  if (playing) audio.suspend();
  // Slow devices should still reach the game even if the camera is catching up.
  setTimeout(revealTraining, 1600);
}
function revealTraining() {
  if (!inTraining || !consoleView.hidden) return;
  consoleView.hidden = false;
  consoleView.querySelector("header").prepend(coach);
  say(trainingCue);
  if (!hasSession) {
    trainingFrame.srcdoc = trainingHTML.replace(
      "</head>",
      "<style>" + arrowStyles + "</style></head>",
    );
    hasSession = true;
  } else syncTraining();
  trainingFrame.focus();
}
function leaveMonitor() {
  if (!inTraining) return;
  inTraining = false;
  consoleView.hidden = true;
  bar.prepend(coach);
  syncTraining();
  root.inert = false;
  root.classList.remove("monitor-view");
  if (playing && !document.hidden) audio.resume();
  focus = station;
  angle = 0.12;
  zoom = 1;
  show();
}
consoleView.querySelector("button").onclick = leaveMonitor;
consoleView.querySelector("header").append(monitorAward);
let trainingCue = "";
const missionIntros = {
  welcome: [
    "I’ll guard the keyboard. Choose Start training or open the study guide.",
    "Let’s play! Choose Start training or warm up with the guide.",
    "I spotted two paths. Start training or peek at the guide first.",
  ],
  cooling: [
    "That PC is warmer than my favorite nap spot. Start the cooling investigation.",
    "Let’s sniff out the cooling problem. Start Mission 1.",
    "That heat is a bit much, even for me. Start the cooling investigation.",
  ],
  cyber: [
    "Curiosity helps here. Open a diagnostic tool and study its evidence.",
    "Time to track down clues! Open a tool to see its findings.",
    "A suspicious process can blend in, too. Open a tool and check the evidence.",
  ],
  boot: [
    "First boot. I’ll keep my paws off the keyboard. Start Mission 1.",
    "Our first boot! Start Mission 1 to set up the system.",
    "Let’s start Mission 1. I’ll keep an eye on the boot settings.",
  ],
};
window.addEventListener("message", (e) => {
  if (e.source !== trainingFrame.contentWindow || n !== last || !hasSession)
    return;
  if (
    ["pet-cue", "pet-note"].includes(e.data?.type) &&
    typeof e.data.text === "string"
  ) {
    if (e.data.type === "pet-note") {
      if (inTraining) say(e.data.text, true);
      return;
    }
    trainingCue = missionIntros[e.data.moment]?.[pet] || e.data.text;
    if (inTraining) say(trainingCue);
    return;
  }
  if (
    e.data?.type === "bench-report" &&
    [1, 2, 3].includes(e.data.level) &&
    Array.isArray(e.data.rows)
  ) {
// Save the assessment report
reports.set(e.data.level, e.data);

// Award a trophy only if the player passed
const passed = e.data.passed !== false;
cups[e.data.level - 1].visible = passed;
    // Update the trophy color if the player passed
if (passed) {
    updateTrophyColor(e.data.level, e.data.award);
}
    // Verify that all levels have been passed
if (
    reports.size === awards.length &&
    Array.from(reports.values()).every(
        report => report.passed !== false
    ) &&
    !completedOn
) {
      completedOn = new Date().toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      });
      monitorAward.hidden = false;
    }
    clipboard.visible = true;
    return;
  }
  // Open the requested assessment report
if (e.data?.type === "bench-view-report") {
    if (reports.has(e.data.level)) {
        review(e.data.level);
    }
    return;
}
  if (e.data?.type === "bench-replay") {
    heard.clear();
    examined.clear();
    reports.clear();
    for (const cup of cups) cup.visible = false;
    completedOn = trainee = nameField.value = "";
    clearTimeout(previewTimer);
    download.removeAttribute("href");
    certificate.querySelector("div").replaceChildren();
    monitorAward.hidden = true;
    bookmarks.clear();
    clipboard.visible = false;
    show();
  }
  if (e.data?.type === "bench-inspect") startInspection();
  if (e.data?.type === "bench-return") leaveMonitor();
  if (e.data?.type === "bench-overheat" && !plume.visible) {
    heatAlert(true);
    leaveMonitor();
    show();
  }
  if (e.data?.type === "bench-cooled") {
    heatAlert(false);
    show();
  }
});
function rotate(dir) {
  angle += (dir * pi) / 2;
}
for (let [label, fn] of [
  ["Q ↶", () => rotate(-1)],
  ["E ↷", () => rotate(1)],
  ["−", () => scale(0.82)],
  ["+", () => scale(1.22)],
  ["Room", overview],
])
  button(ui("aside"), label, fn);
function scale(f) {
  zoom = T.MathUtils.clamp(zoom * f, 0.65, 7);
}
r.domElement.onwheel = (e) => !inspecting && scale(e.deltaY > 0 ? 0.9 : 1.11);
r.domElement.oncontextmenu = (e) => {
  e.preventDefault();
  if (!inspecting) overview();
};
function movePan(x, z, f) {
  const a = Math.sin(viewAngle),
    b = Math.cos(viewAngle);
  pan.x = T.MathUtils.clamp(pan.x + (b * x + a * z) * f, -21, 21);
  pan.z = T.MathUtils.clamp(pan.z + (b * z - a * x) * f, -17, 17);
}
let drag;
r.domElement.onpointerdown = (e) => {
  if (e.button || inspecting) return;
  drag = { x: e.clientX, y: e.clientY };
  r.domElement.setPointerCapture(e.pointerId);
};
r.domElement.onpointermove = (e) => {
  if (!drag) return;
  const x = drag.x - e.clientX,
    y = drag.y - e.clientY;
  if (!drag.moved && Math.hypot(x, y) < 5) return;
  drag = { x: e.clientX, y: e.clientY, moved: true };
  movePan(x, y * 1.43, span / viewH);
};
r.domElement.onpointercancel = () => (drag = null);
function ancestorsVisible(o) {
  while (o) {
    if (!o.visible) return false;
    o = o.parent;
  }
  return true;
}
// At room zoom the spines are only a few pixels wide. Allow a small
// tap margin on the same shelf, without selecting through furniture.
function nearbyBook(hit) {
  const spine = bookSpines.get(hit.object.parent);
  if (!spine || hit.face?.normal.z < 0) return null;
  const p = spine.book.localToWorld(spine.emblem.clone()).project(cam);
  const distance = Math.hypot(
    ((p.x - mouse.x) * viewW) / 2,
    ((p.y - mouse.y) * viewH) / 2,
  );
  return distance <= 20 ? spine.book : null;
}
r.domElement.onpointerup = (e) => {
  const moved = drag?.moved;
  drag = null;
  if (moved) return;

  if (!started || e.button || inTraining) return;
  const bounds = canvas.getBoundingClientRect();
  mouse.set(
    ((e.clientX - bounds.left) / viewW) * 2 - 1,
    1 - ((e.clientY - bounds.top) / viewH) * 2,
  );
  ray.setFromCamera(mouse, cam);
  if (inspecting) {
    const hit = ray.intersectObjects(
      devices.map((d) => d.part),
      true,
    )[0];
    if (hit)
      inspectPart(
        devices.findIndex((d) => d.part.getObjectById(hit.object.id)),
      );
    return;
  }
  for (const hit of ray.intersectObjects(scene.children, true)) {
    let o = hit.object;
    if (
      !o.visible ||
      !ancestorsVisible(o) ||
      o.parent?.visible === false ||
      (!powerSwitch.visible && powerSwitch.getObjectById(o.id))
    )
      continue;
    o = nearbyBook(hit) ?? o;
    while (o) {
      if (o.userData.openPrint) {
        o.userData.openPrint();
        return;
      }
      if (o.userData.level) {
        review(o.userData.level);
        return;
      }
      if (o === tv) {
        tuneTV();
        return;
      }
      const discovery = discoveries.get(o);
      if (discovery) {
        pick({ ...discovery, easterEgg: true }, false);
        return;
      }
      if (o === clipboard && clipboard.visible) {
        review();
        return;
      }
      const s = steps.slice(n).find((a) => a.obj === o);
      if (s) {
        if (s.obj === monitor && n === last) install();
        else pick(s, false);
        return;
      }
      o = o.parent;
    }
    if (tower.getObjectById(hit.object.id)) {
      pick(
        {
          obj: tower,
          name: "PC case",
          info: "The glass panel lets you inspect the build. The frame holds the motherboard, drives, PSU and cooling hardware.",
        },
        false,
      );
      return;
    }
    break;
  }
  clear();
  show();
};
window.addEventListener("keydown", (e) => {
  if (document.getElementById("parts-guide-dialog")?.open) return;
  if (inspecting) {
    if (e.key === "Escape") endInspection();
    return;
  }
  if (
    !started ||
    sheet.open ||
    gallery.open ||
    certificate.open ||
    e.target === radio
  )
    return;
  const k = e.key.toLowerCase();
  if (inTraining) {
    if (k === "escape") leaveMonitor();
    return;
  }
  if (e.repeat) return;
  if (k === "escape") overview();
  if (k === "q" || k === "e") rotate(k === "q" ? -1 : 1);
  if ("wasd".includes(k)) {
    keys.add(k);
  }
});
window.onkeyup = (e) => keys.delete(e.key.toLowerCase());
window.onblur = () => keys.clear();
// All scene projections and pointer coordinates share the same playfield.
let viewW, viewH;
function resize() {
  viewW = field.clientWidth || innerWidth;
  viewH = field.clientHeight || innerHeight;
  halo.width = viewW;
  halo.height = viewH;
  r.setSize(Math.floor(viewW * 0.75), Math.floor(viewH * 0.75), false);
}
window.onresize = resize;
if (window.ResizeObserver) new window.ResizeObserver(resize).observe(field);
resize();
show();
let prev = 0,
  viewAngle = angle;
const center = new T.Vector3(0, 4.8, 0),
  target = new T.Vector3();
let span = 26,
  rise = 39;
r.setAnimationLoop((ms) => {
  if (inTraining && !consoleView.hidden) return;
  const t = ms * 0.001,
    dt = Math.min(0.05, t - prev);
  prev = t;
  if (back.visible) twinkle(t);
  if (pupBed.visible) pup.rotation.y = 0.043 * Math.sin(t * 2.5);
  if (terrarium.visible) cami.position.y = 1.19 + 0.029 * Math.sin(t * 1.9);
  if (tv.visible) television(t);
  sprite.position.y = 0.42 + 0.077 * Math.sin(t * 3.45);
  if (plume.visible) drift(dt);
  torso.scale.y = 1 + 0.084 * Math.sin(2.33 * t);
  torso.scale.z = 1 + 0.03 * Math.sin(2.33 * t);
  dreams.forEach((z, i) => {
    const phase = (t / 3.6 + i / 3) % 1;
    z.position.set(
      0.82 + phase * 0.91,
      1.87 + phase * 2.24,
      0.48 + 0.1 * Math.sin(phase * 6.28),
    );
    z.quaternion.copy(cam.quaternion);

    z.scale.setScalar(
      (0.78 + phase * 0.7) * Math.min(1, phase * 8, (1 - phase) * 6),
    );
  });
  const ease = 1 - Math.exp(-(plume.visible && !inTraining ? 5 : 9) * dt);
  viewAngle += (angle - viewAngle) * ease;
  const a = Math.sin(viewAngle),
    b = Math.cos(viewAngle);
  const dx = +keys.has("d") - keys.has("a"),
    dz = +keys.has("s") - keys.has("w");
  if (dx || dz) movePan(dx, dz, dt * span * 0.65);
  if (selected && !selected.easterEgg) {
    selected.obj.position.y =
      base +
      (selected.obj === tv ||
      selected.power ||
      (selected.obj === tower && n >= testStart)
        ? 0
        : 0.25 + 0.12 * Math.sin(4 * t));
  }
  const ratio = viewW / viewH;
  target.set(0, 6.25, 2);
  if (!started && viewW > 790)
    target.add(
      new T.Vector3(-1, 0, 1).multiplyScalar(Math.min(9, ratio * 4.65)),
    );
  if (focus === station)
    target.set(testX - 0.92, lift + (plume.visible ? 5.03 : 4), testZ);
  else if (focus === tv) crt.getWorldPosition(target);
  else if (focus) new T.Box3().setFromObject(focus, true).getCenter(target);
  let h = focus
    ? focus === station
      ? plume.visible
        ? 9.25
        : 7.55
      : focus === monitor
        ? 5
        : focus === tower
          ? 6
          : focus === board
            ? 4
            : focus === tv
              ? 3.32
              : 3.4
    : 30.8;
  h = Math.max(h, (focus === station ? 10.4 : focus ? h : 30) / ratio) / zoom;
  if (viewW < 821) {
    target.y -= h * 0.14;
    h *= 1.25;
  }
  if (inTraining) {
    display.getWorldPosition(target);
    h = Math.max(2.02, 3.53 / ratio);
  }
  if (inspecting) {
    const narrow = viewW < 800;
    const reserve = narrow
      ? Math.min(viewH * 0.47, panel.offsetHeight + 18)
      : 0;
    h = inspectionSpan = Math.max(
      (4.35 * viewH) / (viewH - reserve),
      (3.65 * viewH) / Math.max(180, viewW - (narrow ? 0 : 330)),
    );
    target.copy(tower.position);
    target.y += 1.75 - (h * reserve) / (2 * viewH);
    target.z += narrow ? 0 : (165 * h) / viewH;
  }
  target.add(pan);
  center.lerp(target, ease);
  span += (h - span) * ease;
  const desiredRise = inTraining
    ? 0
    : focus === cpu && cpu.parent === board
      ? 94
      : focus === tv
        ? 3
        : focus === tower
          ? 10
          : 39;
  rise += ((inspecting ? 4 : desiredRise) - rise) * ease;
  cam.position.set(center.x + 40 * a, center.y + rise, center.z + 40 * b);
  cam.lookAt(center);
  cam.top = span / 2;
  cam.bottom = -cam.top;
  cam.right = cam.top * ratio;
  cam.left = -cam.right;
  cam.updateProjectionMatrix();
  back.visible = !inspecting && b > 0;
  left.visible = !inspecting && a > 0;
  r.render(scene, cam);
  if (inspecting) projectPins();
  if (selected) highlight(selected.obj);
  if (
    inTraining &&
    rise < 0.6 &&
    Math.abs(span - h) < 0.1 &&
    center.distanceTo(target) < 0.1 &&
    Math.abs(viewAngle) < 0.02
  )
    revealTraining();
});

// Canvas renderer for devices without WebGL 2.
function fallback(canvas) {
  const g = canvas.getContext("2d"),
    v = new T.Vector3(),
    mat = new T.Matrix4(),
    pv = new T.Matrix4();
  let previous = "";
  function draw(world, camera) {
    const key = [
      ...camera.position.toArray(),
      camera.top,
      n,
      selected?.name,
      selected?.obj.position.y,

      canvas.width,
      canvas.height,
      sky.material.uuid,
      pet,
      reports.size,
      starTick,
      filmTick,
      plume.visible ? plumeTime : 0,
      Math.floor(dreams[0].position.y * 27),
    ].join();
    if (key === previous) return;
    previous = key;
    world.updateMatrixWorld();
    camera.updateMatrixWorld();
    pv.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
    const w = canvas.width,
      h = canvas.height,
      faces = [];
    g.fillStyle = "#242139";
    g.fillRect(0, 0, w, h);
    const project = (x, y, z) => {
      v.set(x, y, z).applyMatrix4(mat);
      return [((v.x + 1) * w) / 2, ((1 - v.y) * h) / 2, v.z];
    };
    world.traverseVisible((m) => {
      if (!m.isMesh) return;
      mat.multiplyMatrices(pv, m.matrixWorld);
      const color = m.material.color;
      function face(points, shade) {
        let [a, b, c] = points;
        if ((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]) >= 0)
          return;
        const depth = points.reduce((s, p) => s + p[2], 0) / points.length;
        faces.push([
          m === glass || m.userData.clearPane
            ? -2
            : m === sky
              ? 1.5
              : m.parent === back || m.parent === left
                ? 1.4
                : m.position.y < 0 && m.parent === scene
                  ? 2
                  : depth,
          points,
          color.clone().multiplyScalar(shade).getHex(),
          m,
        ]);
      }
      if (m.userData.paper) {
        const { width, height } = m.geometry.parameters;
        const x = width / 2,
          y = height / 2;
        face(
          [
            project(-x, -y, 0),
            project(x, -y, 0),
            project(x, y, 0),
            project(-x, y, 0),
          ],
          1,
        );
        return;
      }
      if (m.geometry === cube) {
        for (let axis = 0; axis < 3; axis++)
          for (let sign of [-1, 1]) {
            const u = (axis + 1) % 3,
              b = (axis + 2) % 3;
            const tiles = (i) =>
              m === sky || m === glass
                ? 1
                : Math.min(10, Math.ceil(m.scale.getComponent(i) / 1.2));
            const U = tiles(u),
              B = tiles(b);
            for (let i = 0; i < U; i++)
              for (let j = 0; j < B; j++)
                face(
                  [
                    [0, 0],
                    [1, 0],
                    [1, 1],
                    [0, 1],
                  ].map(([x, y]) => {
                    let p = [];
                    p[axis] = sign * 0.5;
                    p[u] = (i + x) / U - 0.5;
                    p[b] = sign * ((j + y) / B - 0.5);
                    return project(...p);
                  }),
                  [0.84, 1.32, 0.64][axis],
                );
          }
      } else {
        const geo = m.geometry,
          attr = geo.attributes.position,
          idx = geo.index;
        const pts = Array.from({ length: attr.count }, (_, i) =>
          project(attr.getX(i), attr.getY(i), attr.getZ(i)),
        );
        for (let i = 0; i < idx.count; i += 3)
          face(
            [0, 1, 2].map((j) => pts[idx.getX(i + j)]),
            1,
          );
      }
    });
    for (const [, pts, , m] of faces) {
      if (m !== sky) continue;
      const [a, b, , d] = pts;
      g.save();
      g.transform(
        b[0] - a[0],
        b[1] - a[1],
        a[0] - d[0],
        a[1] - d[1],
        d[0],
        d[1],
      );
      g.drawImage(m.material.map.image, 0, 0, 1, 1);
      g.restore();
    }
    const pixels = g.getImageData(0, 0, w, h),
      data = pixels.data,
      zbuf = new Float32Array(w * h).fill(Infinity);
    function triangle(a, b, c, rgb, transparent, paper, half) {
      const ux = b[0] - a[0],
        uy = b[1] - a[1],
        vx = c[0] - a[0],
        vy = c[1] - a[1],
        det = ux * vy - uy * vx;
      if (Math.abs(det) < 1e-7) return;
      const x0 = Math.max(0, Math.floor(Math.min(a[0], b[0], c[0]))),
        x1 = Math.min(w, Math.ceil(Math.max(a[0], b[0], c[0])));
      const y0 = Math.max(0, Math.floor(Math.min(a[1], b[1], c[1]))),
        y1 = Math.min(h, Math.ceil(Math.max(a[1], b[1], c[1])));
      for (let y = y0; y < y1; y++)
        for (let x = x0; x < x1; x++) {
          const X = x + 0.5 - a[0],
            Y = y + 0.5 - a[1],
            u = (X * vy - Y * vx) / det,
            v = (Y * ux - X * uy) / det;
          if (u < 0 || v < 0 || u + v > 1) continue;
          const depth = a[2] + u * (b[2] - a[2]) + v * (c[2] - a[2]),
            i = y * w + x;
          if (depth >= zbuf[i]) continue;
          zbuf[i] = depth;
          if (paper) {
            // Map the two triangles of the poster to the same nearest-neighbor print.
            const sx = Math.max(
              0,
              Math.min(
                paper.width - 1,
                Math.floor((half === 2 ? u + v : u) * paper.width),
              ),
            );
            const sy = Math.max(
              0,
              Math.min(
                paper.height - 1,
                Math.floor((1 - (half === 2 ? v : u + v)) * paper.height),
              ),
            );
            const src = (sy * paper.width + sx) * 4;
            for (let k = 0; k < 3; k++) data[4 * i + k] = paper.data[src + k];
            continue;
          }
          for (let k = 0; k < 3; k++) {
            const ch = (rgb >> (16 - k * 8)) & 255;
            data[4 * i + k] = transparent
              ? 0.15 * ch + 0.85 * data[4 * i + k]
              : ch;
          }
        }
    }
    for (const [, pts, color, m] of faces.sort((a, b) => b[0] - a[0])) {
      if (m === sky) continue;
      for (let i = 2; i < pts.length; i++)
        triangle(
          pts[0],
          pts[i - 1],
          pts[i],
          color,
          m === glass || m.userData.clearPane,
          m.userData.paper,
          i,
        );
    }
    g.putImageData(pixels, 0, 0);
    if (tv.visible) {
      mat.multiplyMatrices(pv, crt.matrixWorld);
      const a = project(-0.5, 0.5, 0.5),
        b = project(0.5, 0.5, 0.5),
        c = project(-0.5, -0.5, 0.5);
      const u = b[0] - a[0],
        v = b[1] - a[1],
        dx = c[0] - a[0],
        dy = c[1] - a[1];
      if (u * dy - v * dx > 0) {
        g.save();
        g.imageSmoothingEnabled = false;
        g.transform(u, v, dx, dy, a[0], a[1]);
        g.drawImage(reel.image, 0, 0, 1, 1);
        g.restore();
      }
    }
  }
  return {
    domElement: canvas,
    shadowMap: {},
    setSize(w, h) {
      canvas.width = w;
      canvas.height = h;
      previous = "";
    },
    render: draw,
    setAnimationLoop(fn) {
      function loop(t) {
        fn(t);
        requestAnimationFrame(loop);
      }
      requestAnimationFrame(loop);
    },
  };
}

// Original 88 BPM groove. Schedule against the audio clock so graphics can't change the tempo.
const music = document.createElement("button");
music.textContent = "♫ Play";
ui("aside").prepend(music);
let audio,
  master,
  beatTimer,
  nextBeat,
  step = 0,
  playing = false;
const radio = document.createElement("select");
radio.setAttribute("aria-label", "Workshop music");
radio.title = "Workshop radio";
radio.id = "radio";
const tracks = ["Original", "Soft rock", "Lo-fi", "Arcade", "Upbeat funk"];
const tempos = [88, 96, 72, 132, 118];
let track = 0;
tracks.forEach((label, i) => {
  const option = document.createElement("option");
  option.value = String(i);
  option.textContent = "♫ " + label;
  radio.append(option);
});
ui("aside").prepend(radio);
radio.onchange = () => {
  track = Number(radio.value);
  step = 0;
  if (!playing) toggleMusic();
  else {
    nextBeat = audio.currentTime + 0.19;
    schedule();
  }
  radio.blur();
};
function startBand() {
  audio = new AudioContext();
  master = audio.createGain();
  master.gain.value = 0.0001;
  master.connect(audio.destination);
  const noise = audio.createBuffer(1, audio.sampleRate * 0.2, audio.sampleRate);
  const samples = noise.getChannelData(0);
  for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
  function note(time, pitch, duration, volume, type = "sine", drop = 0) {
    const voice = audio.createOscillator(),
      amp = audio.createGain();
    voice.type = type;
    voice.frequency.setValueAtTime(440 * 2 ** ((pitch - 69) / 12), time);
    if (drop)
      voice.frequency.exponentialRampToValueAtTime(drop, time + duration * 0.6);
    amp.gain.setValueAtTime(0.0001, time);
    amp.gain.linearRampToValueAtTime(volume, time + 0.008);
    amp.gain.exponentialRampToValueAtTime(0.0001, time + duration);
    voice.connect(amp);
    amp.connect(master);
    voice.start(time);
    voice.stop(time + duration + 0.01);
  }
  function brush(t, freq, volume, duration) {
    const voice = audio.createBufferSource(),
      filter = audio.createBiquadFilter(),
      amp = audio.createGain();
    voice.buffer = noise;
    filter.type = "bandpass";
    filter.frequency.value = freq;
    amp.gain.setValueAtTime(volume, t);
    amp.gain.exponentialRampToValueAtTime(0.0001, t + duration);
    voice.connect(filter);
    filter.connect(amp);
    amp.connect(master);
    voice.start(t);
    voice.stop(t + duration);
  }
  const chords = [
    [53, 57, 60, 64],
    [53, 57, 59, 64],
    [52, 55, 59, 62],
    [52, 55, 60, 62],
  ];
  const roots = [38, 31, 36, 33];
  // Four alternate arrangements share the original Web Audio instruments.
  function arrange(i, bar, t) {
    const swung = t + (i % 2 ? 0.028 : 0);
    function kick() {
      note(t, 47, 0.29, 0.44, "sine", 45);
    }
    function snare() {
      brush(t, 1900, 0.2, 0.16);
      note(t, 55, 0.13, 0.1);
    }
    function strum(chord, time, hold, vol, type) {
      chord.forEach((pitch, j) =>
        note(time + j * 0.014, pitch, hold, vol, type),
      );
    }
    if (track === 1) {
      const root = [43, 38, 40, 36][bar],
        chord = [
          [55, 59, 62, 67],
          [54, 57, 62, 66],
          [52, 55, 59, 64],
          [52, 55, 60, 64],
        ][bar];
      if ([0, 8, 10].includes(i)) kick();
      if (i === 4 || i === 12) snare();
      if (i % 2 === 0) brush(t, 6500, 0.064, i === 14 ? 0.18 : 0.09);
      if (i % 8 === 0) note(t, root, 1.32, 0.32);
      if ([0, 6, 10, 14].includes(i))
        strum(chord, t, i === 0 ? 1.65 : 0.78, 0.077, "triangle");
      if (i % 2 === 0)
        note(t, chord[[0, 1, 2, 3, 2, 1, 2, 1][i / 2]] + 12, 0.55, 0.06);
    } else if (track === 2) {
      const chord = [
        [53, 57, 60, 64, 67],
        [52, 55, 59, 62, 65],
        [50, 53, 57, 60, 64],
        [48, 52, 55, 59, 62],
      ][bar];
      if ([0, 7, 10].includes(i)) kick();
      if (i === 4 || i === 12) brush(t + 0.03, 1040, 0.19, 0.19);
      if (i % 2 === 0) brush(t, 4700, 0.045, 0.08);
      if (i === 0 || i === 11) {
        strum(chord, swung, 2.12, 0.108, "sine");
        note(swung, chord[0] - 12, 1.84, 0.3);
      }
      if ([3, 6, 13].includes(i)) note(swung, chord[i % 5] + 12, 0.87, 0.056);
    } else if (track === 3) {
      const root = [36, 44, 41, 43][bar],
        arp = [0, 7, 12, 15, 19, 15, 12, 7];
      if (i % 4 === 0) {
        kick();
        note(t, root + (i === 12 ? 7 : 0), 0.26, 0.18, "triangle");
      }
      if (i % 4 === 2) brush(t, 6800, 0.076, 0.059);
      note(t, root + 12 + arp[i % 8], 0.115, 0.038, "square");
      if ([0, 3, 6, 8, 12, 14].includes(i))
        note(
          t,
          root + 24 + [7, 10, 7, 3, 5, 7, 12, 10][Math.floor(i / 2)],
          0.227,
          0.058,
          "square",
        );
    } else {
      const root = [40, 40, 45, 38][bar],
        chord = [root + 15, root + 22, root + 26, root + 31];
      if ([0, 3, 8, 10, 14].includes(i)) kick();
      if (i === 4 || i === 12) snare();
      brush(t, 8100, i % 4 === 2 ? 0.122 : 0.04, i === 14 ? 0.15 : 0.045);
      const bass = [
        0,
        null,
        12,
        0,
        null,
        7,
        null,
        10,
        0,
        null,
        12,
        7,
        null,
        3,
        5,
        7,
      ][i];
      if (bass !== null) {
        note(t, root + bass, 0.23, 0.33);
        note(t, root + bass + 12, 0.144, 0.1, "triangle");
      }
      if ([2, 5, 9, 11, 14].includes(i))
        strum(chord, t, 0.152, 0.085, "triangle");
      if (bar % 2 === 1 && [1, 4, 7, 12].includes(i))
        note(
          t,
          root + 24 + [7, 0, 0, 0, 3, 0, 0, 5, 0, 0, 0, 0, 0][i],
          0.27,
          0.048,
          "sawtooth",
        );
    }
  }

  return () => {
    if (nextBeat < audio.currentTime) nextBeat = audio.currentTime + 0.025;
    while (nextBeat < audio.currentTime + 0.18) {
      const i = step % 16,
        bar = Math.floor(step / 16) % 4,
        t = nextBeat + (i % 2 ? 0.017 : 0);
      if (track !== 0) arrange(i, bar, nextBeat);
      else {
        if ([0, 7, 10].includes(i)) note(t, 47, 0.29, 0.48, "sine", 46);
        if (i === 4 || i === 12) {
          brush(t, 1850, 0.22, 0.18);
          note(t, 55, 0.12, 0.12);
        }
        if (i % 2 === 0 || i === 15)
          brush(t, 7900, i % 4 === 2 ? 0.105 : 0.05, 0.065);
        const bass = [
          0,
          null,
          null,
          12,
          null,
          null,
          7,
          null,
          null,
          0,
          null,
          null,
          null,
          7,
          12,
          null,
        ][i];
        if (bass !== null) {
          note(t, roots[bar] + bass, i === 0 ? 0.65 : 0.31, 0.36);
          note(t, roots[bar] + bass + 12, 0.22, 0.059, "triangle");
        }
        if ([2, 6, 11, 14].includes(i))
          chords[bar].forEach((p, j) => {
            note(t + 0.009 * j, p, i === 6 ? 1.15 : 0.58, 0.092);
            note(t + 0.009 * j, p + 12, 0.16, 0.018, "triangle");
          });
        if (step % 128 === 61 || step % 128 === 63 || step % 128 === 64)
          note(t, step % 128 === 61 ? 76 : i === 15 ? 74 : 72, 0.9, 0.067);
      }
      nextBeat += 60 / tempos[track] / 4;
      step = (step + 1) % 128;
    }
  };
}
let schedule;
function toggleMusic() {
  try {
    if (!audio) schedule = startBand();
    if (!playing) {
      audio.resume();
      nextBeat = audio.currentTime + 0.035;
      schedule();
      beatTimer = setInterval(schedule, 45);
    } else clearInterval(beatTimer);
    playing = !playing;
    master.gain.setTargetAtTime(
      playing ? 0.19 : 0.00001,
      audio.currentTime,
      0.045,
    );
    music.textContent = playing ? "♫ Mute" : "♫ Play";
    music.setAttribute("aria-pressed", String(playing));
  } catch {
    music.textContent = "Sound unavailable";
  }
}
music.onclick = () => {
  music.blur();
  toggleMusic();
};
function firstSound(e) {
  if (!inTraining && e.target !== music && e.target !== radio && !audio)
    toggleMusic();
}
root.addEventListener("pointerdown", firstSound, { once: true });
window.addEventListener("keydown", firstSound, { once: true });
document.addEventListener("visibilitychange", () => {
  syncTraining();
  if (!audio) return;
  if (document.hidden || inTraining || document.getElementById("parts-guide-dialog")?.open) audio.suspend();
  else if (playing) audio.resume();
});

// Legion of Defense: interactive Parts & Career Guide.
// External resource is loaded on demand; the existing training iframe is unchanged.
const partsGuideURL =
  "https://www.canva.com/design/DAHbULTpTK8/e8AeGYU26lrEhxvG83cPvg/view";
const partsGuideDialog = document.createElement("dialog");
partsGuideDialog.id = "parts-guide-dialog";
partsGuideDialog.setAttribute("aria-labelledby", "parts-guide-title");
partsGuideDialog.innerHTML = `
  <header>
    <h2 id="parts-guide-title">Parts &amp; Career Guide</h2>
    <button type="button" data-guide-close autofocus>Close guide</button>
  </header>
  <div class="guide-viewport">
    <iframe title="The Parts of a Computer and Canadian Career Pathways"
      loading="lazy" allow="fullscreen" allowfullscreen
      referrerpolicy="strict-origin-when-cross-origin"></iframe>
  </div>
  <footer>
    <span>Legion of Defense • Parts Guide</span>
    <a href="${partsGuideURL}" target="_blank" rel="noopener noreferrer">
      Open in Canva (new tab) ↗
    </a>
  </footer>`;
document.body.append(partsGuideDialog);

const partsGuideStyles = document.createElement("style");
partsGuideStyles.textContent = `
  #parts-guide-dialog {
    box-sizing: border-box;
    width: min(94vw, 1280px);
    max-width: calc(100% - 24px);
    max-height: calc(100% - 24px);
    margin: auto;
    padding: 12px;
    border: 3px solid #766b8e;
    background: #201c33;
    color: #fff1d2;
    font: 14px/1.45 monospace;
    overflow: auto;
  }
  #parts-guide-dialog::backdrop { background: #131225d9; }
  #parts-guide-dialog header, #parts-guide-dialog footer {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    gap: 8px;
  }
  #parts-guide-dialog h2 {
    margin: 0;
    font-size: clamp(16px, 2.4vw, 22px);
    color: #ffd16a;
  }
  #parts-guide-dialog button {
    background: #ffd16a;
    color: #282038;
    border: 1px solid #ffeaaf;
    font: bold 14px monospace;
    padding: 8px 12px;
    cursor: pointer;
  }
  #parts-guide-dialog button:focus-visible,
  #parts-guide-dialog a:focus-visible { outline: 3px solid #74ead0; outline-offset: 3px; }
  #parts-guide-dialog .guide-viewport {
    width: 100%;
    aspect-ratio: 16 / 9;
    max-height: 70dvh;
    margin: 10px 0;
    background: #12101d;
  }
  #parts-guide-dialog iframe {
    width: 100%; height: 100%; display: block; border: 0;
  }
  #parts-guide-dialog a { color: #74ead0; }
`;
document.head.append(partsGuideStyles);

const partsGuideFrame = partsGuideDialog.querySelector("iframe");
const partsGuideButton = document.createElement("button");
partsGuideButton.type = "button";
partsGuideButton.textContent = "Parts Guide";
partsGuideButton.setAttribute("aria-haspopup", "dialog");
partsGuideButton.setAttribute("aria-controls", partsGuideDialog.id);
ui("aside").append(partsGuideButton);

partsGuideButton.addEventListener("click", () => {
  if (partsGuideDialog.open) return;
  keys.clear();
  drag = null;
  if (playing && audio) audio.suspend().catch(() => {});
  partsGuideDialog.showModal();
  // Retain presentation position when the guide is closed and reopened.
  if (!partsGuideFrame.hasAttribute("src")) {
    partsGuideFrame.src = partsGuideURL + "?embed";
  }
  partsGuideDialog.querySelector("[data-guide-close]").focus();
});
partsGuideDialog.querySelector("[data-guide-close]").addEventListener("click", () => {
  partsGuideDialog.close();
});
partsGuideDialog.addEventListener("close", () => {
  keys.clear();
  if (playing && audio && !document.hidden && !inTraining) {
    audio.resume().catch(() => {});
  }
  partsGuideButton.focus();
});
