/* Homepage hero: one container from Yiwu to your port, drawn live with three.js (vendor/). Scrolling moves it.
   journey.js runs the text and the scrolling, shows still pictures first, and loads this file. */
import * as THREE from 'three';
import { RoundedBoxGeometry } from './vendor/RoundedBoxGeometry.js';
import { mergeGeometries } from './vendor/BufferGeometryUtils.js';

/* ---------------------------------------------------------------- helpers */
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const range = (v, a, b) => clamp((v - a) / (b - a));
const smooth = (t) => t * t * (3 - 2 * t);
const ss = (v, a, b) => smooth(range(v, a, b));
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
let seed = 7;
const rnd = (a = 1, b) => { seed = (seed * 16807) % 2147483647; const r = seed / 2147483647; return b === undefined ? r * a : a + r * (b - a); };

/* ------------------------------------------------- the journey, in windows
   p runs 0 to 1 down the film.
   0.00-0.10  Yiwu yard: the last pallet goes in
   0.10-0.14  doors shut
   0.14-0.33  the road to Ningbo
   0.33-0.50  the crane lifts it aboard
   0.50-0.75  the sea, dusk to night to dawn
   0.75-0.85  the crane sets it down in Karachi
   0.85-0.95  the road to the buyer
   0.945-0.98 doors open                                                  */
const X1 = 300, X2 = 800, X3 = 1060;            // Ningbo, Karachi, the gate
const Y_TRUCK = 2.75, Y_SLOT = 12.35, Y_FLY = 23, Z_SLOT = -25;
const CHAPTERS = [[-1, .052], [.075, .155], [.185, .29], [.345, .48], [.525, .715], [.755, .84], [.9, 2]];

const boxAt = (p) => {
  let x = 0, y = Y_TRUCK, z = 0;
  if (p < .335) x = X1 * ss(p, .135, .335);
  else if (p < .752) x = lerp(X1, X2, ss(p, .5, .752));
  else x = lerp(X2, X3, ss(p, .85, .95));
  if (p >= .335 && p < .5) {
    y = p < .43 ? lerp(Y_TRUCK, Y_FLY, ss(p, .365, .425)) : lerp(Y_FLY, Y_SLOT, ss(p, .45, .492));
    z = Z_SLOT * ss(p, .4, .465);
  } else if (p >= .5 && p < .757) { y = Y_SLOT; z = Z_SLOT; }
  else if (p >= .757) {
    y = p < .8 ? lerp(Y_SLOT, Y_FLY, ss(p, .762, .795)) : lerp(Y_FLY, Y_TRUCK, ss(p, .812, .845));
    z = Z_SLOT * (1 - ss(p, .778, .826));
  }
  return [x, y, z];
};
const shipX = (p) => lerp(X1, X2, ss(p, .5, .752)) - 24 - 150 * ss(p, .855, .885); // drops back as the lorry leaves the port

/* camera, relative to the container: [p, offset, look offset, field of view] */
const SHOTS = [
  [0,    [-15.5, -1.0, 8.6],  [1, 1.3, -1.6],   40],
  [.06,  [-14.5, -.9, 8.4],   [1, 1.2, -1.4],   40],
  [.125, [-10, -.5, 16],      [-.5, 1.2, 0],    40],
  [.2,   [1, -.8, 20],        [.5, 1.6, 0],     38],
  [.275, [15.5, -.9, 14],     [1, 1.5, 0],      40],
  [.34,  [9, .2, 25],         [1, 3.5, 0],      42],
  [.395, [-5, -4, 27],        [0, 2.4, 0],      44],
  [.455, [-13, 1.5, 31],      [0, 1.5, 0],      42],
  [.505, [-22, 1, 34],        [2, 1.5, 0],      42],
  [.565, [4, -1, 38],         [1, 3.5, 0],      42],
  [.64,  [58, 9, 122],        [-14, 6, 0],      40],
  [.705, [-22, 4, 52],        [0, 3, 0],        42],
  [.765, [-17, 0, 31],        [0, 2, 0],        42],
  [.815, [-9, -3.5, 25],      [0, 2, 0],        44],
  [.865, [-3, -.7, 20],       [.5, 1.6, 0],     40],
  [.915, [-14, .1, 14],       [1, 1.6, -1],     40],
  [.96,  [-15, -.9, 8.6],     [1, 1.3, -1.6],   40],
  [1,    [-13.4, -1.0, 8],    [1, 1.2, -1.6],   40],
];
/* light: [p, top of sky, horizon, sun, sun strength, sky fill, ground fill, fill strength, lamps, stars, sun direction, fog far] */
const LIGHT = [
  [0,    '#6f9fc4', '#f7d3a6', '#ffd2a0', 3.4, '#cfe0f0', '#a08262', 1.3, 0, 0, [-.75, .42, .62], 420],
  [.15,  '#5b9bd0', '#e2eaec', '#fff0d8', 3.6, '#d6e6f4', '#97947a', 1.5, 0, 0, [-.35, .8, .6], 460],
  [.3,   '#5a97c9', '#ecdfc6', '#ffe3b4', 3.5, '#d3e2ee', '#998f74', 1.4, 0, 0, [-.5, .6, .65], 420],
  [.36,  '#2c4a78', '#f0a36a', '#ffb877', 2.9, '#8fa5cc', '#7b5c50', 1.1, .7, 0, [-.75, .42, .55], 420],
  [.46,  '#182a50', '#d9764f', '#ff9a5c', 2.4, '#6b80b4', '#54434e', 1.0, 1, .1, [-.8, .4, .5], 420],
  [.55,  '#0a1430', '#3b4468', '#a9bcf0', 1.6, '#5167a4', '#1c2440', 1.0, 1, .8, [-.55, .6, .6], 520],
  [.65,  '#060d22', '#25345c', '#b4c8ff', 1.7, '#4c66a8', '#141c36', 1.0, 1, 1, [-.55, .62, .35], 620],
  [.725, '#101d42', '#7b6078', '#c9bce8', 1.7, '#6272a8', '#2e2c44', 1.0, 1, .5, [-.6, .4, .6], 520],
  [.8,   '#28447a', '#f2a27f', '#ffbb90', 2.7, '#92a4d0', '#6c5550', 1.1, .7, 0, [-.75, .3, .6], 440],
  [.88,  '#5a92c4', '#f6dcb4', '#ffdca8', 3.4, '#d3e0ec', '#a58c68', 1.35, 0, 0, [-.6, .5, .65], 420],
  [1,    '#5c9ccf', '#f3e4c8', '#ffeacb', 3.6, '#d9e6f0', '#ab9470', 1.45, 0, 0, [-.62, .6, .6], 440],
];
const MIST = [[0, .0022], [.15, .0013], [.3, .0012], [.4, .0024], [.55, .0018], [.65, .0014], [.8, .0024], [.9, .0024], [1, .0016]]; // [p, density of the low mist]
/* smooth curve through the shots: Hermite with finite-difference tangents, no overshoot in time */
const track = (keys, p, get) => {
  let i = 0; while (i < keys.length - 2 && p > keys[i + 1][0]) i++;
  const k0 = keys[Math.max(0, i - 1)], k1 = keys[i], k2 = keys[i + 1], k3 = keys[Math.min(keys.length - 1, i + 2)];
  const h = k2[0] - k1[0], t = clamp((p - k1[0]) / h), t2 = t * t, t3 = t2 * t;
  const a = get(k1), b = get(k2), za = get(k0), zb = get(k3);
  const f = (v0, v1, v2, v3) => {
    const s1 = (v1 - v0) / (k1[0] - k0[0] || 1e9), s2 = (v2 - v1) / h, s3 = (v3 - v2) / (k3[0] - k2[0] || 1e9);
    const m1 = s1 * s2 <= 0 ? 0 : 2 * s1 * s2 / (s1 + s2), m2 = s2 * s3 <= 0 ? 0 : 2 * s2 * s3 / (s2 + s3);
    return (2 * t3 - 3 * t2 + 1) * v1 + (t3 - 2 * t2 + t) * h * m1 + (3 * t2 - 2 * t3) * v2 + (t3 - t2) * h * m2;
  };
  return Array.isArray(a) ? a.map((_, j) => f(za[j], a[j], b[j], zb[j])) : f(za, a, b, zb);
};

/* ---------------------------------------------------------------- shared shader pieces
   The scene is drawn into a buffer first, so tone mapping is written into every material here.
   Mist is a real height fog: the amount is summed along each line of sight, thick at the ground and gone a few metres up. */
THREE.ShaderChunk.tonemapping_fragment = `
{ mat3 mI = mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777), mO = mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);
  vec3 q = mI * (gl_FragColor.rgb * 1.5333); q = (q * (q + .0245786) - .000090537) / (q * (.983729 * q + .432951) + .238081); gl_FragColor.rgb = clamp(mO * q, 0., 1.); }`;
THREE.ShaderChunk.fog_pars_vertex = '#ifdef USE_FOG\nvarying float vFogDepth; varying vec3 vFogW;\n#endif';
THREE.ShaderChunk.fog_vertex = '#ifdef USE_FOG\nvFogDepth = -mvPosition.z; vFogW = (inverse(viewMatrix) * mvPosition).xyz;\n#endif';
THREE.ShaderChunk.fog_pars_fragment = '#ifdef USE_FOG\nuniform vec3 fogColor; varying float vFogDepth; varying vec3 vFogW; uniform float fogNear; uniform float fogFar;\n#endif';
THREE.ShaderChunk.fog_fragment = `#ifdef USE_FOG
{ vec3 fr = vFogW - cameraPosition; float hy = fr.y * .2, amt = length(fr) * exp(-max(cameraPosition.y, 0.) * .2) * (abs(hy) > .001 ? (1. - exp(-hy)) / hy : 1.);
  float mist = (1. - exp(-fogNear * max(amt, 0.))) * .8; gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor, 1. - (1. - smoothstep(50., fogFar, vFogDepth)) * (1. - mist)); }
#endif`; // fogNear carries the mist density

/* ---------------------------------------------------------------- the film */
export async function makeFilm(canvas, where = () => 0, calm = () => new Promise((r) => setTimeout(r))) {
  const pause = calm; // hand the page back between pieces of work, and wait while the visitor is scrolling
  await Promise.race([Promise.all([document.fonts.load('800 80px Inter'), document.fonts.load('600 40px Inter')]), new Promise((r) => setTimeout(r, 2500))]);
  const gl = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
  gl.toneMapping = THREE.NoToneMapping;
  gl.shadowMap.enabled = true; gl.shadowMap.type = THREE.PCFShadowMap;
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(40, 1, .3, 2400);
  scene.fog = new THREE.Fog('#ffffff', 60, 420);
  const T = { value: 0 }, maxAniso = gl.capabilities.getMaxAnisotropy();

  /* ---- drawing on canvases */
  const paint = (w, h, draw, { repeat, data } = {}) => {
    const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
    const t = new THREE.CanvasTexture(c); if (!data) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = maxAniso;
    if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...repeat); } return t;
  };
  const speckle = (g, w, h, n, tones, s = 2) => { for (let i = 0; i < n; i++) { g.fillStyle = tones[i % tones.length]; g.fillRect(rnd(w), rnd(h), rnd(1, s), rnd(1, s)); } };
  const mark = (g, x, y, k, body, dark, ribs) => { // the Ezy "lifted container"
    g.save(); g.translate(x, y); g.scale(k, k); g.lineCap = 'round'; g.strokeStyle = dark; g.lineWidth = 5.5;
    g.beginPath(); g.moveTo(48, 17); g.lineTo(13, 41); g.moveTo(48, 17); g.lineTo(83, 41); g.stroke();
    g.beginPath(); g.arc(48, 12, 6.5, 0, 7); g.fillStyle = ribs; g.fill(); g.lineWidth = 5; g.stroke();
    g.fillStyle = body; g.beginPath(); g.roundRect(4, 40, 60, 46, 3.5); g.fill();
    g.fillStyle = dark; g.beginPath(); g.roundRect(67, 40, 25, 46, 3.5); g.fill();
    g.strokeStyle = ribs; g.lineWidth = 4;
    for (const rx of [14.5, 24.25, 34, 43.75, 53.5]) { g.beginPath(); g.moveTo(rx, 50); g.lineTo(rx, 76); g.stroke(); }
    g.strokeStyle = body === dark ? ribs : ribs; g.lineWidth = 3.5;
    for (const rx of [75.5, 83.5]) { g.beginPath(); g.moveTo(rx, 50); g.lineTo(rx, 76); g.stroke(); }
    g.restore();
  };
  const ORANGE = '#e9640f';
  const wear = (g, w, h) => {
    for (let i = 0; i < 70; i++) { const x = rnd(w), y = rnd(h * .5), l = rnd(20, h * .5), q = g.createLinearGradient(0, y, 0, y + l); q.addColorStop(0, 'rgba(70,25,5,.13)'); q.addColorStop(1, 'rgba(70,25,5,0)'); g.fillStyle = q; g.fillRect(x, y, rnd(1, 5), l); }
    for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(90,35,12,${rnd(.1, .4)})`; g.fillRect(rnd(w), h - Math.pow(rnd(), 2) * h * .3, rnd(2, 12), rnd(1, 4)); }
    const q = g.createLinearGradient(0, h * .75, 0, h); q.addColorStop(0, 'rgba(60,40,25,0)'); q.addColorStop(1, 'rgba(60,40,25,.28)'); g.fillStyle = q; g.fillRect(0, 0, w, h);
  };
  const sideTex = paint(2048, 486, (g, w, h) => {
    g.fillStyle = ORANGE; g.fillRect(0, 0, w, h); wear(g, w, h);
    mark(g, 150, 86, 3.25, '#fff6ec', '#fff6ec', ORANGE);
    g.fillStyle = '#fff6ec'; g.textBaseline = 'alphabetic'; 
    g.font = '800 188px Inter, Arial'; g.fillText('EZY CHINA', 520, 232); g.fillText('SOURCING', 520, 392);
    g.font = '600 34px Inter, Arial'; g.textAlign = 'right';
    ['YIWU', 'NINGBO', 'YOUR PORT'].forEach((s, i) => g.fillText(s, w - 90, 96 + i * 44));
  });
  const plainTex = paint(512, 512, (g, w, h) => { g.fillStyle = ORANGE; g.fillRect(0, 0, w, h); wear(g, w, h); });
  const cartonTex = paint(256, 256, (g, w, h) => {
    g.fillStyle = '#c1905c'; g.fillRect(0, 0, w, h); speckle(g, w, h, 900, ['rgba(255,235,200,.12)', 'rgba(80,45,15,.10)'], 5);
    g.fillStyle = 'rgba(236,214,176,.75)'; g.fillRect(0, 112, w, 30); g.strokeStyle = 'rgba(70,40,15,.55)'; g.lineWidth = 5; g.strokeRect(1, 1, w - 2, h - 2);
    mark(g, 26, 168, .72, '#6b3f1c', '#6b3f1c', '#c1905c'); g.fillStyle = '#6b3f1c'; g.font = '700 22px Inter, Arial'; g.fillText('EZY', 112, 216);
  });
  const corrTex = paint(512, 128, (g, w, h) => { // boxes in the stacks: light and shade of the ribs, tinted per box
    for (let i = 0; i < 32; i++) { const q = g.createLinearGradient(i * 16, 0, i * 16 + 16, 0); q.addColorStop(0, '#777'); q.addColorStop(.3, '#fff'); q.addColorStop(.55, '#f2f2f2'); q.addColorStop(.8, '#8a8a8a'); q.addColorStop(1, '#777'); g.fillStyle = q; g.fillRect(i * 16, 0, 16, h); }
    g.fillStyle = '#b5b5b5'; g.fillRect(0, 0, w, 7); g.fillRect(0, h - 9, w, 9); g.fillRect(0, 0, 8, h); g.fillRect(w - 8, 0, 8, h);
  });
  const groundTex = (base, tones, n = 9000) => paint(512, 512, (g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h); speckle(g, w, h, n, tones, 3); for (let i = 0; i < 26; i++) { const x = rnd(w), y = rnd(h), r = rnd(30, 120), q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, tones[i % tones.length]); q.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = q; g.fillRect(0, 0, w, h); } });

  const own = (fn) => { const s = seed, v = fn(); seed = s; return v; }; // textures do not disturb the layout
  const pair = (w, h, draw) => paint(w, h, draw, { data: true });
  const grit = own(() => pair(512, 512, (g, w, h) => { g.fillStyle = '#808080'; g.fillRect(0, 0, w, h); speckle(g, w, h, 26000, ['rgba(255,255,255,.22)', 'rgba(0,0,0,.24)', 'rgba(255,255,255,.1)'], 3); speckle(g, w, h, 700, ['rgba(0,0,0,.3)', 'rgba(255,255,255,.25)'], 9); }));
  /* rough: green channel is roughness. wet > 0 paints smooth damp patches, and the same patches darken the colour map */
  const surface = (base, tones, wet = 0, joint = 0) => own(() => {
    const spots = []; for (let i = 0; i < wet; i++) { const x = rnd(512), y = rnd(512), k = rnd(20, 62); for (let j = 0; j < 5; j++) spots.push([x + rnd(-k, k), y + rnd(-k, k) * .5, k * rnd(.4, 1)]); }
    const wrap = (g, fn) => spots.forEach(([x, y, k]) => { for (const dx of [-512, 0, 512]) for (const dy of [-512, 0, 512]) if (x + dx + k > 0 && x + dx - k < 512 && y + dy + k > 0 && y + dy - k < 512) fn(g, x + dx, y + dy, k); });
    const blob = (c0, c1) => (g, x, y, k) => { const q = g.createRadialGradient(x, y, k * .35, x, y, k); q.addColorStop(0, c0); q.addColorStop(1, c1); g.fillStyle = q; g.fillRect(x - k, y - k, k * 2, k * 2); };
    const map = groundTex(base, tones), g = map.image.getContext('2d'); wrap(g, blob('rgba(22,24,28,.17)', 'rgba(22,24,28,0)')); if (joint) { g.fillStyle = 'rgba(40,36,30,.45)'; g.fillRect(0, 0, 512, 3); g.fillRect(0, 256, 512, 3); g.fillRect(0, 0, 3, 512); } map.needsUpdate = true;
    const rough = pair(512, 512, (c, w, h) => { c.fillStyle = '#e6e6e6'; c.fillRect(0, 0, w, h); for (let i = 0; i < 40; i++) blob(i % 2 ? 'rgba(150,150,150,.4)' : 'rgba(255,255,255,.4)', 'rgba(200,200,200,0)')(c, rnd(w), rnd(h), rnd(30, 110)); wrap(c, blob('rgba(18,18,18,.96)', 'rgba(120,120,120,0)')); });
    return { map, rough };
  });
  const paintRough = own(() => pair(512, 512, (g, w, h) => { g.fillStyle = '#7a7a7a'; g.fillRect(0, 0, w, h); for (let i = 0; i < 50; i++) { const x = rnd(w), y = rnd(h), k = rnd(30, 120), q = g.createRadialGradient(x, y, 0, x, y, k); q.addColorStop(0, i % 3 ? 'rgba(200,200,200,.35)' : 'rgba(60,60,60,.4)'); q.addColorStop(1, 'rgba(128,128,128,0)'); g.fillStyle = q; g.fillRect(0, 0, w, h); } const q = g.createLinearGradient(0, h * .6, 0, h); q.addColorStop(0, 'rgba(255,255,255,0)'); q.addColorStop(1, 'rgba(255,255,255,.7)'); g.fillStyle = q; g.fillRect(0, 0, w, h); for (let i = 0; i < 60; i++) { g.fillStyle = 'rgba(40,40,40,.35)'; g.fillRect(rnd(w), rnd(h), rnd(10, 70), 1); } }));

  /* ---- shapes */
  const M = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: .7, metalness: 0, ...o });
  const steel = M('#4a4d52', { metalness: .5, roughness: .45 }), dark = M('#17181b', { roughness: .85, bumpMap: grit, bumpScale: .6 }), chrome = M('#c9ced4', { metalness: .9, roughness: .22 });
  const orangeM = M('#ffffff', { map: plainTex, roughness: .95, roughnessMap: paintRough, metalness: .12, bumpMap: grit, bumpScale: .25 }), orangeEdge = M(ORANGE, { roughness: .5, metalness: .15 });
  const add = (parent, geo, mat, x = 0, y = 0, z = 0, shadow = true) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = shadow; m.receiveShadow = true; parent.add(m); return m; };
  const box = (parent, w, h, d, mat, x, y, z, sh) => add(parent, new THREE.BoxGeometry(w, h, d), mat, x, y, z, sh);
  const soft = (parent, w, h, d, r, mat, x, y, z) => add(parent, new RoundedBoxGeometry(w, h, d, 3, r), mat, x, y, z);
  const beam = (parent, a, b, t, mat) => { const m = box(parent, t, a.distanceTo(b), t, mat, ...a.clone().add(b).multiplyScalar(.5).toArray()); m.quaternion.setFromUnitVectors(V(0, 1, 0), b.clone().sub(a).normalize()); return m; };
  const many = (geo, mat, list, parent = scene, shadow = true) => { // list: [x,y,z, sx,sy,sz, rotY, colour]
    const m = new THREE.InstancedMesh(geo, mat, list.length), o = new THREE.Object3D(), c = new THREE.Color();
    list.forEach((l, i) => { o.position.set(l[0], l[1], l[2]); o.scale.set(l[3] ?? 1, l[4] ?? 1, l[5] ?? 1); o.rotation.y = l[6] ?? 0; o.updateMatrix(); m.setMatrixAt(i, o.matrix); if (l[7]) { c.set(l[7]); const k = i * 12.9898, a = Math.sin(k) * 43758.5453, b = Math.sin(k * 1.7) * 24634.6345, d = Math.sin(k * 2.3) * 9631.77; c.offsetHSL(((a - Math.floor(a)) - .5) * .035, ((b - Math.floor(b)) - .5) * .14, ((d - Math.floor(d)) - .5) * .085); m.setColorAt(i, c); } }); // no two alike
    m.castShadow = shadow; m.receiveShadow = true; m.computeBoundingSphere(); parent.add(m); return m;
  };
  /* folded steel sheet, real ribs: length along x, height along y, ribs pushed toward -z */
  const sheet = (len, h, pitch = .278, depth = .055, mirror = false) => {
    const pos = [], uv = [], n = Math.round(len / pitch), w = len / n, pts = [];
    for (let i = 0; i < n; i++) { const x = -len / 2 + i * w; pts.push([x, 0], [x + w * .28, 0], [x + w * .5, -depth], [x + w * .78, -depth]); } pts.push([len / 2, 0]);
    for (let i = 0; i < pts.length - 1; i++) {
      const [x0, z0] = pts[i], [x1, z1] = pts[i + 1], u = (x) => mirror ? .5 - x / len : x / len + .5;
      pos.push(x0, -h / 2, z0, x1, -h / 2, z1, x1, h / 2, z1, x0, -h / 2, z0, x1, h / 2, z1, x0, h / 2, z0);
      uv.push(u(x0), 0, u(x1), 0, u(x1), 1, u(x0), 0, u(x1), 1, u(x0), 1);
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.computeVertexNormals(); return g;
  };

  await pause();
  /* ---- our container */
  const L = 12.19, H = 2.9, W = 2.44, ours = new THREE.Group(); scene.add(ours);
  {
    const sideM = M('#ffffff', { map: sideTex, roughness: .95, roughnessMap: paintRough, metalness: .12, bumpMap: grit, bumpScale: .3, side: THREE.DoubleSide }), inside = M('#ffffff', { map: plainTex, roughness: .6, side: THREE.DoubleSide });
    const s1 = add(ours, sheet(L - .3, H - .3), sideM, 0, 0, W / 2 - .02), s2 = add(ours, sheet(L - .3, H - .3), sideM, 0, 0, -W / 2 + .02); s2.rotation.y = Math.PI;
    for (const z of [-1, 1]) box(ours, L - .3, H - .3, .012, inside, 0, 0, z * (W / 2 - .092)); // lining, so the lettering stays outside
    const f = add(ours, sheet(W - .2, H - .3), inside, L / 2 - .04, 0, 0); f.rotation.y = Math.PI / 2;
    box(ours, L - .1, .05, W - .08, inside, 0, H / 2 - .05, 0); box(ours, L - .1, .14, W - .08, M('#8a6a45'), 0, -H / 2 + .16, 0);
    for (const x of [-1, 1]) for (const z of [-1, 1]) { box(ours, .17, H, .17, orangeEdge, x * (L / 2 - .085), 0, z * (W / 2 - .085)); for (const y of [-1, 1]) box(ours, .2, .13, .2, steel, x * (L / 2 - .09), y * (H / 2 - .06), z * (W / 2 - .09)); }
    for (const y of [-1, 1]) { for (const z of [-1, 1]) box(ours, L - .3, .13, .1, orangeEdge, 0, y * (H / 2 - .065), z * (W / 2 - .05)); for (const x of [-1, 1]) box(ours, .12, .14, W - .3, orangeEdge, x * (L / 2 - .06), y * (H / 2 - .07), 0); }
  }
  const doors = [1, -1].map((s) => {
    const hinge = new THREE.Group(); hinge.position.set(-L / 2 - .01, 0, s * (W / 2 - .06)); ours.add(hinge);
    const w = W / 2 - .07, panel = new THREE.Group(); panel.position.z = -s * w / 2; hinge.add(panel);
    box(panel, .07, H - .28, w, orangeM, 0, 0, 0);
    for (const y of [-.95, -.3, .35, .98]) box(panel, .05, .4, w - .16, orangeEdge, -.045, y, 0);
    for (const z of [-.28, .24]) { const r = add(panel, new THREE.CylinderGeometry(.024, .024, H - .24, 8), chrome, -.12, 0, z); for (const y of [-1.2, -.5, .5, 1.2]) box(panel, .07, .09, .1, steel, -.1, y, z); box(panel, .05, .06, .34, chrome, -.14, -.28, z + .1); }
    return { hinge, s };
  });
  const seal = add(ours, new THREE.CylinderGeometry(.06, .06, .16, 12), M('#fff3d9', { emissive: '#ffcf8a', emissiveIntensity: .25 }), -L / 2 - .2, -.28, .12);

  /* cartons inside, seen when the doors are open */
  const cartonM = M('#ffffff', { map: cartonTex, roughness: .9, bumpMap: grit, bumpScale: .5 }), cs = .565, cartons = [];
  for (let ix = 0; ix < 4; ix++) for (let iz = 0; iz < 4; iz++) for (let iy = 0; iy < 4; iy++) if (!(ix === 0 && iy > 2)) cartons.push([-L / 2 + 2.35 + ix * .6 + rnd(-.02, .02), -H / 2 + .53 + iy * (cs + .01), (iz - 1.5) * .53, 1, 1, 1, rnd(-.03, .03), ['#ffffff', '#f0e2cf', '#e6d3ba'][Math.floor(rnd(3))]]);
  many(new RoundedBoxGeometry(cs, cs, .525, 1, .012), cartonM, cartons, ours);
  const pallet = new THREE.Group(); scene.add(pallet); {
    const l = []; for (let x = 0; x < 2; x++) for (let z = 0; z < 3; z++) for (let y = 0; y < 3; y++) l.push([(x - .5) * .58, .42 + y * (cs + .01), (z - 1) * .58, 1, 1, 1, 0, y % 2 ? '#fff' : '#ecdcc6']);
    many(new RoundedBoxGeometry(cs, cs, cs, 1, .012), cartonM, l, pallet); const wood = M('#b08d5e');
    for (const z of [-.7, 0, .7]) box(pallet, 1.2, .1, .1, wood, 0, .05, z); for (let i = 0; i < 5; i++) box(pallet, .16, .03, 1.7, wood, -.5 + i * .25, .115, 0);
  }

  await pause();
  /* ---- wheels, trailer, tractors */
  const tyre = new THREE.CylinderGeometry(.52, .52, .34, 28), hub = new THREE.CylinderGeometry(.3, .3, .36, 20), nut = new THREE.CylinderGeometry(.11, .16, .42, 10);
  for (const g of [tyre, hub, nut]) g.rotateX(Math.PI / 2);
  const wheels = [], wheel = (g, x, z, rim = chrome) => { const w = new THREE.Group(); add(w, tyre, dark); add(w, hub, rim); add(w, nut, steel); for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; box(w, .07, .07, .39, dark, Math.cos(a) * .21, Math.sin(a) * .21, 0, false); } w.position.set(x, .52, z); g.add(w); wheels.push(w); };
  const tailM = M('#5a0f0a', { emissive: '#ff2a12', emissiveIntensity: .5 });
  const trailer = (g) => {
    for (const z of [-.5, .5]) box(g, 12.4, .26, .16, steel, 0, 1.08, z); for (let i = 0; i < 7; i++) box(g, .14, .16, 2.4, steel, -5.9 + i * 1.97, 1.17, 0);
    for (const x of [-4.9, -3.65, -2.4]) for (const z of [-1, 1]) { wheel(g, x, z * 1.05); box(g, 1.1, .05, .42, dark, x, 1.1, z * 1.05); }
    for (const z of [-.8, .8]) { box(g, .14, .85, .14, steel, 2.3, .65, z); box(g, .34, .06, .3, steel, 2.3, .22, z); }
    box(g, .1, .36, 2.3, steel, -6.15, .75, 0); for (const z of [-.95, .95]) box(g, .06, .15, .42, tailM, -6.22, .8, z); box(g, .03, .16, 1.1, M('#f3f0e8'), -6.21, .8, 0);
    for (const z of [-1.18, 1.18]) box(g, 3.2, .07, .04, chrome, .4, .72, z); // side guard
  };
  const truckArt = paint(1024, 512, (g, w, h) => { // Pakistani truck art: bands, medallions, chevrons
    g.fillStyle = '#0d5c63'; g.fillRect(0, 0, w, h);
    const C = ['#f2b632', '#d8262f', '#fff4dc', '#1a936f', '#e85d9b', '#f47b20'];
    for (let r = 0; r < 4; r++) { const y = r * 128; g.fillStyle = C[(r * 2 + 1) % 6]; g.fillRect(0, y, w, 26); g.fillStyle = C[0]; for (let x = 0; x < w; x += 32) { g.beginPath(); g.moveTo(x, y); g.lineTo(x + 16, y + 26); g.lineTo(x + 32, y); g.fill(); }
      for (let i = 0; i < 8; i++) { const cx = i * 128 + 64, cy = y + 78; for (let ring = 0; ring < 3; ring++) { const R = [40, 27, 14][ring], n = [12, 8, 6][ring]; g.fillStyle = C[(i + r + ring * 2) % 6]; for (let k = 0; k < n; k++) { const a = k / n * 6.283; g.beginPath(); g.ellipse(cx + Math.cos(a) * R * .72, cy + Math.sin(a) * R * .72, R * .34, R * .2, a, 0, 7); g.fill(); } } g.fillStyle = C[(i + 2) % 6]; g.beginPath(); g.arc(cx, cy, 8, 0, 7); g.fill();
        g.fillStyle = C[(i + r + 3) % 6]; g.beginPath(); g.moveTo(cx + 64, cy - 24); g.lineTo(cx + 76, cy); g.lineTo(cx + 64, cy + 24); g.lineTo(cx + 52, cy); g.fill(); } }
  }, { repeat: [1, 1] });
  const glass = new THREE.MeshPhysicalMaterial({ color: '#0d161c', roughness: .04, metalness: 0, ior: 1.5, clearcoat: 1, clearcoatRoughness: .02 }), lampM = M('#fff8e4', { emissive: '#ffe6b0', emissiveIntensity: .6 });
  const tractor = (g, body, art) => {
    const c = new THREE.Group(); c.position.set(7.75, 0, 0); g.add(c);
    box(c, 6.1, .24, .9, steel, -1.35, .86, 0);
    soft(c, 2.15, 2.35, 2.42, .16, body, .55, 2.2, 0); soft(c, 2.0, .62, 2.3, .2, body, .4, 3.62, 0);
    box(c, .06, 1.0, 2.05, glass, 1.62, 2.62, 0); for (const z of [-1, 1]) { box(c, .95, .82, .04, glass, .85, 2.62, z * 1.21); box(c, .04, .5, .26, dark, 1.75, 2.75, z * 1.42); box(c, .9, .5, .3, steel, -1.5, .75, z * .95); box(c, .5, .12, .3, chrome, .1, .72, z * 1.12); }
    box(c, .08, .95, 1.7, dark, 1.6, 1.52, 0); for (let i = 0; i < 4; i++) box(c, .05, .06, 1.6, chrome, 1.65, 1.22 + i * .2, 0);
    soft(c, .4, .5, 2.44, .08, art ? chrome : body, 1.55, .78, 0); for (const z of [-.9, .9]) box(c, .06, .2, .4, lampM, 1.77, .82, z);
    wheel(c, .75, 1.02, art ? M('#d8262f', { metalness: .3 }) : chrome); wheel(c, .75, -1.02); for (const x of [-2.5, -3.75]) for (const z of [-1, 1]) wheel(c, x, z * 1.02);
    if (art) { // the taj: carved crown over the cab, chains under the bumper
      const s = new THREE.Shape(); s.moveTo(-1.45, 0); s.lineTo(-1.6, 1.05); s.quadraticCurveTo(-.8, 1.1, -.62, 1.4); s.quadraticCurveTo(0, 1.95, .62, 1.4); s.quadraticCurveTo(.8, 1.1, 1.6, 1.05); s.lineTo(1.45, 0);
      const taj = new THREE.ExtrudeGeometry(s, { depth: .3, bevelSize: .04, bevelThickness: .04, bevelSegments: 2 }); const u = taj.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) * .16 + .5, u.getY(i) * .3);
      const t = add(c, taj, body, .95, 3.62, 0); t.rotation.y = Math.PI / 2;
      for (let i = 0; i < 15; i++) box(c, .03, .26, .03, chrome, 1.72, .42, -1.05 + i * .15);
    }
  };
  const truckA = new THREE.Group(), truckB = new THREE.Group(); scene.add(truckA, truckB);
  trailer(truckA); tractor(truckA, M('#e9edf0', { roughness: .3, metalness: .1 }), false);
  trailer(truckB); tractor(truckB, M('#ffffff', { map: truckArt, roughness: .42 }), true); truckB.position.x = X2;
  /* small lorry art strip down the Karachi trailer */
  for (const z of [-1.21, 1.21]) { const m = box(truckB, 11.6, .2, .03, M('#fff', { map: truckArt.clone() }), 0, 1.16, z); m.material.map.repeat.set(3, .25); m.material.map.needsUpdate = true; }

  /* ---- forklift */
  const lift = new THREE.Group(); scene.add(lift); {
    const b = M('#e8e4da', { roughness: .4 }); soft(lift, 1.7, .75, 1.15, .1, b, -1.5, .75, 0); soft(lift, .6, .85, 1.15, .14, dark, -2.2, .85, 0);
    for (const x of [-2.05, -.95]) for (const z of [-.5, .5]) { const w = add(lift, tyre, dark, x, .3, z); w.scale.set(.58, .58, .7); }
    for (const z of [-.45, .45]) { box(lift, .1, 3.2, .1, steel, -.5, 1.75, z); beam(lift, V(-1.0, 1.1, z), V(-1.15, 2.35, z), .07, dark); beam(lift, V(-2.2, 1.2, z), V(-1.95, 2.35, z), .07, dark); }
    box(lift, 1.1, .07, 1.1, dark, -1.55, 2.38, 0); box(lift, .5, .1, .5, dark, -1.6, 1.18, 0); box(lift, .12, .55, .5, dark, -1.85, 1.5, 0);
    const man = M('#2f4a6b'); soft(lift, .32, .6, .42, .1, man, -1.6, 1.55, 0); add(lift, new THREE.SphereGeometry(.14, 16, 12), M('#b98a68'), -1.56, 1.98, 0); add(lift, new THREE.SphereGeometry(.155, 16, 8, 0, 7, 0, 1.6), M('#f4f1ea'), -1.56, 2.0, 0);
  }
  const forks = new THREE.Group(); lift.add(forks); for (const z of [-.3, .3]) box(forks, 1.2, .06, .12, steel, .15, 0, z); box(forks, .08, .5, 1, steel, -.42, .2, 0);

  await pause();
  /* ---- cranes */
  const ropes = [], cranes = [[X1, '#38536e'], [X2, '#4d625f']].map(([x, col]) => {
    const g = new THREE.Group(), m = M(col, { roughness: .55, metalness: .2 }), cab = M('#eef0ee'); g.position.x = x; scene.add(g);
    for (const lx of [-13, 13]) { for (const z of [-17.5, 36]) { box(g, 1.1, 32, 1.1, m, lx, 16, z); box(g, 2.6, 1.3, 1.6, dark, lx, .65, z); } box(g, .9, 1.2, 54, m, lx, 31.6, 9.25); }
    for (const z of [-17.5, 36]) box(g, 26, 1.3, 1, m, 0, 31.6, z); // the land-side legs stand behind the camera, so nothing crosses the box
    for (const lx of [-3.2, 3.2]) { box(g, .8, 1.7, 100, m, lx, 32.6, -12); beam(g, V(lx, 33, -58), V(lx * .6, 47, -17), .28, m); beam(g, V(lx, 33, 34), V(lx * .6, 47, -17), .28, m); beam(g, V(lx * .6, 47, -17), V(lx, 32, -17), .7, m); }
    for (let z = -60; z < 36; z += 8) box(g, 6.4, .4, .4, m, 0, 33.2, z); box(g, 7, 3.4, 7, cab, 0, 35.6, 28);
    const trolley = new THREE.Group(); g.add(trolley); box(trolley, 7.4, 1, 4, steel, 0, 31.2, 0); box(trolley, 2, 2, 2, m, 4.8, 29.8, 1.6); box(trolley, 1.7, .9, .05, glass, 4.8, 29.9, 2.62);
    const sp = new THREE.Group(); g.add(sp); box(sp, 12.1, .32, .5, M('#f0c23a'), 0, .32, 0); box(sp, 3, .7, 1.6, M('#f0c23a'), 0, .75, 0); for (const sx of [-6, 6]) box(sp, .24, .3, 2.44, M('#f0c23a'), sx, .2, 0);
    const rp = [-1.3, 1.3].flatMap((rx) => [-.7, .7].map((z) => { const r = add(g, new THREE.CylinderGeometry(.035, .035, 1, 6), dark, rx, 0, z); r.userData.z = z; return r; }));
    const lamps = []; for (const lx of [-13, 0, 13]) for (const z of [-17.5, 36]) lamps.push([lx, 30.6, z]);
    return { g, x, trolley, sp, rp, lamps };
  });

  await pause();
  /* ---- the ship */
  const ship = new THREE.Group(); ship.position.z = Z_SLOT - 1.35 - 11.7; scene.add(ship);
  const STACK = ['#3e5a6d', '#2f5148', '#8b8e90', '#6e3029', '#2b3f63', '#a9a294', '#4d5a60', '#7a4a3a'];
  const stackGeo = new THREE.BoxGeometry(12.1, 2.86, 2.4), stackM = M('#ffffff', { map: corrTex, bumpMap: corrTex, bumpScale: 5, roughness: .95, roughnessMap: paintRough, metalness: .08 });
  {
    const hull = (l, b, flare) => { const s = new THREE.Shape(), h = b / 2; s.moveTo(-l / 2, -h * .86); s.lineTo(-l / 2 + 8, -h); s.lineTo(l / 2 - 42, -h); s.quadraticCurveTo(l / 2 - 12, -h * .9, l / 2 + flare, 0); s.quadraticCurveTo(l / 2 - 12, h * .9, l / 2 - 42, h); s.lineTo(-l / 2 + 8, h); s.lineTo(-l / 2, h * .86); s.closePath(); return s; };
    const slab = (l, b, f, y, d, mat) => { const g = new THREE.ExtrudeGeometry(hull(l, b, f), { depth: d, bevelEnabled: false, curveSegments: 18 }); g.rotateX(-Math.PI / 2); return add(ship, g, mat, 0, y, 0); };
    const navy = M('#182b45', { roughness: .42, metalness: .2 });
    slab(196, 25.4, 2, -7, 5.4, M('#7a2b22', { roughness: .7 })); slab(198, 26.2, 4, -1.6, 5.6, navy); slab(198.4, 26.4, 4.3, 3.9, .16, M('#e8e6df')); slab(196, 25.6, 3, 4, .9, M('#5d6a6e'));
    const fc = slab(196, 26, 5, 4.2, 2.6, navy); fc.scale.x = 1; { const g = fc.geometry, a = g.attributes.position; for (let i = 0; i < a.count; i++) if (a.getX(i) < 66) a.setX(i, 66); g.computeVertexNormals(); }
    const white = M('#eceae4', { roughness: .5 }); box(ship, 11, 27, 24, white, -62, 18, 0); box(ship, 9, 3, 27.5, white, -61, 32.5, 0); box(ship, .3, 1.5, 26.6, glass, -56.4, 33, 0); box(ship, 7, 9, 8, M('#d8622a'), -76, 27, 0); box(ship, 7.2, 1.6, 8.2, dark, -76, 31, 0);
    for (let y = 8; y < 30; y += 3.2) for (let z = -10; z <= 10; z += 2.5) box(ship, .1, 1, 1.1, M('#ffe2a8', { emissive: '#ffc772', emissiveIntensity: .9 }), -56.45, y, z, false);
    for (const z of [-3, 3]) box(ship, .5, 14, .5, white, 80, 12, z * .1); box(ship, .4, 9, .4, white, -61, 38, 0);
    const l = []; for (let bay = 0; bay < 10; bay++) { const x = -46 + bay * 14 + (bay > 0 ? 0 : 0); if (x > 72) continue; for (let r = 0; r < 9; r++) { const top = r === 0 ? 2 : r < 3 ? 3 : 4 + (Math.floor(rnd(3)) === 0 ? 1 : 0); for (let t = 0; t < top; t++) l.push([x, 6.35 + t * 2.95, 11.7 - r * 2.6, 1, 1, 1, 0, STACK[Math.floor(rnd(STACK.length))]]); } }
    many(stackGeo, stackM, l, ship);
  }
  const SLOT_X = 24; // our bay on deck: x = -46 + 5 * 14

  await pause();
  /* ---- land */
  const land = (x0, x1, z0, z1, y, mat) => { const g = new THREE.PlaneGeometry(x1 - x0, z1 - z0); g.rotateX(-Math.PI / 2); const m = add(scene, g, mat, (x0 + x1) / 2, y, (z0 + z1) / 2, false); return m; };
  const tile = (t, w, d, s) => { const c = t.clone(); c.wrapS = c.wrapT = THREE.RepeatWrapping; c.repeat.set(w / s, d / s); c.needsUpdate = true; return c; };
  const ground = (s, w, d, size, bump = 1) => M('#fff', { map: tile(s.map, w, d, size), roughnessMap: tile(s.rough, w, d, size * 1.7), bumpMap: tile(grit, w, d, size * .45), bumpScale: bump, roughness: 1 });
  const concrete = surface('#a9a59b', ['rgba(60,55,48,.10)', 'rgba(255,250,240,.10)', 'rgba(90,80,70,.07)'], 7, 1), asphalt = surface('#4b4c4f', ['rgba(0,0,0,.18)', 'rgba(255,255,255,.07)', 'rgba(20,20,22,.12)'], 4), field = surface('#7f8f56', ['rgba(60,80,30,.22)', 'rgba(190,190,110,.12)', 'rgba(40,60,25,.18)']), dust = surface('#bda27a', ['rgba(120,90,55,.16)', 'rgba(255,235,195,.14)', 'rgba(90,65,40,.10)']);
  await pause();
  land(-260, 236, -420, 420, -.06, ground(field, 496, 840, 22, 3));
  land(860, 1500, -420, 420, -.06, ground(dust, 640, 840, 26, 3));
  for (const [a, b] of [[236, 345], [768, 860]]) { land(a, b, -20.5, 260, -.06, ground(concrete, b - a, 280, 18)); box(scene, b - a, 9, 1.4, M('#7e7a72', { bumpMap: tile(grit, 90, 9, 6), bumpScale: 3 }), (a + b) / 2, -4.55, -20.6, false); for (let x = a + 6; x < b; x += 12) box(scene, 1.6, 2, .8, dark, x, -1.6, -21.6, false); for (let x = a + 5; x < b; x += 20) { add(scene, new THREE.CylinderGeometry(.35, .45, .8, 12), M('#d9a520'), x, .4, -19.6); } const e = box(scene, b - a, .3, .5, M('#e2b63a'), (a + b) / 2, .1, -20.2); }
  land(-60, 62, -40, 34, -.03, ground(concrete, 122, 74, 18)); land(1012, 1130, -40, 34, -.03, ground(concrete, 118, 74, 18));
  for (const [a, b] of [[-260, 345], [768, 1500]]) {
    land(a, b, -5.6, 5.6, 0, ground(asphalt, b - a, 11, 11, 1.6)); for (const z of [-5, 5]) land(a, b, z - .08, z + .08, .012, M('#e9e6dc'));
    const l = []; for (let x = a; x < b; x += 9) l.push([x, .014, -2.6]); many(new THREE.BoxGeometry(3.4, .01, .14), M('#e9e6dc'), l, scene, false);
  }
  /* hills */
  const noise = (x, z) => Math.sin(x * .021 + 1.3) * Math.cos(z * .027) + .5 * Math.sin(x * .047 + z * .031) + .25 * Math.sin(x * .11 - z * .07);
  const hills = (x0, x1, amp, near, col) => { const g = new THREE.PlaneGeometry(x1 - x0, 840, 130, 130); g.rotateX(-Math.PI / 2); const a = g.attributes.position, cx = (x0 + x1) / 2; for (let i = 0; i < a.count; i++) { const x = a.getX(i) + cx, z = a.getZ(i), far = range(Math.abs(z), near, near + 150), edge = ss(x, x0, x0 + 70) * (1 - ss(x, x1 - 70, x1)); a.setY(i, -1.5 + smooth(far) * edge * amp * (1 + .55 * noise(x, z))); } g.computeVertexNormals(); add(scene, g, M(col, { roughness: 1 }), cx, 0, 0, false); };
  hills(-260, 244, 40, 92, '#5f7a4a'); hills(870, 1500, 17, 150, '#a98f6c');

  await pause();
  /* trees, tea rows, lamp posts */
  const leaf = mergeGeometries([[0, 0, 0, 1.5], [.9, -.5, .4, 1.05], [-.8, -.4, -.5, 1.1], [.1, .9, -.2, 1]].map(([x, y, z, r]) => new THREE.IcosahedronGeometry(r, matchMedia('(max-width:860px)').matches ? 1 : 2).translate(x, y, z)));
  { const a = leaf.attributes.position, q = V(0, 0, 0); for (let i = 0; i < a.count; i++) { q.fromBufferAttribute(a, i); const n = Math.sin(q.x * 7.1 + q.y * 3.3) * Math.sin(q.y * 6.3 + q.z * 4.7) * Math.sin(q.z * 7.7 + q.x * 2.9), k = 1 + n * .16; a.setXYZ(i, q.x * k, q.y * k, q.z * k); } leaf.computeVertexNormals(); } // uneven crowns
  const trunks = [], leaves = [], G = ['#4f6d38', '#5d7a3f', '#6b8646', '#45622f'];
  for (let i = 0; i < 230; i++) { const s = rnd() < .62 ? -1 : 1, x = rnd(-120, 232), z = s < 0 ? -rnd(12, 88) : rnd(40, 90); if (x > -62 && x < 64 && z > -84) continue; const k = rnd(.9, 1.9); trunks.push([x, k * 1.1, z, k, k, k]); leaves.push([x, k * 3.2, z, k, k * rnd(.9, 1.3), k, rnd(6), G[i % 4]]); }
  for (let i = 0; i < 60; i++) { const x = rnd(1000, 1180), z = -rnd(44, 110), k = rnd(.8, 1.4); trunks.push([x, k * 1.1, z, k, k, k]); leaves.push([x, k * 3, z, k * 1.1, k * .8, k * 1.1, rnd(6), ['#6d7a45', '#7c8450'][i % 2]]); }
  many(new THREE.CylinderGeometry(.12, .2, 2.4, 6), M('#5c4633'), trunks); many(leaf, M('#ffffff', { roughness: 1, flatShading: true }), leaves);
  const rows = []; for (let r = 0; r < 13; r++) for (let x = 72; x < 230; x += 5.4) rows.push([x + rnd(.6), .3, 25 + r * 2.4 + (r > 5 ? 200 : 0), 1, 1, 1, 0, G[(r + Math.round(x)) % 3]]), rows.push([x + rnd(.6), .3, -14 - r * 2.5, 1, 1, 1, 0, G[(r + Math.round(x)) % 3]]);
  { const g = new THREE.SphereGeometry(1, 10, 6); g.scale(2.8, .95, .85); many(g, M('#ffffff', { roughness: 1, flatShading: true }), rows); }
  const posts = [], arms = [], heads = []; for (const [a, b] of [[240, 344], [832, 1300]]) for (let x = a; x < b; x += 30) { if (Math.abs(x - X1) < 14 || Math.abs(x - X2) < 14) continue; posts.push([x, 4.6, -8]); arms.push([x, 9.1, -6.9]); heads.push([x, 9.05, -5.9]); }
  many(new THREE.CylinderGeometry(.08, .13, 9.2, 8), M('#9ba0a3', { metalness: .4 }), posts); many(new THREE.BoxGeometry(.08, .08, 2.4), M('#9ba0a3'), arms);
  const lampOn = M('#fff', { emissive: '#ffcf8f', emissiveIntensity: 1 }); many(new THREE.BoxGeometry(.3, .1, .8), lampOn, heads, scene, false);

  /* scattered small things: grass and pebbles gather along the road edge, dry tufts and grit in Karachi, weeds by the quay wall */
  own(() => {
    const blade = (() => { const pos = [], n = 7; for (let i = 0; i < n; i++) { const a = i / n * 6.28 + .4, lean = .1 + (i % 3) * .07, w = .028, h = .26 + (i % 4) * .07, x = Math.cos(a) * .07, z = Math.sin(a) * .07, dx = Math.cos(a + 1.57) * w, dz = Math.sin(a + 1.57) * w; pos.push(x - dx, 0, z - dz, x + dx, 0, z + dz, x + Math.cos(a) * lean, h, z + Math.sin(a) * lean); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(pos.map((_, i) => i % 3 === 1 ? 1 : 0), 3)); return g; })();
    const near = () => { const k = rnd(); return k * k; }, lite = matchMedia('(max-width:860px)').matches ? .5 : 1, tufts = [], dry = [], stones = [];
    const clump = (list, n, cx, cz, r, cols, s) => { for (let i = 0; i < n; i++) { const a = rnd(6.28), d = r * Math.sqrt(rnd()), k = s * rnd(.6, 1.5); list.push([cx + Math.cos(a) * d * 2, -.05, cz + Math.sin(a) * d, k, k * rnd(.7, 1.4), k, rnd(6), cols[Math.floor(rnd(cols.length))]]); } };
    const GR = ['#7d9443', '#93a552', '#66803a', '#a8ac5e'], DR = ['#b39a5c', '#9c8a50', '#c4ab70'], ST = ['#8f897d', '#a9a294', '#716b61', '#b8ae9c'];
    for (let i = 0; i < 420 * lite; i++) { const side = rnd() < .55 ? 1 : -1; clump(tufts, 9, rnd(64, 234), side * (6.1 + near() * 12), .7, GR, 1.15); }
    for (let i = 0; i < 90 * lite; i++) clump(dry, 6, rnd(862, 1010), (rnd() < .5 ? 1 : -1) * (6.2 + near() * 9), .6, DR, 1);
    for (let i = 0; i < 50 * lite; i++) clump(dry, 5, rnd(1132, 1230), (rnd() < .5 ? 1 : -1) * (6.2 + near() * 9), .6, DR, 1);
    for (const [a, b] of [[240, 344], [770, 858]]) for (let i = 0; i < 26; i++) clump(tufts, 4, rnd(a, b), -19.2, .22, GR, .7);
    const strew = (n, x0, x1, s) => { for (let i = 0; i < n * lite; i++) { const k = s * rnd(.5, 1.6); stones.push([rnd(x0, x1), -.02, (rnd() < .5 ? 1 : -1) * (5.5 + near() * 4), k, k * rnd(.5, .9), k * rnd(.7, 1.2), rnd(6), ST[Math.floor(rnd(4))]]); } };
    strew(700, -26, 236, .085); strew(260, 240, 344, .06); strew(260, 770, 858, .06); strew(900, 862, 1200, .1);
    const gm = M('#ffffff', { roughness: .95, side: THREE.DoubleSide }); many(blade, gm, tufts); many(blade, gm, dry); many(new THREE.DodecahedronGeometry(1, 0), M('#ffffff', { roughness: .95, flatShading: true }), stones, scene, false);
  });

  /* road signs over the lane */
  const sign = (x, big, small, col, backBig, backSmall) => {
    const g = new THREE.Group(); g.position.x = x; scene.add(g); box(g, .34, 8.6, .34, steel, 0, 4.3, -8.4); for (const y of [7.2, 8.4]) box(g, .22, .22, 12, steel, 0, y, -2.5);
    const face = (big, small) => paint(1024, 400, (c, w, h) => { c.fillStyle = col; c.fillRect(0, 0, w, h); c.strokeStyle = '#fff'; c.lineWidth = 9; c.beginPath(); c.roundRect(16, 16, w - 32, h - 32, 26); c.stroke(); c.fillStyle = '#fff'; c.textAlign = 'center'; c.font = '700 150px Inter, "Noto Sans CJK SC", "PingFang SC", "Microsoft YaHei", "Noto Nastaliq Urdu", "Geeza Pro", Arial'; c.fillText(big, w / 2, 190); c.font = '700 96px Inter, Arial'; c.fillText(small, w / 2, 322); });
    const f = add(g, new THREE.PlaneGeometry(8.6, 3.36), M('#fff', { map: face(big, small), roughness: .5 }), -.2, 7.8, -.6); f.rotation.y = -Math.PI / 2; const b = add(g, new THREE.PlaneGeometry(8.6, 3.36), M('#fff', { map: face(backBig, backSmall), roughness: .5 }), .2, 7.8, -.6); b.rotation.y = Math.PI / 2;
  };
  sign(208, '宁波港', 'Ningbo Port', '#1f6a4a', '义乌', 'Yiwu'); sign(905, 'Your Port', 'Container Terminal', '#1f5e86', 'Your Port', 'Container Terminal');

  /* sheds and yards */
  const shed = (x, z, w, d, h, wall, text, tcol) => {
    const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g); box(g, w, h, d, M(wall, { roughness: .92, bumpMap: tile(grit, w, h, 5), bumpScale: 1.4 }), 0, h / 2, 0); box(g, w + 1, .5, d + 1.4, M('#6d7479', { metalness: .3 }), 0, h + .2, 0);
    for (let i = 0; i < Math.floor(w / 9); i++) { const dx = -w / 2 + 5 + i * 9; box(g, 4.4, 4.2, .2, M('#70787d', { map: tile(corrTex, 1, 1, 1) }), dx, 2.1, d / 2 + .06); box(g, 5.6, .22, 2.2, M('#8a9197'), dx, 4.8, d / 2 + 1); }
    const t = paint(1024, 160, (c, cw, ch) => { c.clearRect(0, 0, cw, ch); c.fillStyle = tcol; c.textBaseline = 'middle'; c.font = '700 112px Inter, "Noto Sans CJK SC", "PingFang SC", "Microsoft YaHei", Arial'; c.fillText(text, 6, 86); });
    add(g, new THREE.PlaneGeometry(22, 3.44), new THREE.MeshStandardMaterial({ map: t, transparent: true, roughness: .8 }), -w / 2 + 13, h - 1.9, d / 2 + .1, false);
  };
  shed(76, -56, 84, 24, 9, '#d9d4c8', '义乌 Yiwu', '#26323a'); shed(1086, -58, 70, 22, 8.4, '#e2d3b8', 'Your warehouse', '#5a3a22');
  const yard = []; // boxes stacked behind both quays, and a few in each yard
  for (const cx of [X1, X2]) for (let bx = -5; bx <= 5; bx++) for (let r = 0; r < 6; r++) { if (cx === X1 ? bx > 1 : bx < -1) continue; const x = cx + bx * 13.4 + (bx >= 0 ? 6 : -6); for (let t = 0; t < 1 + Math.floor(rnd(4)); t++) yard.push([x, 1.45 + t * 2.92, 46 + r * 2.8, 1, 1, 1, 0, STACK[Math.floor(rnd(8))]]); }
  for (const [x, z, n] of [[30, -27, 2], [44, -27, 1], [1096, -28, 2], [-30, -30, 2], [1030, -30, 1]]) for (let t = 0; t < n; t++) yard.push([x, 1.45 + t * 2.92, z, 1, 1, 1, 0, STACK[Math.floor(rnd(8))]]);
  many(stackGeo, stackM, yard);

  /* Karachi: blocks with lit windows, one tall round tower, a mosque */
  const winTex = paint(256, 512, (g, w, h) => { g.fillStyle = '#d8c6a6'; g.fillRect(0, 0, w, h); for (let y = 0; y < 16; y++) for (let x = 0; x < 6; x++) { g.fillStyle = ['#6b6a66', '#565f66', '#7d7467'][Math.floor(rnd(3))]; g.fillRect(x * 42 + 10, y * 32 + 8, 24, 17); g.fillStyle = 'rgba(60,40,20,.25)'; g.fillRect(x * 42 + 8, y * 32 + 26, 30, 3); } speckle(g, w, h, 600, ['rgba(90,60,30,.12)'], 6); });
  const litTex = own(() => paint(256, 512, (g, w, h) => { g.fillStyle = '#000'; g.fillRect(0, 0, w, h); for (let y = 0; y < 16; y++) for (let x = 0; x < 6; x++) if (rnd() < .34) { g.fillStyle = ['#ffcf87', '#ffb45e', '#ffe2b0'][Math.floor(rnd(3))]; g.fillRect(x * 42 + 10, y * 32 + 8, 24, 17); } }));
  const cityM = M('#ffffff', { map: winTex, roughness: .9, emissive: '#ffffff', emissiveMap: litTex, emissiveIntensity: 0 });
  const blocks = []; for (let i = 0; i < 150; i++) { const x = rnd(1140, 1420), z = rnd(-240, 130); if (Math.abs(z) < 16) continue; const h = rnd(9, 26) * (rnd() < .12 ? 1.9 : 1); blocks.push([x, h / 2, z, rnd(9, 18), h, rnd(9, 18), 0, ['#ffffff', '#f0dfc4', '#e3d6c6', '#d9c3a4'][i % 4]]); }
  for (let i = 0; i < 40; i++) { const h = rnd(7, 18); blocks.push([rnd(900, 1130), h / 2, -rnd(110, 200), rnd(9, 17), h, rnd(9, 16), 0, ['#ffffff', '#eddcc0'][i % 2]]); }
  many(new THREE.BoxGeometry(1, 1, 1), cityM, blocks, scene, false);
  { const t = add(scene, new THREE.CylinderGeometry(9, 9, 78, 28), M('#e8dcc6', { map: tile(winTex, 5, 3, 1) }), 1250, 39, -96, false); add(scene, new THREE.CylinderGeometry(10, 10, 3, 28), M('#cfc2aa'), 1250, 79, -96, false);
    const w = M('#f4efe4', { roughness: .5 }), g = new THREE.Group(); g.position.set(1136, 0, -52); scene.add(g); box(g, 22, 8, 20, w, 0, 4, 0); add(g, new THREE.SphereGeometry(7, 28, 18, 0, 7, 0, 1.75), M('#3f7f74', { roughness: .4 }), 0, 9, 0); for (const x of [-12, 12]) { add(g, new THREE.CylinderGeometry(1, 1.3, 26, 12), w, x, 13, 11); add(g, new THREE.CylinderGeometry(1.8, 1.8, .6, 12), w, x, 21, 11); add(g, new THREE.ConeGeometry(1.4, 4, 12), M('#3f7f74'), x, 28, 11); } }

  await pause();
  /* ---- sky */
  const skyU = { top: { value: new THREE.Color() }, hor: { value: new THREE.Color() }, sun: { value: new THREE.Color() }, dir: { value: V(0, 1, 0) }, stars: { value: 0 }, uT: T };
  const NOISE = `float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
  float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
  float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.03+7.1;a*=.5;}return s;}`;
  const sky = new THREE.Mesh(new THREE.SphereGeometry(1900, 40, 24), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false, uniforms: skyU,
    vertexShader: 'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `varying vec3 d;uniform vec3 top,hor,sun,dir;uniform float stars,uT;${NOISE}
    void main(){vec3 n=normalize(d);float y=max(n.y,0.);vec3 c=mix(hor,top,1.-exp(-y*4.2));
    float s=max(dot(n,normalize(dir)),0.);c+=sun*(pow(s,900.)*1.6+pow(s,24.)*.16+pow(s,5.)*.06);
    if(n.y>.015){vec2 q=n.xz/(n.y+.12);float f=smoothstep(.5,.82,fbm(q*1.15+vec2(uT*.004,0.)));c=mix(c,mix(hor,sun,.35)*1.02,f*.42*smoothstep(.015,.16,n.y)*(1.-stars*.75));
    vec2 g=n.xz/(n.y+.35)*150.;float r=h21(floor(g));float st=step(.9925,r)*smoothstep(.42,.0,length(fract(g)-.5));c+=st*stars*vec3(.8,.88,1.)*(.4+.6*h21(floor(g)+3.))*smoothstep(.05,.3,n.y);}
    gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
    }`,
  })); sky.renderOrder = -1; sky.frustumCulled = false; scene.add(sky);

  /* ---- sea */
  const seaU = { ...skyU, shipPos: { value: new THREE.Vector2() }, speed: { value: 0 }, fogFar: { value: 400 }, deep: { value: new THREE.Color() } };
  const sea = new THREE.Mesh(new THREE.PlaneGeometry(3600, 3600).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({
    uniforms: seaU, vertexShader: 'varying vec3 w;void main(){vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}',
    fragmentShader: `varying vec3 w;uniform vec3 top,hor,sun,dir,deep;uniform float uT,speed,fogFar;uniform vec2 shipPos;${NOISE}
    float hgt(vec2 p){float t=uT;return .55*vn(p*.075+vec2(t*.16,t*.07))+.3*vn(p*.21-vec2(t*.22,-t*.12))+.14*vn(p*.62+vec2(-t*.35,t*.4))+.05*vn(p*1.9+vec2(t*.8,t*.5));}
    void main(){vec3 v=w-cameraPosition;float dist=length(v);v/=dist;float e=.12+dist*.004,k=6.2/(1.+dist*.011);
    float a=hgt(w.xz);vec3 n=normalize(vec3((a-hgt(w.xz+vec2(e,0.)))/e*k*.24,1.,(a-hgt(w.xz+vec2(0.,e)))/e*k*.24));
    vec3 r=reflect(v,n);r.y=abs(r.y);float f=.02+.98*pow(1.-max(dot(-v,n),0.),5.);
    float body=clamp((abs(w.z-shipPos.y)-13.)/26.,0.,1.);vec3 thin=mix(deep*1.9+vec3(.0,.035,.035),deep,smoothstep(0.,1.,body));vec3 c=mix(thin*(.75+.6*a),mix(hor,top,1.-exp(-r.y*3.2)),clamp(f*1.1,0.,.92));
    float s=max(dot(r,normalize(dir)),0.);c+=sun*(pow(s,420.)*2.4+pow(s,40.)*.22);
    vec2 q=w.xz-shipPos;float along=-(q.x-98.),side=abs(q.y);float wid=13.+along*.16;float band=smoothstep(5.,0.,abs(side-wid))*step(0.,along)*exp(-along*.006);
    float hullw=(q.x>58.)?13.2*sqrt(max(0.,1.-pow((q.x-58.)/44.,2.))):13.2;float skirt=smoothstep(2.6,.2,side-hullw)*step(-99.,q.x)*step(q.x,103.);
    float tail=smoothstep(13.,2.,side)*step(q.x,-97.)*exp((q.x+97.)*.012);float foam=(band*.7+tail)*speed+skirt*(.25+.75*speed);
    float quay=smoothstep(1.6,.1,abs(w.z+21.4))*(step(236.,w.x)*step(w.x,345.)+step(768.,w.x)*step(w.x,860.));foam+=quay*.6;
    foam*=smoothstep(.38,.7,vn(w.xz*.55+uT*.4)*.6+vn(w.xz*1.7-uT*.5)*.5);c=mix(c,mix(hor,vec3(1.),.45)*.95,clamp(foam,0.,.85));
    c=mix(c,hor,smoothstep(80.,fogFar*1.5,dist));gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
    }`,
  })); sea.position.y = -3.6; sea.frustumCulled = false; scene.add(sea);

  await pause();
  /* ---- lights */
  const sun = new THREE.DirectionalLight('#fff', 3); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -.0004; sun.shadow.normalBias = .05; sun.shadow.radius = 5; Object.assign(sun.shadow.camera, { left: -34, right: 34, top: 34, bottom: -34, near: 1, far: 190 }); scene.add(sun, sun.target);
  const rim = new THREE.DirectionalLight('#fff', 1); scene.add(rim, rim.target);
  const flood = new THREE.SpotLight('#ffe9cc', 0, 60, .62, .8, 1.3), beamL = new THREE.SpotLight('#fff0cf', 0, 70, .5, .9, 1.2); scene.add(flood, flood.target, beamL, beamL.target);
  const hemi = new THREE.HemisphereLight('#fff', '#888', 1); scene.add(hemi);
  const work = new THREE.PointLight('#ffc98c', 0, 90, 1.5), work2 = new THREE.PointLight('#ffd9a8', 0, 120, 1.4); scene.add(work, work2);
  /* reflections come from the sky as it is at this moment, redrawn now and then as the hour changes */
  const mirror = new THREE.Scene(), pm = new THREE.PMREMGenerator(gl), floorM = new THREE.MeshBasicMaterial({ color: '#777', fog: false }); let envRT = null, envAt = -1;
  { const s = new THREE.Mesh(new THREE.SphereGeometry(50, 32, 20), sky.material); mirror.add(s); const d = new THREE.Mesh(new THREE.CircleGeometry(49, 32).rotateX(-Math.PI / 2), floorM); d.position.y = -2; mirror.add(d); }
  const reflect = (p) => { if (Math.abs(p - envAt) < .02) return; envAt = p; const st = skyU.stars.value; skyU.stars.value = 0; floorM.color.copy(hemi.groundColor).multiplyScalar(.8); const old = envRT; envRT = pm.fromScene(mirror, .015, .1, 100); scene.environment = envRT.texture; old?.dispose(); skyU.stars.value = st; };
  const glowTex = paint(128, 128, (g) => { const q = g.createRadialGradient(64, 64, 0, 64, 64, 64); q.addColorStop(0, 'rgba(255,225,170,1)'); q.addColorStop(.18, 'rgba(255,200,125,.5)'); q.addColorStop(1, 'rgba(255,180,90,0)'); g.fillStyle = q; g.fillRect(0, 0, 128, 128); });
  const glowPts = [...heads.map((h) => [h[0], h[1], h[2]]), ...cranes.flatMap((c) => c.lamps.map(([x, y, z]) => [c.x + x, y, z]))];
  const glows = (pts, parent, size) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pts.flat(), 3)); const m = new THREE.PointsMaterial({ map: glowTex, size, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0, fog: false }); parent.add(new THREE.Points(g, m)); return m; };
  const own2 = (t, tail) => glows([[9.62, .82, -.9], [9.62, .82, .9]], t, 2.6), tails = (t) => { const m = glows([[-6.3, .8, -.95], [-6.3, .8, .95]], t, 1.5); m.color.set('#ff5a3c'); return m; };
  const carM = [own2(truckA), own2(truckB)], tailGl = [tails(truckA), tails(truckB)];
  const glowM = [glows(glowPts, scene, 5.5), glows([[-55, 29.6, -13], [-55, 29.6, 13], [-55, 21, 0], [80, 19.4, 0], [-61, 42.6, 0], [94, 8, 0]], ship, 9)];

  /* ---- funnel smoke: a real volume, stepped through along each line of sight. Thick at the funnel, thinner as it drifts aft */
  const smokeU = { uT: T, tint: { value: new THREE.Color() }, on: { value: 0 } };
  { const m = new THREE.Mesh(new THREE.BoxGeometry(84, 34, 26), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.BackSide, uniforms: smokeU,
      vertexShader: 'varying vec3 q;varying vec3 eye;void main(){q=position;eye=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `varying vec3 q;varying vec3 eye;uniform float uT,on;uniform vec3 tint;${NOISE}
      void main(){vec3 d=normalize(q-eye),h=vec3(42.,17.,13.),a=(-h-eye)/d,b=(h-eye)/d,n=min(a,b);float t0=max(max(max(n.x,n.y),n.z),0.),t1=length(q-eye),st=(t1-t0)/22.,o=0.,j=h21(gl_FragCoord.xy);
      for(int i=0;i<22;i++){vec3 p=eye+d*(t0+st*(float(i)+j));float s=(38.-p.x)/76.;if(s<0.||s>1.)continue;float r=1.6+s*9.5;vec2 c=vec2(-13.+18.*sqrt(s),sin(s*5.+uT*.3)*2.*s);
      float k=length(p.yz-c)/r,w=vn(vec2(p.x*.2+uT*1.3,p.y*.24+p.z*.13))*.65+vn(vec2(p.x*.5+uT*2.1,p.z*.4-p.y*.45))*.35;float den=smoothstep(1.,.2,k)*smoothstep(.22,.75,w+.3*(1.-s))*pow(1.-s,1.6);o+=den*st*.11*(1.-o);}
      gl_FragColor=vec4(tint,min(o,.8)*on);}` })); m.position.set(-114, 46.5, 0); m.renderOrder = 3; ship.add(m); }

  /* ---- lens: the box stays sharp, far and very near things soften. Then a light grade, teal in the shadows and amber in the highlights */
  const shot = new THREE.WebGLRenderTarget(4, 4, { type: gl.extensions.has('EXT_color_buffer_float') || gl.extensions.has('EXT_color_buffer_half_float') ? THREE.HalfFloatType : THREE.UnsignedByteType, samples: 4, depthTexture: new THREE.DepthTexture(4, 4) });
  const lensU = { pic: { value: shot.texture }, dep: { value: shot.depthTexture }, px: { value: new THREE.Vector2() }, nf: { value: new THREE.Vector2(cam.near, cam.far) }, focus: { value: 20 }, amount: { value: 1 }, warm: { value: 1 } };
  const lens = new THREE.Scene(), lensCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  lens.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: lensU, vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader: `varying vec2 v;uniform sampler2D pic,dep;uniform vec2 px,nf;uniform float focus,amount,warm;
    float dist(vec2 u){float z=texture2D(dep,u).x*2.-1.;return 2.*nf.x*nf.y/(nf.y+nf.x-z*(nf.y-nf.x));}
    float coc(float d){float far=smoothstep(focus+9.,focus*4.+70.,d),near=smoothstep(focus-8.,focus*.25,d);return d>1500.?0.:max(far*.8,near);}
    void main(){vec3 c=texture2D(pic,v).rgb;float d0=dist(v),c0=coc(d0);
    if(amount>0.&&c0>.02){float R=c0*amount,w=1.;vec3 s=c;for(int i=1;i<=26;i++){float f=float(i),r=sqrt(f/26.)*R,a=f*2.39996;vec2 u=v+vec2(cos(a),sin(a))*r*px;float d=dist(u),k=coc(d)*amount;float ok=(d>=d0-1.||k>=r)?1.:0.;ok*=smoothstep(0.,1.,k+.4);s+=texture2D(pic,u).rgb*ok;w+=ok;}c=s/w;}
    float l=dot(c,vec3(.2126,.7152,.0722)),mx=max(c.r,max(c.g,c.b)),mn=min(c.r,min(c.g,c.b)),keep=1.-smoothstep(.35,.9,(mx-mn)/max(mx,.001))*.75;
    float sh=1.-smoothstep(0.,.22,l),hi=smoothstep(.25,.9,l);c+=keep*(sh*vec3(-.006,.004,.009)+hi*vec3(.035,.008,-.035)*warm);c=mix(vec3(l),c,1.06);
    c=clamp(c,0.,1.);c=mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/255.;gl_FragColor=vec4(c,1.);}` })));

  await pause();
  /* ---- join parts that never move against each other, and share equal materials: far fewer things to draw each frame */
  {
    const live = new Set([lampM, tailM, lampOn, cityM]), loose = new Set([sky, sea, seal, ...cranes.flatMap((c) => c.rp)]), same = new Map();
    const key = (m) => live.has(m) ? m.uuid : [m.type, m.color.getHex(), m.roughness, m.metalness, m.map?.uuid, m.bumpMap?.uuid, m.bumpScale, m.roughnessMap?.uuid, m.emissive.getHex(), m.emissiveIntensity, m.side, m.transparent, m.flatShading].join();
    const groups = []; scene.traverse((o) => { if (o.children.length > 1 && !o.isLight) groups.push(o); });
    for (const g of groups) {
      const sets = new Map();
      for (const o of g.children) { if (!o.isMesh || o.isInstancedMesh || loose.has(o) || o.children.length || !o.material.isMeshStandardMaterial) continue; const k = key(o.material); if (!same.has(k)) same.set(k, o.material); const id = k + o.castShadow; sets.has(id) ? sets.get(id).push(o) : sets.set(id, [o]); }
      for (const list of sets.values()) {
        const mat = same.get(key(list[0].material)); if (list.length === 1) { list[0].material = mat; continue; }
        const parts = list.map((o) => { o.updateMatrix(); const q = (o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone()).applyMatrix4(o.matrix); for (const n of Object.keys(q.attributes)) if (!['position', 'normal', 'uv'].includes(n)) q.deleteAttribute(n); return q; });
        const m = new THREE.Mesh(mergeGeometries(parts), mat); m.castShadow = list[0].castShadow; m.receiveShadow = true; g.remove(...list); g.add(m);
      }
      if (groups.indexOf(g) % 12 === 0) await pause();
    }
  }

  /* ---- size */
  let soft_ = true, W_ = 0, H_ = 0, dpr = Math.min(devicePixelRatio || 1, 1.5), fit = 1;
  const resize = () => {
    const r = canvas.parentElement.getBoundingClientRect(); W_ = Math.round(r.width); H_ = Math.round(r.height);
    gl.setPixelRatio(dpr); gl.setSize(W_, H_, false); shot.setSize(Math.round(W_ * dpr), Math.round(H_ * dpr)); lensU.px.value.set(H_ / W_ / 900, 1 / 900); cam.aspect = W_ / H_;
    const wide = W_ > 860; fit = wide ? clamp(1.62 / cam.aspect, .94, 1.3) : 1.55; // stand further back on a phone
    aim(0);
  };
  const textSide = document.documentElement.dir === 'rtl' ? -1 : 1; // Arabic: text on the right, so the picture slides to the left
  const aim = (p) => { // slide the picture away from the text; the first screen also holds the enquiry bar
    const wide = W_ > 860, t = ss(p, .045, .1);
    cam.setViewOffset(W_, H_, wide ? -W_ * lerp(textSide < 0 ? .13 : .2, .17, t) * textSide : 0, wide ? -H_ * .1 : -H_ * lerp(.27, .17, t), W_, H_);
  };

  /* ---- one frame */
  const cA = new THREE.Color(), cB = new THREE.Color(), mix = (i, j, t, k, out) => out.copy(cA.set(i[k])).lerp(cB.set(j[k]), t);
  const render = (p, time, dry) => { // dry: put everything in place without drawing
    T.value = still ? 4 : time;
    const [x, y, z] = boxAt(p), sail = p > .5 && p < .752, sx = shipX(p), bob = sail && !still ? Math.sin(time * .7) * .22 * ss(p, .5, .56) * (1 - ss(p, .7, .752)) : 0;
    ours.position.set(x, y + bob, z); ship.position.set(sx, bob, ship.position.z); ship.rotation.x = bob * .012;
    truckA.position.x = Math.min(x, X1); truckA.visible = p < .62; truckB.position.x = p > .85 ? x : X2; truckB.visible = p > .6;
    const roll = -(p < .5 ? x : x - X2) / .52; for (const w of wheels) w.rotation.z = roll;
    /* loading */
    const inn = ss(p, .004, .062), out = ss(p, .068, .1), px = lerp(-7.1, -5.05, inn); pallet.position.set(p < .135 ? px : x - 5.05, y - H / 2 + .23, z); pallet.position.y += bob;
    if (p < .135) pallet.position.y = lerp(1.0, Y_TRUCK - H / 2 + .23, ss(p, -.02, .005));
    lift.visible = p < .13; lift.position.x = px - .72 - out * 13; forks.position.y = pallet.position.y - .02 - out * .5;
    const open = p < .5 ? 1 - ss(p, .098, .13) : ss(p, .945, .978); doors.forEach((d) => { d.hinge.rotation.y = -d.s * open * 1.94; }); seal.visible = p > .13 && p < .944;
    /* cranes */
    cranes.forEach((c, i) => {
      const hold = i ? p > .757 && p < .848 : p > .362 && p < .494, a = i ? ss(p, .848, .875) : ss(p, .335, .362), b = i ? ss(p, .725, .757) : ss(p, .494, .52);
      const tz = hold ? z : i ? (p < .8 ? Z_SLOT : 0) : (p < .43 ? 0 : Z_SLOT), base = i ? (p < .8 ? Y_SLOT : Y_TRUCK) : (p < .43 ? Y_TRUCK : Y_SLOT);
      const up = i ? (p < .8 ? 1 - b : a) : (p < .43 ? 1 - a : b), sy = hold ? y + H / 2 : lerp(base + H / 2, 26, up);
      c.trolley.position.z = tz; c.sp.position.set(0, sy, tz); for (const r of c.rp) { r.position.y = (sy + 1 + 31) / 2; r.position.z = tz + r.userData.z; r.scale.y = 30 - sy; }
    });
    /* light */
    let i = 0; while (i < LIGHT.length - 2 && p > LIGHT[i + 1][0]) i++; const a = LIGHT[i], b = LIGHT[i + 1], t = smooth(range(p, a[0], b[0]));
    mix(a, b, t, 1, skyU.top.value); mix(a, b, t, 2, skyU.hor.value); mix(a, b, t, 3, skyU.sun.value); sun.color.copy(skyU.sun.value); sun.intensity = lerp(a[4], b[4], t);
    mix(a, b, t, 5, hemi.color); mix(a, b, t, 6, hemi.groundColor); hemi.intensity = lerp(a[7], b[7], t); const lamp = lerp(a[8], b[8], t); skyU.stars.value = lerp(a[9], b[9], t);
    const far = lerp(a[11], b[11], t); scene.fog.far = far; scene.fog.near = track(MIST, p, (k) => k[1]); scene.fog.color.copy(skyU.hor.value); seaU.fogFar.value = far;
    seaU.deep.value.copy(skyU.top.value).multiplyScalar(.34).lerp(cA.set('#0a2f3a'), .45);
    skyU.dir.value.set(...a[10].map((v, j) => lerp(v, b[10][j], t))).normalize(); scene.environmentIntensity = lerp(.5, .8, lamp); hemi.intensity *= lerp(.5, .72, lamp); sun.intensity *= lerp(1.18, 1, lamp);
    sun.position.set(x, y, z).addScaledVector(skyU.dir.value, 90); sun.target.position.set(x, y, z);
    work.intensity = lamp * 120; work.position.set(x - 5, y + 7, z + 11); work2.intensity = lamp * 100; work2.position.set(x + 24, y + 8, z + 16); lampOn.emissiveIntensity = .15 + lamp * 3; glowM[0].opacity = lamp * .9; glowM[1].opacity = lamp;
    rim.position.set(x + 30, y + 26, z - 60); rim.target.position.set(x, y, z); rim.color.copy(skyU.hor.value); rim.intensity = lerp(1.1, 1.7, lamp);
    flood.intensity = lamp * 150 * (p > .5 && p < .752 ? 0 : 1); flood.position.set(x - 3, 30.5, z + 5); flood.target.position.set(x, y, z);
    const tk = p < .6 ? truckA.position.x : truckB.position.x; beamL.intensity = lamp * 240; beamL.position.set(tk + 9.7, 1, 0); beamL.target.position.set(tk + 26, -.4, 0);
    for (const m of carM) m.opacity = Math.min(1, .12 + lamp); for (const m of tailGl) m.opacity = .15 + lamp * .6; lampM.emissiveIntensity = .7 + lamp * 3; tailM.emissiveIntensity = .5 + lamp * 1.6; cityM.emissiveIntensity = lamp * 1.1 + ss(p, .84, .8) * .0;
    smokeU.on.value = .25 + .75 * ss(p, .5, .56); smokeU.tint.value.copy(skyU.hor.value).lerp(cA.set('#a3abba'), .45).multiplyScalar(1.05); reflect(p);
    seaU.shipPos.value.set(sx, ship.position.z); seaU.speed.value = ss(p, .52, .57) * (1 - ss(p, .7, .745)); sea.position.x = x;
    /* camera */
    const off = track(SHOTS, p, (k) => k[1]), look = track(SHOTS, p, (k) => k[2]), f = lerp(fit, 1, ss(p, .56, .63) * (1 - ss(p, .66, .71)) * .35), br = still ? 0 : 1;
    cam.position.set(x + off[0] * f + Math.sin(time * .31) * .1 * br, Math.max(y + off[1] * (off[1] > 0 ? f : 1) + Math.sin(time * .23) * .06 * br, 1.1), z + off[2] * f);
    cam.lookAt(x + look[0], y + look[1], z + look[2]); cam.fov = track(SHOTS, p, (k) => k[3]); cam.updateProjectionMatrix(); sky.position.copy(cam.position);
    aim(p); if (dry) return; lensU.focus.value = cam.position.distanceTo(ours.position); lensU.amount.value = soft_ ? 5.5 : 0;
    gl.setRenderTarget(shot); gl.render(scene, cam); gl.setRenderTarget(null); gl.render(lens, lensCam);
  };
  resize(); addEventListener('resize', resize);
  /* prepare every material and picture in the background, then draw the first frame. Doing it all in one frame froze the page */
  await pause(); render(where(), 0, true); await pause();
  /* one material at a time, with a breath in between. Browsers that can, compile them side by side while we wait */
  const users = new Map(); scene.traverse((o) => { if (o.material) { const k = o.material.uuid + !!o.isInstancedMesh + !!o.instanceColor + o.receiveShadow; if (!users.has(k)) users.set(k, o); } });
  const seen = new Set(), programs = [];
  for (const o of users.values()) {
    gl.setRenderTarget(shot); gl.compile(o, cam, scene); gl.setRenderTarget(null);
    const g = gl.properties.get(o.material).currentProgram; if (g && !seen.has(g)) { seen.add(g); programs.push(g); await pause(); }
  }
  const side = gl.extensions.has('KHR_parallel_shader_compile'); for (const g of programs) { if (side) for (let n = 0; n < 400 && !g.isReady(); n++) await new Promise((r) => setTimeout(r, 15)); g.getUniforms(); await pause(); }
  const pics = new Set(); scene.traverse((o) => { const m = o.material; if (m?.isMeshStandardMaterial) for (const k of ['map', 'bumpMap', 'roughnessMap', 'emissiveMap']) if (m[k]) pics.add(m[k]); });
  for (const t of pics) { gl.initTexture(t); await pause(); }
  /* warm up in small groups on a tiny picture: every shape and shadow reaches the graphics card, also those further down the route */
  const bits = []; scene.traverse((o) => { if ((o.isMesh || o.isPoints) && o !== seal) { bits.push([o, o.visible, o.frustumCulled]); o.visible = false; o.frustumCulled = false; } });
  shot.setSize(8, 8);
  for (let i = 0; i < bits.length; i += 10) { const set = bits.slice(i, i + 10); for (const [o, v] of set) o.visible = v; render(where(), 0); for (const [o, , c] of set) { o.visible = false; o.frustumCulled = c; } await pause(); }
  for (const [o, v] of bits) o.visible = v;
  shot.setSize(Math.round(W_ * dpr), Math.round(H_ * dpr)); render(where(), 0); await pause();
  /* slow machine: fewer pixels first, then no lens blur. lower() says false when nothing is left to give up */
  const lower = () => { if (dpr > 1.1) dpr = Math.max(1, dpr * .8); else if (soft_) soft_ = false; else if (dpr > .65) dpr *= .85; else return false; resize(); return true; };
  let slow = 0;
  const pace = (ms) => { slow = Math.max(0, slow + (ms > 200 ? 14 : ms > 80 ? 5 : ms > 30 ? 1 : -1)); if (slow <= 40) return true; slow = 0; return lower() || ms < 80; }; // false: too slow to be worth showing
  /* real time for one picture: reading a pixel back makes the graphics card finish first */
  const px = new Uint8Array(4), cost = () => { const t = performance.now(); render(where(), t / 1000); const c = gl.getContext(); c.readPixels(0, 0, 1, 1, c.RGBA, c.UNSIGNED_BYTE, px); return performance.now() - t; };
  return { render, pace, lower, cost, stop: () => { removeEventListener('resize', resize); gl.dispose(); } };
}
