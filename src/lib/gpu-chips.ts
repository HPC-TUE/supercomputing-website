import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { buildChip, disposeModel, onLogoLoaded } from './chip-model';
import { adaptiveRatio, quality } from './quality';
import { gpuSpecs } from '../data/umbrella-gpus';

/** One canvas for all the chips: the row of slides above it scrolls natively, and the chips follow its position 1:1. */
export function mountChips(canvas: HTMLCanvasElement, scroller: HTMLElement, opts: { still: boolean }) {
  const q = quality();
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(Math.max(devicePixelRatio, 2), q.maxRatio)); // supersampled where the device can afford it, so fine detail stays sharp
  const adapt = adaptiveRatio(renderer);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  const scene = new THREE.Scene();
  scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.7;
  const key = new THREE.DirectionalLight(0xffffff, 1.6); key.position.set(-5, 12, 8); scene.add(key);

  const SPACING = 15;
  // Each chip's high-resolution textures are built as it comes near and released once it is far away.
  const chips: (THREE.Group | undefined)[] = [];
  const chipAt = (i: number) => {
    if (!chips[i]) { chips[i] = buildChip(gpuSpecs[i], i + 3, q.dieRes); scene.add(chips[i]!); }
    return chips[i]!;
  };
  const camera = new THREE.PerspectiveCamera(30, 1, 0.5, 100);

  let visible = true, raf = 0, last = performance.now(), spin = 0;
  const draw = () => {
    const p = scroller.scrollLeft / (scroller.clientWidth || 1);
    chips.forEach((c, i) => {
      if (!c) return;
      c.visible = false;
      if (Math.abs(i - p) > 3) { disposeModel(c); chips[i] = undefined; }
    });
    for (let i = Math.max(0, Math.floor(p - 1)); i <= Math.min(gpuSpecs.length - 1, Math.ceil(p + 1)); i++) {
      const d = i - p;
      if (Math.abs(d) > 1.15) continue;
      const c = chipAt(i);
      c.visible = true;
      c.position.x = d * SPACING;
      c.rotation.set(0.0, spin - d * 1.1, 0);
    }
    renderer.render(scene, camera);
  };
  const frame = (now: number) => {
    const dt = (now - last) / 1000;
    spin += Math.min(dt, 0.05) * 0.18; last = now;
    adapt(dt);
    draw();
    raf = !opts.still && visible && !document.hidden ? requestAnimationFrame(frame) : 0;
  };
  const wake = () => { if (opts.still) draw(); else if (!raf && visible) { last = performance.now(); raf = requestAnimationFrame(frame); } };

  const size = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    const dist = Math.max(19, 22 / camera.aspect); // the whole package stays inside a narrow frame
    camera.position.set(0, dist * 0.72, dist * 0.72);
    // Keep the chip above the text at the bottom of the stage.
    camera.lookAt(0, -1.8, 0);
    camera.updateProjectionMatrix();
    wake();
  };
  scroller.addEventListener('scroll', wake, { passive: true });
  onLogoLoaded(wake);
  new ResizeObserver(size).observe(canvas);
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; wake(); }).observe(canvas);
  document.addEventListener('visibilitychange', wake);
  size();
}
