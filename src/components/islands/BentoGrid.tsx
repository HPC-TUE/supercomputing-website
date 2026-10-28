import { motion } from 'motion/react';
import { useState } from 'react';

type Tile = { id: string; span: string; platform: string; kicker: string; value: string; unit: string; detail: string; spark?: readonly number[] };

const spanClass: Record<string, string> = {
  lg: 'md:col-span-2 md:row-span-2',
  md: 'md:col-span-2',
  sm: 'md:col-span-1',
};

function Spark({ data, active }: { data: readonly number[]; active: boolean }) {
  const max = Math.max(...data), min = Math.min(...data);
  const pts = data.map((v, i) => `${(i / (data.length - 1)) * 100},${36 - ((v - min) / (max - min || 1)) * 32}`).join(' ');
  return (
    <svg viewBox="0 0 100 40" className="mt-auto h-14 w-full" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="spark" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#c81919" stopOpacity=".35" /><stop offset="1" stopColor="#c81919" stopOpacity="0" />
        </linearGradient>
      </defs>
      <motion.polygon points={`0,40 ${pts} 100,40`} fill="url(#spark)" initial={{ opacity: 0 }} animate={{ opacity: active ? 1 : 0.4 }} />
      <motion.polyline points={pts} fill="none" stroke="#ff6b6b" strokeWidth="1.6" vectorEffect="non-scaling-stroke"
        initial={{ pathLength: 0 }} animate={{ pathLength: active ? 1 : 0.65 }} transition={{ duration: 0.9, ease: 'easeOut' }} />
    </svg>
  );
}

/** Apple-style bento grid for the hardware showcase; sparklines draw in on hover. */
export default function BentoGrid({ tiles }: { tiles: readonly Tile[] }) {
  const [hover, setHover] = useState<string | null>(null);
  return (
    <div className="grid auto-rows-[minmax(10rem,auto)] gap-4 md:grid-cols-4">
      {tiles.map((t, i) => (
        <motion.div
          key={t.id}
          onHoverStart={() => setHover(t.id)} onHoverEnd={() => setHover(null)}
          initial={{ opacity: 0, scale: 0.97 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
          transition={{ duration: 0.45, delay: i * 0.05 }}
          className={`glass glass-hover relative flex flex-col p-6 ${spanClass[t.span] ?? ''}`}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-white/50">{t.kicker}</span>
            <span className="chip">{t.platform}</span>
          </div>
          <div className="mt-4 flex items-baseline gap-2">
            <span className={`font-display text-white ${t.span === 'lg' ? 'text-7xl' : 'text-4xl'}`}>{t.value}</span>
            <span className="text-sm font-bold text-white/60">{t.unit}</span>
          </div>
          <p className="mt-3 max-w-md text-sm text-white/60">{t.detail}</p>
          {t.spark && <Spark data={t.spark} active={hover === t.id} />}
        </motion.div>
      ))}
    </div>
  );
}
