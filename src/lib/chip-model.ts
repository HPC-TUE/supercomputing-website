import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import type { GpuSpec } from '../data/umbrella-gpus';

/** A simplified GPU package, flat on the XZ plane: dies and memory in the layout the model really uses, without its logos or markings. */
const archTone: Record<string, number> = { Kepler: 0x3f5f46, Pascal: 0x3d5a78, Volta: 0x5a5f7c, Turing: 0x4a7a4a, Ampere: 0x6a5a86, Hopper: 0x7a6a3a, 'Ada Lovelace': 0x3f7a78, Blackwell: 0x8a7a48, 'Blackwell Ultra': 0xa8603f };

/** Joins every simple mesh in a group into one per material, so hundreds of small parts cost a handful of draw calls. */
export function mergeStatic(group: THREE.Group) {
  group.updateMatrixWorld(true);
  const inverse = group.matrixWorld.clone().invert(), byMaterial = new Map<THREE.Material, THREE.BufferGeometry[]>(), done: THREE.Mesh[] = [];
  group.traverse((o) => {
    const m = o as THREE.Mesh;
    if (!m.isMesh || Array.isArray(m.material)) return;
    const g = (m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone()).applyMatrix4(inverse.clone().multiply(m.matrixWorld));
    if (!byMaterial.has(m.material)) byMaterial.set(m.material, []);
    byMaterial.get(m.material)!.push(g);
    done.push(m);
  });
  for (const m of done) { m.removeFromParent(); m.geometry.dispose(); }
  for (const c of [...group.children]) if (!(c as THREE.Mesh).isMesh && !c.children.length) c.removeFromParent();
  for (const [mat, list] of byMaterial) { group.add(new THREE.Mesh(mergeGeometries(list), mat)); list.forEach((g) => g.dispose()); }
}

/** The NVIDIA wordmark as a thin decal, one texture shared by every model. It is white, so `color` tints it for light surfaces. */
let logoMap: THREE.Texture | undefined;
const logoWaiting = new Set<() => void>();
export function onLogoLoaded(fn: () => void) { logoWaiting.add(fn); }
export function logoDecal(width: number, color = 0xffffff, opacity = 0.85) {
  logoMap ??= new THREE.TextureLoader().load('/assets/images/logo/nvidia-white.webp', () => logoWaiting.forEach((f) => f()));
  logoMap.colorSpace = THREE.SRGBColorSpace; logoMap.anisotropy = 8;
  const mat = new THREE.MeshStandardMaterial({ map: logoMap, color, transparent: true, opacity, metalness: 0.5, roughness: 0.4, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 });
  return new THREE.Mesh(new THREE.PlaneGeometry(width, width / LOGO_ASPECT), mat);
}
const LOGO_ASPECT = 5.39;

/** Frees a model's memory when it is no longer near the screen. */
export function disposeModel(group: THREE.Object3D) {
  group.removeFromParent();
  group.traverse((o) => {
    const m = o as THREE.Mesh;
    if (!m.isMesh) return;
    m.geometry.dispose();
    for (const mat of [m.material].flat() as THREE.MeshStandardMaterial[]) { if (mat.map && mat.map !== traces && mat.map !== logoMap) mat.map.dispose(); mat.dispose(); }
  });
}

/** A high-resolution floorplan for the silicon: clusters of cores, cache bands, a central spine and I/O pads, different for every model. */
function dieTexture(tone: number, seed: number, res: number) {
  const RES = 2048; // drawn in these units and scaled to the device's resolution
  const c = document.createElement('canvas'); c.width = c.height = res;
  const g = c.getContext('2d')!, base = new THREE.Color(tone);
  g.scale(res / RES, res / RES);
  let s = seed * 7919 + 13;
  const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const shade = (k: number) => '#' + base.clone().multiplyScalar(k).getHexString();
  g.fillStyle = shade(0.16); g.fillRect(0, 0, RES, RES);

  const pad = 96, inner = RES - pad * 2;
  // I/O pads around the edge.
  g.fillStyle = shade(1.15);
  for (let i = 0; i < 118; i++) {
    const p = pad + (i / 117) * inner - 7;
    for (const [x, y] of [[p, 34], [p, RES - 62], [34, p], [RES - 62, p]]) g.fillRect(x, y, 15, 28);
  }

  const cols = 5, rows = 5, gap = 26, spine = 96;
  const cw = (inner - spine - gap * (cols - 1)) / cols, ch = (inner - gap * (rows - 1)) / rows;
  for (let r = 0; r < rows; r++) for (let q = 0; q < cols; q++) {
    const x = pad + q * (cw + gap) + (q >= cols / 2 ? spine : 0), y = pad + r * (ch + gap);
    g.fillStyle = shade(0.42 + rnd() * 0.12); g.fillRect(x, y, cw, ch);
    // Each cluster: a cache band across the middle and rows of cores either side.
    const band = ch * 0.2, by = y + (ch - band) / 2;
    g.fillStyle = shade(0.8);
    for (let i = 0; i < 26; i++) g.fillRect(x + 10 + i * ((cw - 20) / 26), by, (cw - 20) / 26 - 3, band);
    const n = 9, cell = (cw - 20) / n, h = (ch - band - 34) / 4;
    for (let i = 0; i < n; i++) for (let j = 0; j < 4; j++) {
      const cy = y + 8 + j * h + (j >= 2 ? band + 18 : 0);
      g.fillStyle = shade(0.6 + rnd() * 0.75); g.fillRect(x + 10 + i * cell, cy, cell - 5, h - 5);
      g.fillStyle = shade(1.5); g.fillRect(x + 14 + i * cell, cy + 4, (cell - 13) * 0.45, (h - 13) * 0.4);
      g.fillStyle = shade(0.3); g.fillRect(x + 10 + i * cell + (cell - 5) * 0.6, cy + (h - 5) * 0.55, (cell - 5) * 0.3, (h - 5) * 0.3);
    }
  }
  // The central spine that links the clusters.
  const sx = pad + Math.ceil(cols / 2) * (cw + gap) - gap + 10;
  g.fillStyle = shade(0.95); g.fillRect(sx, pad, spine - 20 + gap - 8, inner);
  g.strokeStyle = shade(1.6); g.lineWidth = 3;
  for (let i = 0; i < 90; i++) { const y = pad + 10 + i * (inner / 90); g.beginPath(); g.moveTo(sx + 6, y); g.lineTo(sx + spine + gap - 34, y); g.stroke(); }

  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 16;
  return t;
}

/** Fine copper traces and vias for the package surface, shared by every chip. */
let traces: THREE.CanvasTexture | undefined;
function boardTexture(res: number) {
  if (traces) return traces;
  const size = 1536, c = document.createElement('canvas'); c.width = c.height = Math.min(res, size);
  const g = c.getContext('2d')!;
  g.scale(c.width / size, c.width / size);
  g.fillStyle = '#123524'; g.fillRect(0, 0, size, size);
  let s = 4242; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  g.lineWidth = 2.2; g.lineCap = 'round';
  for (let i = 0; i < 520; i++) {
    let x = rnd() * size, y = rnd() * size;
    g.strokeStyle = rnd() > 0.5 ? '#2c6a4a' : '#1f5339';
    g.beginPath(); g.moveTo(x, y);
    for (let k = 0; k < 4; k++) {
      const l = 30 + rnd() * 150, d = Math.floor(rnd() * 8) * (Math.PI / 4);
      x += Math.cos(d) * l; y += Math.sin(d) * l; g.lineTo(x, y);
    }
    g.stroke();
    g.fillStyle = '#c2a860'; g.beginPath(); g.arc(x, y, 3.4, 0, 7); g.fill();
  }
  traces = new THREE.CanvasTexture(c); traces.colorSpace = THREE.SRGBColorSpace; traces.anisotropy = 16;
  return traces;
}

/** Bevelled parts catch a line of light on their edges, which is most of what makes small parts read as crisp. */
const rounded = (w: number, h: number, d: number, m: THREE.Material, x = 0, y = 0, z = 0, r = 0.035) => {
  const b = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 3, r), m); b.position.set(x, y, z); return b;
};

const mesh = (w: number, h: number, d: number, m: THREE.Material, x = 0, y = 0, z = 0) => {
  const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y, z); return b;
};

export function buildChip(spec: GpuSpec, seed = 1, res = 2048) {
  const chip = new THREE.Group();
  const hbm = spec.hbm ?? 0, gddr = spec.gddr ?? 0, dies = spec.dies ?? 1;
  const board = new THREE.MeshStandardMaterial({ map: boardTexture(res), roughness: 0.48, metalness: 0.3 });
  const silver = new THREE.MeshStandardMaterial({ color: 0xc9ccd2, metalness: 0.95, roughness: 0.28 });
  const stack = new THREE.MeshStandardMaterial({ color: 0x4a4f58, metalness: 0.8, roughness: 0.35 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x17191d, metalness: 0.4, roughness: 0.5 });
  const gold = new THREE.MeshStandardMaterial({ color: 0xb9a76c, metalness: 0.95, roughness: 0.3 });
  const die = new THREE.MeshPhysicalMaterial({ map: dieTexture(archTone[spec.arch] ?? 0x555555, seed, res), metalness: 0.35, roughness: 0.42, clearcoat: 0.45, clearcoatRoughness: 0.3 });

  const size = hbm ? 6.4 : 8;
  chip.add(rounded(size, 0.22, size, board, 0, -0.11, 0, 0.05));
  // Contacts along the edge of the package.
  for (let i = 0; i < 48; i++) chip.add(mesh(0.07, 0.03, 0.36, gold, -size / 2 + 0.3 + i * ((size - 0.6) / 47), 0.01, size / 2 - 0.22));

  const dw = dies > 1 ? 1.7 : 2.6, dd = 2.6;
  const gap = dies > 1 ? (hbm ? dw / 2 + 0.05 : 2.2) : 0;
  if (hbm) chip.add(rounded(size - 1, 0.1, size - 1.2, silver, 0, 0.05, 0, 0.03)); // the interposer carrying dies and memory
  const y = hbm ? 0.22 : 0.12;
  for (let d = 0; d < dies; d++) {
    const x = dies > 1 ? (d ? gap : -gap) : 0;
    const m = mesh(dw, 0.14, dd, new THREE.MeshPhysicalMaterial({ color: 0x0c0d0f, metalness: 0.8, roughness: 0.4 }), x, y, 0);
    m.material = [m.material as THREE.Material, m.material as THREE.Material, die, m.material as THREE.Material, m.material as THREE.Material, m.material as THREE.Material];
    chip.add(m);
  }

  if (hbm) {
    // Memory stacks in two rows beside the silicon.
    const perRow = Math.ceil(hbm / 2), w = 1.05, pitch = (dies > 1 ? 4 : 3.2) / perRow;
    for (let i = 0; i < hbm; i++) {
      const row = i < perRow ? -1 : 1, col = i % perRow;
      const x = (col - (perRow - 1) / 2) * Math.max(pitch, 1.15);
      chip.add(rounded(Math.min(w, Math.max(pitch, 1.15) - 0.1), 0.3, 0.72, stack, x, 0.25, row * 1.75));
    }
  } else {
    // GDDR chips around the GPU, on the board.
    const r = 3.05;
    let placed = 0;
    for (let i = 0; i < gddr * 4 && placed < gddr; i++) {
      const a = (placed / gddr) * Math.PI * 2 + Math.PI / 4;
      const k = Math.max(Math.abs(Math.cos(a)), Math.abs(Math.sin(a)));
      const x = (Math.cos(a) / k) * r, z = (Math.sin(a) / k) * r;
      if (dies > 1 && Math.abs(z) < 1.6 && Math.abs(x) < gap + 1.4) { placed++; continue; }
      chip.add(rounded(0.86, 0.12, 0.62, dark, x, 0.06, z, 0.02));
      placed++;
    }
    for (let i = 0; i < 18; i++) chip.add(mesh(0.14, 0.1, 0.22, silver, -2.1 + (i % 9) * 0.52, 0.05, i < 9 ? -2.1 : 2.1)); // small power parts
  }
  // Dies keep their own mesh for the top-face texture; everything else collapses into a few draw calls.
  const silicon = chip.children.filter((c) => Array.isArray((c as THREE.Mesh).material));
  silicon.forEach((c) => chip.remove(c));
  mergeStatic(chip);
  silicon.forEach((c) => chip.add(c));
  // Marked on the package: dark on the silver interposer, white on a green board.
  const mark = logoDecal(1.5, hbm ? 0x20232a : 0xffffff, 0.92);
  mark.rotation.x = -Math.PI / 2;
  mark.position.set(0, hbm ? 0.112 : 0.012, hbm ? 2.36 : 1.72);
  chip.add(mark);
  return chip;
}
