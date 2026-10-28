import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';

type Node = { id: string; x: number; y: number; label: string; group: string; specs: readonly (readonly [string, string])[] };
type Arch = { nodes: readonly Node[]; edges: readonly (readonly [string, string])[] };

const groupColor: Record<string, string> = { entry: '#ffffff', umbrella: '#5ec8f2', spike: '#ff6b6b' };
const groupName: Record<string, string> = { entry: 'Access', umbrella: 'Umbrella HPC Cluster', spike: 'Spike-1' };

/**
 * Interactive system architecture: an SVG node graph. Click (or Enter on) a component to open a drawer with
 * its specifications. Data "flows" along the edges with animated dashes.
 */
export default function ArchitectureMap({ arch }: { arch: Arch }) {
  const [selected, setSelected] = useState<string | null>(null);
  const node = arch.nodes.find((n) => n.id === selected);
  const byId = Object.fromEntries(arch.nodes.map((n) => [n.id, n]));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setSelected(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div className="glass relative overflow-hidden">
      <div className="flex flex-wrap items-center gap-4 border-b border-white/10 px-5 py-3 text-xs font-bold text-white/60">
        {Object.entries(groupName).map(([g, name]) => (
          <span key={g} className="inline-flex items-center gap-2"><span className="size-2.5 rounded-full" style={{ background: groupColor[g] }} />{name}</span>
        ))}
        <span className="ml-auto hidden text-white/40 sm:inline">Click a component for details</span>
      </div>
      <div className="overflow-x-auto">
        <svg viewBox="0 0 920 400" className="min-w-[720px] w-full" role="group" aria-label="System architecture of the Umbrella HPC Cluster and Spike-1">
          <defs>
            <filter id="glow"><feGaussianBlur stdDeviation="4" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
          </defs>
          {arch.edges.map(([a, b]) => {
            const A = byId[a], B = byId[b];
            const active = selected === a || selected === b;
            const color = groupColor[B.group];
            const d = `M${A.x},${A.y} C${(A.x + B.x) / 2},${A.y} ${(A.x + B.x) / 2},${B.y} ${B.x},${B.y}`;
            return (
              <g key={a + b}>
                <path d={d} fill="none" stroke={color} strokeOpacity={active ? 0.6 : 0.18} strokeWidth={active ? 2 : 1.4} />
                <path d={d} fill="none" stroke={color} strokeWidth="2" strokeDasharray="4 14" strokeOpacity={active ? 1 : 0.55}
                  className="[animation:flow_1.6s_linear_infinite]" />
              </g>
            );
          })}
          {arch.nodes.map((n) => {
            const isSel = selected === n.id;
            const w = Math.max(110, n.label.length * 8.6 + 34);
            return (
              <g key={n.id} transform={`translate(${n.x - w / 2},${n.y - 20})`} role="button" tabIndex={0}
                aria-label={`${n.label} — show details`} aria-pressed={isSel}
                onClick={() => setSelected(isSel ? null : n.id)}
                onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), setSelected(isSel ? null : n.id))}
                className="cursor-pointer outline-none [&:focus-visible>rect]:stroke-white">
                <rect width={w} height="40" rx="12" fill={isSel ? groupColor[n.group] : '#12161c'} fillOpacity={isSel ? 0.18 : 1}
                  stroke={groupColor[n.group]} strokeOpacity={isSel ? 1 : 0.45} strokeWidth={isSel ? 2 : 1.2} filter={isSel ? 'url(#glow)' : undefined} />
                <circle cx="16" cy="20" r="4" fill={groupColor[n.group]} />
                <text x="28" y="25" fill="#fff" fontSize="13" fontWeight="700" fontFamily="Lato, sans-serif">{n.label}</text>
              </g>
            );
          })}
        </svg>
      </div>

      <AnimatePresence>
        {node && (
          <motion.aside
            key={node.id}
            initial={{ x: '100%', opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: '100%', opacity: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 30 }}
            className="absolute inset-y-0 right-0 w-full max-w-sm border-l border-white/10 bg-ink-2/95 p-6 backdrop-blur-xl"
            aria-live="polite"
          >
            <button onClick={() => setSelected(null)} className="absolute right-4 top-4 rounded-full px-2 text-white/60 hover:text-white" aria-label="Close details">✕</button>
            <span className="font-mono text-[0.7rem] uppercase tracking-[0.18em]" style={{ color: groupColor[node.group] }}>{groupName[node.group]}</span>
            <h3 className="mt-2 font-display text-2xl text-white">{node.label}</h3>
            <dl className="mt-6 space-y-4">
              {node.specs.map(([k, v]) => (
                <div key={k} className="border-b border-white/10 pb-3">
                  <dt className="text-xs font-bold uppercase tracking-wider text-white/45">{k}</dt>
                  <dd className="mt-1 text-white/85">{v}</dd>
                </div>
              ))}
            </dl>
          </motion.aside>
        )}
      </AnimatePresence>
      <style>{`@keyframes flow { to { stroke-dashoffset: -36; } }`}</style>
    </div>
  );
}
