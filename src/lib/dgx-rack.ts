import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { buildChip, logoDecal, mergeStatic, onLogoLoaded } from './chip-model';
import { adaptiveRatio, quality } from './quality';
import type { GpuSpec } from '../data/umbrella-gpus';

/**
 * A procedural rack of DGX nodes, built in code from reference photographs. Illustrative: proportions follow
 * a 42U rack with 10U nodes, and the inside of a node is simplified. Spike-1 shows 4 DGX B200 nodes in a rack;
 * Spike-A shows one free-standing DGX B300, after NVIDIA's product image: slate body, a gold bezel over the upper
 * three-quarters of the front and a port panel below it.
 */
const U = 0.445, RACK_W = 6, RACK_D = 9, NODE_H = 10 * U, NODE_W = 4.8, NODE_D = 8;
const rackHeight = (count: number) => (count > 1 ? 42 * U : 0.4 + NODE_H);

/** The bezel's mesh reads as fine grain at any distance: random stipple for colour and bump, no regular grid to shimmer. */
let bezel: THREE.CanvasTexture[] | undefined; // shared by every rack on the page
function bezelTextures(res: number) {
  if (bezel) return bezel;
  const size = 1024, scale = res / size, color = document.createElement('canvas'), bump = document.createElement('canvas');
  color.width = color.height = bump.width = bump.height = res;
  const c = color.getContext('2d')!, b = bump.getContext('2d')!;
  c.scale(scale, scale); b.scale(scale, scale);
  c.fillStyle = '#8f8560'; c.fillRect(0, 0, size, size);
  b.fillStyle = '#888'; b.fillRect(0, 0, size, size);
  for (let i = 0; i < 90000; i++) {
    const x = Math.random() * size, y = Math.random() * size, light = Math.random() > 0.5, r = 0.8 + Math.random() * 1.1;
    c.fillStyle = light ? 'rgb(176 165 122 / .55)' : 'rgb(58 53 38 / .6)';
    c.fillRect(x, y, r * 2, r * 2);
    b.fillStyle = light ? '#ccc' : '#222';
    b.fillRect(x, y, r * 2, r * 2);
  }
  return (bezel = [color, bump].map((canvas, i) => {
    const t = new THREE.CanvasTexture(canvas);
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1, 0.92); t.anisotropy = 8;
    if (i === 0) t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }));
}

function box(w: number, h: number, d: number, mat: THREE.Material, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(x, y, z);
  return m;
}

function buildRack(count: number, panelRes: number) {
  const RACK_H = rackHeight(count), single = count === 1;
  const [map, bumpMap] = bezelTextures(panelRes);
  const gold = new THREE.MeshStandardMaterial({ map, bumpMap, bumpScale: 0.8, metalness: 0.35, roughness: 0.78 });
  const trim = new THREE.MeshStandardMaterial({ color: 0xa89a68, metalness: 0.85, roughness: 0.4 });
  const black = new THREE.MeshStandardMaterial({ color: 0x1b1e23, metalness: 0.6, roughness: 0.42 });
  const steel = new THREE.MeshStandardMaterial({ color: 0x24272c, metalness: 0.8, roughness: 0.42 });
  const fins = new THREE.MeshStandardMaterial({ color: 0x8d8a80, metalness: 0.9, roughness: 0.3 });
  const led = new THREE.MeshStandardMaterial({ color: 0x220303, emissive: 0xff3b3b, emissiveIntensity: 3 });

  const rack = new THREE.Group();
  if (single) {
    // Free-standing DGX B300: slate shell with the slots along its side and the slits across its top.
    const slate = new THREE.MeshStandardMaterial({ color: 0x3b4356, metalness: 0.75, roughness: 0.46 });
    const cut = new THREE.MeshStandardMaterial({ color: 0x151821, metalness: 0.5, roughness: 0.6 });
    const w = NODE_W + 0.16, d = NODE_D + 0.3, y = 0.4 + NODE_H / 2;
    rack.add(box(0.08, NODE_H + 0.1, d, slate, -w / 2, y, -0.3), box(0.08, NODE_H + 0.1, d, slate, w / 2, y, -0.3));
    rack.add(box(w, 0.08, d, slate, 0, y + NODE_H / 2 + 0.05, -0.3), box(w, 0.08, d, slate, 0, y - NODE_H / 2 - 0.05, -0.3));
    rack.add(box(w, NODE_H + 0.1, 0.1, slate, 0, y, -NODE_D / 2 - 0.45));
    for (let i = 0; i < 4; i++) {
      rack.add(box(w * 0.74, 0.012, 0.05, cut, 0, y + NODE_H / 2 + 0.095, -3.4 + i * 2.1));
      for (const side of [-1, 1]) rack.add(box(0.012, NODE_H * 0.46, 0.5, cut, side * (w / 2 + 0.045), y - 0.15, -3.4 + i * 2.1));
    }
  } else {
    // Frame: side panels, back, roof and plinth keep the nodes in deep shadow, as in the machine room.
    rack.add(box(0.5, RACK_H, RACK_D, black, -RACK_W / 2 + 0.25, RACK_H / 2));
    rack.add(box(0.5, RACK_H, RACK_D, black, RACK_W / 2 - 0.25, RACK_H / 2));
    rack.add(box(RACK_W, RACK_H, 0.2, black, 0, RACK_H / 2, -RACK_D / 2 + 0.1));
    rack.add(box(RACK_W, 0.3, RACK_D, black, 0, RACK_H, 0));
    rack.add(box(RACK_W, 0.4, RACK_D, black, 0, 0.2, 0));
  }

  const nodes: THREE.Group[] = [];
  for (let n = 0; n < count; n++) {
    const y = 0.4 + NODE_H * (n + 0.5);
    // The fixed chassis, open at the front.
    const chassis = new THREE.Group();
    chassis.position.set(0, y, -0.45);
    chassis.add(box(NODE_W, 0.08, NODE_D, steel, 0, NODE_H / 2 - 0.08));
    chassis.add(box(NODE_W, 0.08, NODE_D, steel, 0, -NODE_H / 2 + 0.08));
    chassis.add(box(0.08, NODE_H - 0.16, NODE_D, steel, -NODE_W / 2 + 0.04));
    chassis.add(box(0.08, NODE_H - 0.16, NODE_D, steel, NODE_W / 2 - 0.04));
    rack.add(chassis);

    // The sled that slides out: bezel, floor and the 8 GPU modules.
    const sled = new THREE.Group();
    sled.position.set(0, y, 0);
    // On the DGX B300 the bezel stops short of the bottom, above a black panel of ports.
    const FACE_H = single ? (NODE_H - 0.12) * 0.74 : NODE_H - 0.12, faceY = (NODE_H - 0.12 - FACE_H) / 2;
    const face = new THREE.Mesh(new RoundedBoxGeometry(NODE_W, FACE_H, 0.3, 3, 0.06), gold);
    face.position.set(0, faceY, NODE_D / 2 - 0.3);
    sled.add(face);
    if (single) {
      const io = NODE_H - 0.12 - FACE_H, ioY = faceY - FACE_H / 2 - io / 2;
      sled.add(box(NODE_W, io, 0.26, black, 0, ioY, NODE_D / 2 - 0.3));
      for (let p = 0; p < 12; p++) for (let r = 0; r < 2; r++) sled.add(box(0.26, 0.15, 0.03, steel, -2.0 + p * 0.365, ioY - 0.18 + r * 0.36, NODE_D / 2 - 0.16));
      for (let l = 0; l < 4; l++) sled.add(box(0.05, 0.05, 0.03, led, 1.95 + l * 0.08, ioY + 0.46, NODE_D / 2 - 0.16));
    }
    // The polished frame around each bezel catches the light, as on the real machine.
    sled.add(box(0.1, FACE_H, 0.34, trim, -NODE_W / 2 + 0.05, faceY, NODE_D / 2 - 0.26));
    sled.add(box(0.1, FACE_H, 0.34, trim, NODE_W / 2 - 0.05, faceY, NODE_D / 2 - 0.26));
    sled.add(box(NODE_W, 0.07, 0.34, trim, 0, faceY + FACE_H / 2 - 0.03, NODE_D / 2 - 0.26));
    sled.add(box(NODE_W, 0.07, 0.34, trim, 0, faceY - FACE_H / 2 + 0.03, NODE_D / 2 - 0.26));
    sled.add(box(NODE_W - 0.3, 0.06, NODE_D - 1, steel, 0, -NODE_H / 2 + 0.2, -0.3));
    for (let g = 0; g < 8; g++) {
      const col = g % 4, row = g < 4 ? 0 : 1;
      const module = new THREE.Group();
      module.position.set(-1.62 + col * 1.08, -NODE_H / 2 + 0.68, -2.2 + row * 3.2);
      module.add(box(0.98, 0.1, 2.9, steel, 0, -0.38));
      for (let f = 0; f < 11; f++) module.add(box(0.05, 0.62, 2.7, fins, -0.42 + f * 0.084, -0.02));
      module.add(box(0.8, 0.04, 0.12, led, 0, 0.31, 0)); // on top, so both rows of GPUs read from above
      sled.add(module);
    }
    mergeStatic(sled);
    mergeStatic(chassis);
    // Lower left of the bezel, as on the real machine.
    const FACE_BOTTOM = (single ? (NODE_H - 0.12) * 0.13 - (NODE_H - 0.12) * 0.37 : -(NODE_H - 0.12) / 2);
    const logo = logoDecal(1.5);
    logo.position.set(-NODE_W / 2 + 1.05, FACE_BOTTOM + 0.42, NODE_D / 2 - 0.13);
    sled.add(logo);
    rack.add(sled);
    nodes.push(sled);
  }

  // The 2U above the nodes: slats and a line of network lights.
  const top = 0.4 + NODE_H * 4;
  if (count > 1) for (let s = 0; s < 4; s++) rack.add(box(NODE_W, 0.14, 0.1, steel, 0, top + 0.12 + s * 0.2, RACK_D / 2 - 0.4));
  if (count > 1) for (let l = 0; l < 12; l++) rack.add(box(0.1, 0.05, 0.04, led, -1.65 + l * 0.3, top + 0.42, RACK_D / 2 - 0.32));
  return { rack, nodes };
}

/** Critically damped spring: starts from the current value and carries its velocity when retargeted. */
class Spring {
  v = 0;
  constructor(public x = 0, public to = x, private response = 0.45) {}
  step(dt: number) {
    const w = (2 * Math.PI) / this.response;
    this.v += (-2 * w * this.v - w * w * (this.x - this.to)) * dt;
    this.x += this.v * dt;
    return Math.abs(this.x - this.to) > 1e-3 || Math.abs(this.v) > 1e-3;
  }
}

export function mountRack(canvas: HTMLCanvasElement, opts: { still: boolean; count: number; chip: GpuSpec; onReady: () => void }) {
  const RACK_H = rackHeight(opts.count), near = opts.count > 1 ? 1 : 0.76;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  const q = quality();
  renderer.setPixelRatio(Math.min(Math.max(devicePixelRatio, 2), q.maxRatio));
  const adapt = adaptiveRatio(renderer);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.42;

  const key = new THREE.DirectionalLight(0xfff4e6, 1.7);
  key.position.set(10, 22, 26);
  scene.add(key);
  // A cool light from behind picks the black rack out of the dark page.
  const rim = new THREE.DirectionalLight(0xbcd0ff, 2.4);
  rim.position.set(-14, 16, -22);
  scene.add(rim);
  const fill = new THREE.PointLight(0xff5a4a, 40, 40);
  fill.position.set(-9, 4, 12);
  scene.add(fill);

  // A flat disc of TU/e red to stand on, with a soft contact shadow under the rack.
  const disc = new THREE.Mesh(new THREE.CircleGeometry(opts.count > 1 ? 13 : 8.5, 128), new THREE.MeshBasicMaterial({ color: 0xc81919, toneMapped: false }));
  disc.rotation.x = -Math.PI / 2;
  scene.add(disc);
  const shade = document.createElement('canvas'); shade.width = shade.height = 128;
  const sg = shade.getContext('2d')!, sr = sg.createRadialGradient(64, 64, 18, 64, 64, 64);
  sr.addColorStop(0, 'rgb(0 0 0 / .62)'); sr.addColorStop(1, 'rgb(0 0 0 / 0)');
  sg.fillStyle = sr; sg.fillRect(0, 0, 128, 128);
  const contact = new THREE.Mesh(new THREE.PlaneGeometry(13, 16), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(shade), transparent: true, depthWrite: false }));
  contact.rotation.x = -Math.PI / 2; contact.position.y = 0.01;
  scene.add(contact);

  const { rack, nodes } = buildRack(opts.count, q.panelRes);
  scene.add(rack);

  const camera = new THREE.PerspectiveCamera(28, 1, 1, 200);
  const target = new THREE.Vector3(0, RACK_H * 0.4, 0);
  camera.position.set(25 * near, 21 * near, 58 * near);

  const controls = new OrbitControls(camera, canvas);
  controls.target.copy(target);
  controls.enablePan = false; controls.enableZoom = false; controls.enableDamping = true;
  controls.minPolarAngle = 0.7; controls.maxPolarAngle = Math.PI / 2 - 0.04;
  const CRUISE = 0.55;
  controls.autoRotate = !opts.still; controls.autoRotateSpeed = CRUISE;
  canvas.style.touchAction = 'pan-y'; // the page must keep scrolling past the model on phones

  // The B200 lifts out of the open node and comes to the visitor.
  let chip: THREE.Group | undefined; // its high-resolution textures are only built if someone asks for it
  const pivot = new THREE.Group();
  pivot.visible = false;
  scene.add(pivot);
  // Above the rack, so nothing stands behind the chip; it tilts up to face the viewer.
  const CHIP_AT = new THREE.Vector3(0, RACK_H + 9, 6);
  const CHIP_VIEW = CHIP_AT.clone().add(new THREE.Vector3(0, 1.5, 22));
  const fromCam = new THREE.Vector3(), fromChip = new THREE.Vector3(), look = new THREE.Vector3();
  const zoom = new Spring(0, 0, 0.8);
  // Rotation eases down and back up from wherever it is, and never jumps.
  const cruise = new Spring(CRUISE, CRUISE, 1.1);
  let closing = false;
  const finishClose = () => { closing = false; slide.to = 0; lift.to = 0; cruise.to = CRUISE; settling = true; };

  const OPEN_NODE = opts.count > 2 ? 2 : 0;
  const slide = new Spring(0, 0, 0.5);
  const lift = new Spring(0, 0, 0.6);
  let settling = false, visible = true, last = performance.now(), raf = 0;
  let restPolar = 0; // the height the visitor was viewing from before a node opened
  const orbit = new THREE.Spherical(), offset = new THREE.Vector3();

  const size = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // Widen the view on narrow frames, so the whole disc always fits.
    const reach = opts.count > 1 ? 15.5 : 10.5, dist = camera.position.distanceTo(controls.target);
    camera.fov = Math.max(28, THREE.MathUtils.radToDeg(2 * Math.atan(reach / dist / camera.aspect)));
    camera.updateProjectionMatrix();
    wake();
  };

  const frame = (now: number) => {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    settling = slide.step(dt);
    settling = lift.step(dt) || settling;
    settling = zoom.step(dt) || settling;
    settling = cruise.step(dt) || settling;
    controls.autoRotateSpeed = Math.max(0, cruise.x);
    adapt(dt);
    // A closing node waits until the chip is back inside it.
    if (zoom.x < 0.03 && !zoom.to) { controls.enabled = true; if (closing) finishClose(); }
    nodes[OPEN_NODE].position.z = slide.x * (opts.count > 1 ? 9.5 : 8);
    if (zoom.x > 0.002 || zoom.to) {
      const k = THREE.MathUtils.clamp(zoom.x, 0, 1);
      pivot.visible = k > 0.03;
      rack.visible = disc.visible = contact.visible = k < 0.9; // only the chip remains in the close-up
      const sled = nodes[OPEN_NODE].position;
      fromChip.set(0, sled.y, sled.z + 1); // the node's GPU modules, wherever the node is now
      pivot.position.lerpVectors(fromChip, CHIP_AT, k);
      pivot.scale.setScalar(k); // it shrinks away into the node rather than vanishing mid-air
      pivot.rotation.x = k * 1.05;
      if (!opts.still && chip) chip.rotation.y += dt * 0.25;
      camera.position.lerpVectors(fromCam, CHIP_VIEW, k);
      camera.lookAt(look.lerpVectors(controls.target, CHIP_AT, k));
      renderer.render(scene, camera);
      raf = visible && !document.hidden ? requestAnimationFrame(frame) : 0;
      return;
    }
    pivot.visible = false;
    rack.visible = disc.visible = contact.visible = true;
    if (lift.x > 0.0005 || lift.to || Math.abs(lift.v) > 0.0005) {
      // Rise smoothly to look down into the open node, then return to where the visitor was.
      offset.copy(camera.position).sub(controls.target);
      orbit.setFromVector3(offset);
      orbit.phi = restPolar + (0.92 - restPolar) * lift.x;
      camera.position.copy(controls.target).add(offset.setFromSpherical(orbit));
    }
    controls.update(dt);
    renderer.render(scene, camera);
    raf = visible && !document.hidden && (controls.autoRotate || settling || dragging) ? requestAnimationFrame(frame) : 0;
  };
  const wake = () => { if (!raf && visible) { last = performance.now(); raf = requestAnimationFrame(frame); } };

  let dragging = false;
  // Dragging takes over from the rotation, which picks up again from the new angle when released.
  controls.addEventListener('start', () => { dragging = true; cruise.to = cruise.x = 0; cruise.v = 0; wake(); });
  controls.addEventListener('end', () => { dragging = false; if (!lift.to) cruise.to = CRUISE; settling = true; wake(); });

  new ResizeObserver(size).observe(canvas);
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; wake(); }).observe(canvas);
  document.addEventListener('visibilitychange', wake);
  onLogoLoaded(() => { settling = true; wake(); });
  size();
  renderer.render(scene, camera);
  opts.onReady();

  return {
    setOpen(open: boolean) {
      if (open) {
        closing = false;
        cruise.to = 0;
        if (lift.x < 0.01) restPolar = controls.getPolarAngle();
        slide.to = lift.to = 1;
      } else if (zoom.to || zoom.x > 0.03) closing = true;
      else finishClose();
      if (opts.still) { slide.x = slide.to; lift.x = lift.to; }
      settling = true;
      wake();
    },
    setChip(show: boolean) {
      if (show) {
        chip ??= buildChip(opts.chip, opts.count + 8, q.dieRes);
        if (!chip.parent) pivot.add(chip);
        fromCam.copy(camera.position);
        controls.enabled = false;
      }
      zoom.to = show ? 1 : 0;
      if (opts.still) zoom.x = zoom.to;
      wake();
    },
  };
}
