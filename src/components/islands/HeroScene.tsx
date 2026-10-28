import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useMemo, useRef, useState, useEffect } from 'react';
import * as THREE from 'three';

/**
 * Lightweight 3D hero: a slowly rotating "compute fabric" — nodes on a sphere shell,
 * linked to their nearest neighbours, with pulses travelling along the links.
 * ~260 points and a few hundred line segments: cheap on any GPU.
 */
const NODE_COUNT = 260;
const LINK_DIST = 0.42;

function Fabric() {
  const group = useRef<THREE.Group>(null!);
  const pulses = useRef<THREE.Points>(null!);
  const { pointer } = useThree();

  const { positions, linePositions, links } = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    // Fibonacci sphere for an even, "engineered" distribution
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < NODE_COUNT; i++) {
      const y = 1 - (i / (NODE_COUNT - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const t = golden * i;
      const jitter = 0.92 + Math.random() * 0.16;
      pts.push(new THREE.Vector3(Math.cos(t) * r * jitter, y * jitter, Math.sin(t) * r * jitter).multiplyScalar(1.6));
    }
    const segs: number[] = [];
    const lk: [THREE.Vector3, THREE.Vector3][] = [];
    for (let i = 0; i < pts.length; i++)
      for (let j = i + 1; j < pts.length; j++)
        if (pts[i].distanceTo(pts[j]) < LINK_DIST * 1.6) {
          segs.push(...pts[i].toArray(), ...pts[j].toArray());
          lk.push([pts[i], pts[j]]);
        }
    return {
      positions: new Float32Array(pts.flatMap((p) => p.toArray())),
      linePositions: new Float32Array(segs),
      links: lk,
    };
  }, []);

  const pulseState = useMemo(() => Array.from({ length: 40 }, () => ({ link: Math.floor(Math.random() * links.length), t: Math.random(), speed: 0.004 + Math.random() * 0.01 })), [links]);
  const pulsePositions = useMemo(() => new Float32Array(pulseState.length * 3), [pulseState]);

  useFrame((_, dt) => {
    const g = group.current;
    g.rotation.y += dt * 0.06;
    g.rotation.x += (pointer.y * 0.25 - g.rotation.x) * 0.03;
    g.rotation.z += (-pointer.x * 0.12 - g.rotation.z) * 0.03;
    pulseState.forEach((p, i) => {
      p.t += p.speed;
      if (p.t > 1) { p.t = 0; p.link = Math.floor(Math.random() * links.length); }
      const [a, b] = links[p.link];
      pulsePositions[i * 3] = a.x + (b.x - a.x) * p.t;
      pulsePositions[i * 3 + 1] = a.y + (b.y - a.y) * p.t;
      pulsePositions[i * 3 + 2] = a.z + (b.z - a.z) * p.t;
    });
    (pulses.current.geometry.attributes.position as THREE.BufferAttribute).needsUpdate = true;
  });

  return (
    <group ref={group}>
      <lineSegments>
        <bufferGeometry><bufferAttribute attach="attributes-position" args={[linePositions, 3]} /></bufferGeometry>
        <lineBasicMaterial color="#5ec8f2" transparent opacity={0.12} />
      </lineSegments>
      <points>
        <bufferGeometry><bufferAttribute attach="attributes-position" args={[positions, 3]} /></bufferGeometry>
        <pointsMaterial color="#ffffff" size={0.022} transparent opacity={0.75} sizeAttenuation />
      </points>
      <points ref={pulses}>
        <bufferGeometry><bufferAttribute attach="attributes-position" args={[pulsePositions, 3]} /></bufferGeometry>
        <pointsMaterial color="#ff4d4d" size={0.055} transparent opacity={0.95} sizeAttenuation />
      </points>
    </group>
  );
}

export default function HeroScene() {
  const [enabled, setEnabled] = useState(false);
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const gl = (() => { try { return !!document.createElement('canvas').getContext('webgl2'); } catch { return false; } })();
    setEnabled(!reduce && gl);
  }, []);
  if (!enabled) return <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_40%,rgba(200,25,25,0.25),transparent_60%)]" aria-hidden="true" />;
  return (
    <div className="absolute inset-0" aria-hidden="true">
      <Canvas camera={{ position: [0, 0, 4.2], fov: 50 }} dpr={[1, 1.75]} gl={{ antialias: true, alpha: true }}>
        <Fabric />
      </Canvas>
    </div>
  );
}
