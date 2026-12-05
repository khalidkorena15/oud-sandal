/* Oud Sandal - 3D scenes (Three.js r169, vendored in assets/vendor).
   Loaded lazily by app.js only when WebGL works and the visitor has not asked for reduced motion.
   mountHero(el)   : floating henna sticker that peels to its gold back, gold ring, drifting gold leaves
   mountGlossy(el) : two glossy spheres (Black / Kadi) for the Henna Glossy band
   Both return an unmount() function. */
import * as THREE from 'three';
import { RoomEnvironment } from './vendor/RoomEnvironment.js';

const LOW = (navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 4 || matchMedia('(max-width: 560px)').matches;
const DPR = Math.min(window.devicePixelRatio || 1, LOW ? 1.25 : 1.75);
const GOLD = 0xc99a45;

let envTex = null;
function env(renderer) {
  if (envTex) return envTex;
  const pm = new THREE.PMREMGenerator(renderer);
  envTex = pm.fromScene(new RoomEnvironment(), 0.04).texture;
  pm.dispose();
  return envTex;
}

/* ---------- procedural henna sticker texture (black lace on white sheet) ---------- */
function hennaTexture(size = 1024) {
  const c = document.createElement('canvas'); c.width = c.height = size;
  const g = c.getContext('2d'), s = size / 1024, INK = '#120e0b', PAPER = '#fffdf8';
  g.fillStyle = PAPER; g.fillRect(0, 0, size, size);
  g.lineCap = 'round'; g.lineJoin = 'round';
  const dot = (x, y, r, col = INK) => { g.fillStyle = col; g.beginPath(); g.arc(x * s, y * s, r * s, 0, Math.PI * 2); g.fill(); };
  // leaf with a white centre vein (henna style)
  const leaf = (x, y, len, w, rot, vein = true) => {
    g.save(); g.translate(x * s, y * s); g.rotate(rot); g.scale(s, s);
    g.fillStyle = INK; g.beginPath(); g.moveTo(0, 0);
    g.bezierCurveTo(w, -len * 0.25, w * 0.7, -len * 0.8, 0, -len);
    g.bezierCurveTo(-w * 0.7, -len * 0.8, -w, -len * 0.25, 0, 0); g.fill();
    if (vein) { g.strokeStyle = PAPER; g.lineWidth = Math.max(1.5, w * 0.12); g.beginPath(); g.moveTo(0, -len * 0.12); g.lineTo(0, -len * 0.78); g.stroke(); }
    g.restore();
  };
  const flower = (x, y, R) => {
    for (let i = 0; i < 12; i++) leaf(x, y, R, R * 0.34, (i / 12) * Math.PI * 2);
    g.fillStyle = PAPER; g.beginPath(); g.arc(x * s, y * s, R * 0.42 * s, 0, Math.PI * 2); g.fill();
    for (let i = 0; i < 8; i++) leaf(x, y, R * 0.5, R * 0.2, (i / 8) * Math.PI * 2 + Math.PI / 8, false);
    dot(x, y, R * 0.16, PAPER); dot(x, y, R * 0.09);
    for (let i = 0; i < 18; i++) { const a = (i / 18) * Math.PI * 2; dot(x + Math.cos(a) * R * 1.22, y + Math.sin(a) * R * 1.22, R * 0.045); }
  };
  // diagonal vine band (bottom-left to top-right), like a hand sticker
  const stem = (pts, w) => { g.strokeStyle = INK; g.lineWidth = w * s; g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x * s, y * s) : g.moveTo(x * s, y * s)); g.stroke(); };
  const vine = (x0, y0, x1, y1, amp, n, size0) => {
    const pts = [];
    for (let i = 0; i <= 60; i++) { const t = i / 60, nx = -(y1 - y0), ny = x1 - x0, L = Math.hypot(nx, ny), w = Math.sin(t * Math.PI * 3) * amp;
      pts.push([x0 + (x1 - x0) * t + nx / L * w, y0 + (y1 - y0) * t + ny / L * w]); }
    stem(pts, 12);
    const ang = Math.atan2(y1 - y0, x1 - x0) + Math.PI / 2;
    for (let i = 1; i < n; i++) {
      const p = pts[Math.round((i / n) * 60)], side = i % 2 ? 1 : -1, k = 1 - (i / n) * 0.55;
      leaf(p[0], p[1], size0 * k, size0 * 0.36 * k, ang + side * 1.05);
      leaf(p[0], p[1], size0 * 0.55 * k, size0 * 0.22 * k, ang - side * 0.5, false);
      dot(p[0] + Math.cos(ang + side * 2.2) * 30 * k, p[1] + Math.sin(ang + side * 2.2) * 30 * k, 6 * k);
    }
    return pts;
  };
  const a = vine(512, 512, 900, 124, 26, 8, 110);
  const b = vine(512, 512, 124, 900, 26, 8, 110);
  flower(a[40][0], a[40][1], 52); flower(b[40][0], b[40][1], 52);
  vine(512, 512, 300, 250, 14, 4, 58); vine(512, 512, 724, 774, 14, 4, 58);
  flower(512, 512, 150);
  // dotted trails
  for (let i = 0; i < 26; i++) { const t = i / 26; dot(170 + t * 140, 640 + t * 220, 4.5); dot(714 + t * 140, 160 + t * 220, 4.5); }
  // scalloped border
  g.strokeStyle = INK; g.lineWidth = 4 * s;
  const m = 46, L = 1024 - 2 * m, n = 16;
  for (let side = 0; side < 4; side++) for (let i = 0; i < n; i++) {
    const t0 = i / n, t1 = (i + 1) / n, cx = m + L * (t0 + t1) / 2, r = L / n / 2;
    g.save(); g.translate(512 * s, 512 * s); g.rotate(side * Math.PI / 2); g.translate(-512 * s, -512 * s);
    g.beginPath(); g.arc(cx * s, m * s, r * s, Math.PI, 0); g.stroke(); dot(cx, m - r - 9, 3.5);
    g.restore();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  return tex;
}

/* ---------- shared renderer loop with visibility pausing ---------- */
function makeStage(el, fov = 32) {
  const renderer = new THREE.WebGLRenderer({ antialias: !LOW, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(DPR);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  const canvas = renderer.domElement; canvas.className = 'gl'; canvas.setAttribute('aria-hidden', 'true');
  el.appendChild(canvas);
  const scene = new THREE.Scene(); scene.environment = env(renderer);
  const camera = new THREE.PerspectiveCamera(fov, 1, 0.1, 50);
  const size = () => { const r = canvas.getBoundingClientRect(); renderer.setSize(r.width, r.height, false); camera.aspect = r.width / Math.max(1, r.height); camera.updateProjectionMatrix(); };
  size();
  const ro = new ResizeObserver(size); ro.observe(el);
  let visible = true, raf = 0, tick = null;
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !raf) loop(); }, { threshold: 0.01 });
  io.observe(el);
  const clock = new THREE.Clock();
  function loop() { raf = 0; if (!visible || document.hidden) return; tick && tick(clock.getElapsedTime()); renderer.render(scene, camera); raf = requestAnimationFrame(loop); }
  const onVis = () => { if (!document.hidden && !raf) loop(); };
  document.addEventListener('visibilitychange', onVis);
  return {
    renderer, scene, camera, canvas,
    start(fn) { tick = fn; loop(); },
    dispose() {
      cancelAnimationFrame(raf); raf = 0; visible = false; io.disconnect(); ro.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      scene.traverse(o => { o.geometry?.dispose(); [].concat(o.material || []).forEach(m => { m.map?.dispose(); m.dispose(); }); });
      renderer.dispose(); canvas.remove();
    }
  };
}

/* ---------- pointer / tilt input (mouse on desktop, device tilt on Android) ---------- */
function pointer(target) {
  const p = { x: 0, y: 0, tx: 0, ty: 0 };
  const move = (e) => { const r = target.getBoundingClientRect(); p.tx = ((e.clientX - r.left) / r.width - 0.5) * 2; p.ty = ((e.clientY - r.top) / r.height - 0.5) * 2; };
  const leave = () => { p.tx = 0; p.ty = 0; };
  const tilt = (e) => { if (e.gamma == null) return; p.tx = Math.max(-1, Math.min(1, e.gamma / 30)); p.ty = Math.max(-1, Math.min(1, (e.beta - 45) / 30)); };
  window.addEventListener('pointermove', move, { passive: true });
  target.addEventListener('pointerleave', leave);
  window.addEventListener('deviceorientation', tilt, { passive: true });
  p.step = (k = 0.06) => { p.x += (p.tx - p.x) * k; p.y += (p.ty - p.y) * k; };
  p.off = () => { window.removeEventListener('pointermove', move); target.removeEventListener('pointerleave', leave); window.removeEventListener('deviceorientation', tilt); };
  return p;
}

/* ================= HERO ================= */
export function mountHero(el) {
  const st = makeStage(el, 30);
  const { scene, camera } = st;
  camera.position.set(0, 0, 9.4);

  const key = new THREE.DirectionalLight(0xfff1d6, 2.2); key.position.set(3, 4, 6); scene.add(key);
  scene.add(new THREE.AmbientLight(0xffffff, 0.35));

  const root = new THREE.Group(); scene.add(root);

  // sticker sheet: one deforming geometry, front = henna paper, back = gold
  const W = 3.2, H = 3.2, SEG = LOW ? 40 : 64;
  const geo = new THREE.PlaneGeometry(W, H, SEG, SEG);
  const base = geo.attributes.position.array.slice();
  const paper = hennaTexture(LOW ? 768 : 1024);
  const front = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: paper, emissiveMap: paper, emissive: 0xffffff, emissiveIntensity: 0.3, roughness: 0.92, envMapIntensity: 0.25, metalness: 0, toneMapped: false, side: THREE.FrontSide }));
  const back = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: GOLD, roughness: 0.22, metalness: 1, side: THREE.BackSide }));
  const sheet = new THREE.Group(); sheet.add(front, back); sheet.rotation.set(-0.18, 0.32, -0.12); root.add(sheet);

  // corner curl around a cylinder whose axis runs along the diagonal (bottom-right corner peels)
  const SQ = Math.SQRT1_2, R = 0.42;
  function curl(amount) {
    const p = geo.attributes.position.array;
    const c = (W / 2 + H / 2) * SQ - amount * 2.1; // signed distance of the fold line from the corner
    for (let i = 0; i < p.length; i += 3) {
      const x = base[i], y = base[i + 1];
      const d = (x - y) * SQ - c; // distance past the fold line, toward the corner
      if (d <= 0) { p[i] = x; p[i + 1] = y; p[i + 2] = 0; continue; }
      let along, z;
      if (d <= Math.PI * R) { const a = d / R; along = R * Math.sin(a); z = R * (1 - Math.cos(a)); }
      else { along = -(d - Math.PI * R); z = 2 * R; } // past the half-turn the paper lies back over itself
      const bx = x - d * SQ, by = y + d * SQ; // foot of the fold line
      p[i] = bx + along * SQ; p[i + 1] = by - along * SQ; p[i + 2] = z;
    }
    geo.attributes.position.needsUpdate = true; geo.computeVertexNormals();
  }

  // gold ring
  const ring = new THREE.Mesh(new THREE.TorusGeometry(2.2, 0.032, 24, 220), new THREE.MeshStandardMaterial({ color: GOLD, metalness: 1, roughness: 0.18 }));
  ring.rotation.set(1.18, 0.15, 0); root.add(ring);
  const ring2 = new THREE.Mesh(new THREE.TorusGeometry(2.42, 0.011, 12, 220), ring.material);
  ring2.rotation.set(1.3, -0.25, 0.4); root.add(ring2);

  // drifting gold leaves (instanced)
  const shape = new THREE.Shape(); shape.moveTo(0, 0); shape.quadraticCurveTo(0.16, 0.22, 0, 0.5); shape.quadraticCurveTo(-0.16, 0.22, 0, 0);
  const leafGeo = new THREE.ShapeGeometry(shape, 10); leafGeo.translate(0, -0.25, 0);
  const N = LOW ? 10 : 22;
  const leaves = new THREE.InstancedMesh(leafGeo, new THREE.MeshStandardMaterial({ color: GOLD, metalness: 1, roughness: 0.28, side: THREE.DoubleSide }), N);
  const seeds = Array.from({ length: N }, (_, i) => ({ r: 1.9 + Math.random() * 1.0, a: (i / N) * Math.PI * 2, y: (Math.random() - 0.5) * 3.4, s: 0.35 + Math.random() * 0.55, sp: 0.08 + Math.random() * 0.12, spin: Math.random() * 6 }));
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), v = new THREE.Vector3(), sc = new THREE.Vector3();
  root.add(leaves);

  // sparkles
  let sparks;
  if (!LOW) {
    const n = 160, pos = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { pos[i * 3] = (Math.random() - 0.5) * 8; pos[i * 3 + 1] = (Math.random() - 0.5) * 6; pos[i * 3 + 2] = (Math.random() - 0.5) * 3; }
    const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    sparks = new THREE.Points(pg, new THREE.PointsMaterial({ color: 0xe2c27a, size: 0.035, transparent: true, opacity: 0.8, depthWrite: false }));
    root.add(sparks);
  }

  const ptr = pointer(el);
  st.start((t) => {
    ptr.step();
    root.rotation.y = ptr.x * 0.28; root.rotation.x = ptr.y * 0.18;
    sheet.position.y = Math.sin(t * 0.9) * 0.08;
    sheet.rotation.z = -0.12 + Math.sin(t * 0.5) * 0.04;
    // peel: rest, peel to ~half, hold, settle back (8s cycle)
    const k = (t % 8) / 8, ease = (x) => x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
    const amt = k < 0.15 ? 0.06 : k < 0.45 ? 0.06 + ease((k - 0.15) / 0.3) * 0.5 : k < 0.7 ? 0.56 : k < 0.95 ? 0.56 - ease((k - 0.7) / 0.25) * 0.5 : 0.06;
    curl(amt);
    ring.rotation.z = t * 0.12; ring2.rotation.z = -t * 0.08;
    seeds.forEach((s0, i) => {
      const a = s0.a + t * s0.sp;
      v.set(Math.cos(a) * s0.r, s0.y + Math.sin(t * 0.6 + i) * 0.15, Math.sin(a) * s0.r * 0.55);
      e.set(t * 0.4 + s0.spin, a, Math.sin(t + i) * 0.6); q.setFromEuler(e); sc.setScalar(s0.s);
      leaves.setMatrixAt(i, m4.compose(v, q, sc));
    });
    leaves.instanceMatrix.needsUpdate = true;
    if (sparks) { sparks.rotation.y = t * 0.03; sparks.material.opacity = 0.55 + Math.sin(t * 2) * 0.25; }
  });
  return () => { ptr.off(); st.dispose(); };
}

/* ================= GLOSSY SPHERES ================= */
export function mountGlossy(el) {
  const st = makeStage(el, 28);
  const { scene, camera } = st;
  camera.position.set(0, 0, 6.6);
  scene.add(new THREE.DirectionalLight(0xffffff, 2.4).translateX(3).translateY(4).translateZ(5));
  scene.add(new THREE.DirectionalLight(0xe2c27a, 1.4).translateX(-4).translateY(-1).translateZ(-2));
  scene.add(new THREE.AmbientLight(0xffffff, 0.5));
  const rtl = document.documentElement.dir === 'rtl';
  const make = (color, x) => {
    const m = new THREE.Mesh(new THREE.SphereGeometry(0.82, LOW ? 48 : 96, LOW ? 32 : 64), new THREE.MeshPhysicalMaterial({ color, roughness: 0.12, metalness: 0.1, clearcoat: 1, clearcoatRoughness: 0.04, sheen: 0.6, sheenColor: new THREE.Color(0xe2c27a), envMapIntensity: 1.8 }));
    m.position.x = x; scene.add(m); return m;
  };
  const black = make(0x221d18, rtl ? 1.05 : -1.05), kadi = make(0x8f3b17, rtl ? -1.05 : 1.05);
  const ptr = pointer(el);
  st.start((t) => {
    ptr.step(0.05);
    black.position.y = Math.sin(t * 1.1) * 0.08; kadi.position.y = Math.sin(t * 1.1 + 1.6) * 0.08;
    black.rotation.y = t * 0.3; kadi.rotation.y = -t * 0.3;
    scene.rotation.y = ptr.x * 0.25; scene.rotation.x = ptr.y * 0.15;
    const hw = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z * camera.aspect; // half the visible width
    const r = Math.min(0.82, hw * 0.36); black.scale.setScalar(r / 0.82); kadi.scale.setScalar(r / 0.82);
    black.position.x = (rtl ? 1 : -1) * hw * 0.5; kadi.position.x = (rtl ? -1 : 1) * hw * 0.5;
  });
  return () => { ptr.off(); st.dispose(); };
}
