import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const TAU = Math.PI * 2;
const LOOP = 12;

function roundedRect(w, h, r) {
  const s = new THREE.Shape();
  const x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r);
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h);
  s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  return s;
}

function slab(w, h, r, depth, bevel, color, o = {}) {
  const g = new THREE.ExtrudeGeometry(roundedRect(w, h, r), {
    depth, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel,
    bevelSegments: 8, curveSegments: 28,
  });
  g.translate(0, 0, -depth / 2);
  const m = new THREE.MeshPhysicalMaterial({
    color, roughness: o.roughness ?? 0.35, metalness: 0,
    clearcoat: o.clearcoat ?? 0.7, clearcoatRoughness: 0.2, envMapIntensity: o.env ?? 0.35,
  });
  const mesh = new THREE.Mesh(g, m);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

function glossy(color, rough = 0.25) {
  return new THREE.MeshPhysicalMaterial({
    color, roughness: rough, clearcoat: 0.9, clearcoatRoughness: 0.15, envMapIntensity: 0.4,
  });
}

function buildMascot() {
  const root = new THREE.Group();
  const head = new THREE.Group();
  root.add(head);

  const rim = slab(2.12, 1.62, 0.66, 0.4, 0.14, 0x141414);
  const shell = slab(2.0, 1.5, 0.62, 0.55, 0.12, 0x44505f, { roughness: 0.5, clearcoat: 0.25, env: 0.2 });
  const faceOutline = slab(1.7, 1.22, 0.52, 0.1, 0.05, 0x141414);
  faceOutline.position.z = 0.395;
  const face = slab(1.56, 1.08, 0.48, 0.12, 0.06, 0xf9bb0c, { roughness: 0.55, clearcoat: 0.15, env: 0.12 });
  face.position.z = 0.395;
  head.add(rim, shell, faceOutline, face);

  const eyes = [];
  const pupils = [];
  [-1, 1].forEach((s) => {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.19, 32, 24), glossy(0x141414, 0.2));
    eye.scale.set(1, 1, 0.55);
    eye.position.set(s * 0.5, 0.08, 0.545);
    eye.castShadow = true;
    const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.06, 20, 16), new THREE.MeshStandardMaterial({ color: 0xffd23f, emissive: 0x6b4a00, roughness: 0.4 }));
    pupil.scale.set(1, 1, 0.5);
    pupil.position.set(s * 0.5 + 0.065, 0.15, 0.545 + 0.075);
    head.add(eye, pupil);
    eyes.push(eye);
    pupils.push(pupil);
  });

  const smile = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.034, 16, 48, Math.PI), glossy(0x141414, 0.3));
  smile.rotation.z = Math.PI;
  smile.position.set(0, -0.26, 0.55);
  head.add(smile);

  const antennae = [];
  [-1, 1].forEach((s) => {
    const g = new THREE.Group();
    g.position.set(s * 0.52, 0.76, 0);
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(s * 0.04, 0.3, 0),
      new THREE.Vector3(s * 0.26, 0.5, 0),
      new THREE.Vector3(s * 0.42, 0.78, 0),
    ]);
    const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 40, 0.052, 14, false), glossy(0x141414, 0.3));
    tube.castShadow = true;
    const tipOut = new THREE.Mesh(new THREE.SphereGeometry(0.2, 28, 20), glossy(0x141414, 0.3));
    tipOut.position.set(s * 0.42, 0.8, 0);
    tipOut.scale.z = 0.8;
    const tip = new THREE.Mesh(new THREE.SphereGeometry(0.135, 28, 20), glossy(0xfdc218, 0.25));
    tip.position.set(s * 0.42, 0.8, 0.07);
    tip.scale.z = 0.8;
    tipOut.castShadow = true;
    g.add(tube, tipOut, tip);
    head.add(g);
    antennae.push({ g, s });
  });

  return { root, head, eyes, pupils, antennae };
}

function makeCardTexture(img, color) {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const x = c.getContext('2d');
  x.strokeStyle = color;
  x.lineWidth = 10;
  const r = 44, p = 8, s = 256 - p * 2;
  x.beginPath();
  x.moveTo(p + r, p);
  x.arcTo(p + s, p, p + s, p + s, r);
  x.arcTo(p + s, p + s, p, p + s, r);
  x.arcTo(p, p + s, p, p, r);
  x.arcTo(p, p, p + s, p, r);
  x.closePath();
  x.stroke();
  const is = 150;
  x.drawImage(img, (256 - is) / 2, (256 - is) / 2, is, is);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

export function createBeeScene(canvas, { icons = [], width = 640, height = 600, interactive = false } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(width, height, false);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 1.0;
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

  const camera = new THREE.PerspectiveCamera(30, width / height, 0.1, 100);
  camera.position.set(0, 1.5, 12.5);
  camera.lookAt(0, 0.1, 0);

  scene.add(new THREE.HemisphereLight(0xffffff, 0xffe9b0, 0.55));
  const sun = new THREE.DirectionalLight(0xffffff, 1.35);
  sun.position.set(3.5, 6, 6);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.left = -6; sun.shadow.camera.right = 6;
  sun.shadow.camera.top = 6; sun.shadow.camera.bottom = -6;
  sun.shadow.radius = 6;
  sun.shadow.bias = -0.0005;
  scene.add(sun);

  const ground = new THREE.Mesh(new THREE.PlaneGeometry(16, 16), new THREE.ShadowMaterial({ opacity: 0.16 }));
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -2.0;
  ground.receiveShadow = true;
  scene.add(ground);

  const mascot = buildMascot();
  mascot.root.scale.setScalar(1.3);
  scene.add(mascot.root);

  const cards = icons.map((ic, i) => {
    const g = new THREE.Group();
    const body = slab(0.88, 0.88, 0.22, 0.06, 0.04, 0xffffff, { roughness: 0.5, clearcoat: 0.3, env: 0.3 });
    body.castShadow = false;
    g.add(body);
    const face = new THREE.Mesh(
      new THREE.PlaneGeometry(0.96, 0.96),
      new THREE.MeshBasicMaterial({ transparent: true, toneMapped: false }),
    );
    face.position.z = 0.075;
    g.add(face);
    scene.add(g);
    return { g, face, i, color: ic.color };
  });

  const hexes = [
    [-3.0, 1.9, -1.0, 1], [3.2, 1.5, -0.6, 2], [-2.7, -1.0, 1.4, 1],
    [3.0, -1.0, 1.2, 2], [0.7, 2.8, -1.6, 1], [-0.9, -1.8, 2.2, 2],
  ].map(([x, y, z, k], i) => {
    const m = new THREE.Mesh(
      new THREE.CylinderGeometry(0.26, 0.26, 0.12, 6),
      glossy(i % 2 ? 0xfdc218 : 0xffe49a, 0.35),
    );
    m.position.set(x, y, z);
    scene.add(m);
    return { m, x, y, z, k, i };
  });

  const ready = Promise.all(icons.map((ic, i) => new Promise((res) => {
    const img = new Image();
    img.onload = () => {
      cards[i].face.material.map = makeCardTexture(img, ic.color);
      cards[i].face.material.needsUpdate = true;
      res();
    };
    img.onerror = res;
    img.src = ic.url;
  })));

  const ptr = { x: 0, y: 0, tx: 0, ty: 0 };
  const onMove = (e) => {
    const r = canvas.getBoundingClientRect();
    ptr.tx = THREE.MathUtils.clamp(((e.clientX - r.left) / r.width - 0.5) * 2, -1.2, 1.2);
    ptr.ty = THREE.MathUtils.clamp(((e.clientY - r.top) / r.height - 0.5) * 2, -1.2, 1.2);
  };
  if (interactive) window.addEventListener('pointermove', onMove);

  function render(t) {
    ptr.x += (ptr.tx - ptr.x) * 0.08;
    ptr.y += (ptr.ty - ptr.y) * 0.08;

    mascot.root.position.y = 0.12 * Math.sin((TAU * t) / 3);
    mascot.root.rotation.y = 0.5 * Math.sin((TAU * t) / 6) + ptr.x * 0.5;
    mascot.root.rotation.x = 0.06 * Math.sin((TAU * t) / 4) + ptr.y * 0.25;
    mascot.root.rotation.z = 0.03 * Math.sin((TAU * t) / 6 + 1);
    mascot.antennae.forEach(({ g, s }, i) => {
      g.rotation.z = -s * 0.04 + 0.12 * Math.sin((TAU * t) / 3 + i * 1.6);
    });
    const m = t % 4;
    const k = m > 3.6 && m < 3.8 ? Math.sin((Math.PI * (m - 3.6)) / 0.2) : 0;
    mascot.eyes.forEach((e) => { e.scale.y = 1 - 0.92 * k; });
    mascot.pupils.forEach((p) => { p.scale.y = 1 - 0.92 * k; });

    cards.forEach((c) => {
      const a = (c.i * TAU) / cards.length + (TAU * t) / LOOP;
      c.g.position.set(3.15 * Math.cos(a), 0.2 - 1.25 * Math.sin(a) + 0.1 * Math.sin(a * 2 + c.i), 2.4 * Math.sin(a));
      c.g.quaternion.copy(camera.quaternion);
    });

    hexes.forEach((h) => {
      h.m.rotation.x = (TAU * t * h.k) / LOOP + h.i;
      h.m.rotation.y = (TAU * t * h.k) / LOOP * 2 + h.i;
      h.m.position.y = h.y + 0.12 * Math.sin((TAU * t) / 4 + h.i);
    });

    renderer.render(scene, camera);
  }

  let raf = 0, t0 = 0;
  function start() {
    t0 = performance.now();
    const loop = (now) => { render((now - t0) / 1000); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
  }
  function stop() { cancelAnimationFrame(raf); }
  function resize(w, h) {
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  function dispose() {
    stop();
    window.removeEventListener('pointermove', onMove);
    renderer.dispose();
  }

  return { render, start, stop, resize, dispose, ready, LOOP };
}
