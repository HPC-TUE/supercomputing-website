import * as THREE from 'three';
import { gpuClasses, umbrellaGpus } from '../data/umbrella-gpus';
import { quality } from './quality';

/** Umbrella as a wall of cards: one per physical GPU, in a column per group. Choosing a group pulls its cards forward. */
const W = 0.9, H = 0.56, GAP = 0.1, PER_COL = 11;
const tones = { datacenter: 0xe02323, workstation: 0xf2f4f6, consumer: 0xb9a76c };

function label(text: string) {
  const c = document.createElement('canvas'); c.width = 256; c.height = 64;
  const g = c.getContext('2d')!;
  g.font = '700 38px Gilroy, Lato, sans-serif'; g.fillStyle = '#f2f4f6'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText(text, 128, 34);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true }));
  s.scale.set(2.2, 0.55, 1);
  return s;
}

export function mountWall(canvas: HTMLCanvasElement, opts: { still: boolean; onHover: (text: string | null, x: number, y: number) => void; onReady: () => void }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, quality().maxRatio));
  const scene = new THREE.Scene();
  scene.add(new THREE.AmbientLight(0xffffff, 1.5));
  const key = new THREE.DirectionalLight(0xffffff, 2.2);
  key.position.set(-6, 10, 14);
  scene.add(key);

  // Lay the groups out left to right; tall groups wrap to more columns.
  type Card = { x: number; y: number; group: number; model: string };
  const cards: Card[] = [];
  const stack = new THREE.Group();
  let cursor = 0;
  umbrellaGpus.forEach((g, gi) => {
    const list = Object.entries(g.models).flatMap(([model, n]) => Array.from({ length: n }, () => model));
    const cols = Math.ceil(list.length / PER_COL);
    list.forEach((model, i) => cards.push({ x: cursor + Math.floor(i / PER_COL) * (W + GAP), y: (i % PER_COL) * (H + GAP), group: gi, model }));
    const s = label(g.group);
    s.position.set(cursor + ((cols - 1) * (W + GAP)) / 2, -0.75, 0);
    stack.add(s);
    cursor += cols * (W + GAP) + 0.75;
  });
  const span = cursor - 0.75 - GAP;

  const geo = new THREE.BoxGeometry(W, H, 0.16);
  const mesh = new THREE.InstancedMesh(geo, new THREE.MeshStandardMaterial({ roughness: 0.42, metalness: 0.45 }), cards.length);
  const base = cards.map((c) => new THREE.Color(tones[gpuClasses[c.model]]));
  stack.add(mesh);
  stack.position.set(-span / 2 + W / 2, -((PER_COL - 1) * (H + GAP)) / 2 + 0.4, 0);
  scene.add(stack);

  const camera = new THREE.PerspectiveCamera(24, 1, 1, 200);
  let selected = -1, hover = -1, visible = true, raf = 0, last = performance.now();
  let tiltX = 0, tiltY = 0, toX = 0, toY = 0;
  const pop = cards.map(() => ({ z: 0, dim: 0 }));
  const dummy = new THREE.Object3D(), tint = new THREE.Color();
  const ground = new THREE.Color(0x12161c);

  const paint = (dt: number) => {
    let moving = false;
    const k = opts.still ? 1 : 1 - Math.exp(-dt * 11);
    cards.forEach((c, i) => {
      const on = selected < 0 || c.group === selected;
      const toZ = (selected >= 0 && on ? 0.9 : 0) + (i === hover ? 0.5 : 0);
      const toDim = on ? 0 : 0.86;
      const p = pop[i];
      p.z += (toZ - p.z) * k; p.dim += (toDim - p.dim) * k;
      if (Math.abs(toZ - p.z) + Math.abs(toDim - p.dim) > 1e-3) moving = true;
      dummy.position.set(c.x, c.y, p.z); dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
      mesh.setColorAt(i, tint.copy(base[i]).lerp(ground, p.dim));
    });
    mesh.instanceMatrix.needsUpdate = true;
    mesh.instanceColor!.needsUpdate = true;
    tiltX += (toX - tiltX) * k; tiltY += (toY - tiltY) * k;
    stack.rotation.set(tiltX, tiltY, 0);
    return moving || Math.abs(toX - tiltX) + Math.abs(toY - tiltY) > 1e-3;
  };

  const frame = (now: number) => {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    const more = paint(dt);
    renderer.render(scene, camera);
    raf = more && visible && !document.hidden ? requestAnimationFrame(frame) : 0;
  };
  const wake = () => { if (!raf && visible) { last = performance.now(); raf = requestAnimationFrame(frame); } };

  const size = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    // Fit the widest side of the wall into the frame.
    const halfH = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const needW = (span + 1.6) / 2 / (halfH * camera.aspect), needH = ((PER_COL * (H + GAP)) + 2.2) / 2 / halfH;
    camera.position.set(0, 0, Math.max(needW, needH));
    wake();
  };

  const ray = new THREE.Raycaster(), ptr = new THREE.Vector2();
  canvas.addEventListener('pointermove', (e) => {
    const r = canvas.getBoundingClientRect();
    ptr.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    if (!opts.still) { toY = ptr.x * 0.12; toX = -ptr.y * 0.07; }
    ray.setFromCamera(ptr, camera);
    const hit = ray.intersectObject(mesh)[0];
    const next = hit?.instanceId ?? -1;
    if (next !== hover) { hover = next; canvas.style.cursor = next < 0 ? '' : 'pointer'; }
    const c = cards[hover];
    opts.onHover(c ? `${c.model} · ${umbrellaGpus[c.group].group}` : null, e.clientX - r.left, e.clientY - r.top);
    wake();
  });
  canvas.addEventListener('pointerleave', () => { hover = -1; toX = toY = 0; opts.onHover(null, 0, 0); wake(); });

  new ResizeObserver(size).observe(canvas);
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; wake(); }).observe(canvas);
  size(); paint(1);
  renderer.render(scene, camera);
  opts.onReady();

  return { select(group: number) { selected = group; wake(); } };
}
