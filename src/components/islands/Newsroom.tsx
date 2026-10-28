import { AnimatePresence, motion } from 'motion/react';
import { useMemo, useState, useEffect } from 'react';

type Item = { id: string; url: string; title: string; summary: string; type: 'news' | 'event' | 'maintenance'; date: string; when: string; image?: string; year: number };

const TABS = [
  { id: 'all', label: 'All' },
  { id: 'news', label: 'News' },
  { id: 'event', label: 'Events' },
  { id: 'maintenance', label: 'Maintenance' },
] as const;
const tone = { news: 'text-cyan', event: 'text-tue-soft', maintenance: 'text-amber' };
const label = { news: 'News', event: 'Event', maintenance: 'Maintenance' };

/** Filterable, searchable newsroom with animated re-layout. Reads ?type= from the URL. */
export default function Newsroom({ items }: { items: Item[] }) {
  const [tab, setTab] = useState<string>('all');
  const [q, setQ] = useState('');
  useEffect(() => {
    const t = new URLSearchParams(location.search).get('type');
    if (t && TABS.some((x) => x.id === t)) setTab(t);
  }, []);

  const shown = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return items.filter((i) => (tab === 'all' || i.type === tab) && (!needle || (i.title + ' ' + i.summary).toLowerCase().includes(needle)));
  }, [items, tab, q]);

  const select = (id: string) => {
    setTab(id);
    const url = new URL(location.href);
    id === 'all' ? url.searchParams.delete('type') : url.searchParams.set('type', id);
    history.replaceState(null, '', url);
  };

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div role="tablist" aria-label="Filter by type" className="glass inline-flex p-1">
          {TABS.map((t) => (
            <button key={t.id} role="tab" aria-selected={tab === t.id} onClick={() => select(t.id)}
              className={`relative rounded-full px-4 py-1.5 text-sm font-bold transition ${tab === t.id ? 'text-white' : 'text-white/55 hover:text-white'}`}>
              {tab === t.id && <motion.span layoutId="tab" className="absolute inset-0 rounded-full bg-tue" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
              <span className="relative">{t.label}</span>
            </button>
          ))}
        </div>
        <label className="glass flex items-center gap-2 px-4 py-2 sm:w-80">
          <span className="text-white/40" aria-hidden="true">⌕</span>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search the newsroom" aria-label="Search the newsroom"
            className="w-full bg-transparent text-sm text-white placeholder:text-white/35 focus:outline-none" />
        </label>
      </div>

      <p className="mt-6 text-sm text-white/45" aria-live="polite">{shown.length} {shown.length === 1 ? 'item' : 'items'}</p>
      <motion.ul layout className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {shown.map((i) => (
            <motion.li key={i.id} layout initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.25 }}>
              <a href={i.url} className="glass glass-hover group flex h-full flex-col overflow-hidden">
                <div className="relative aspect-[16/8] overflow-hidden bg-ink-3">
                  {i.image ? <img src={i.image} alt="" loading="lazy" className="size-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" /> : <div className="grid-bg size-full" />}
                  <span className={`absolute left-3 top-3 rounded-full bg-ink/80 px-2.5 py-1 font-mono text-[0.65rem] font-bold uppercase tracking-wider backdrop-blur ${tone[i.type]}`}>{label[i.type]}</span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <span className="font-mono text-xs text-white/45">{i.when}</span>
                  <h3 className="mt-2 line-clamp-2 font-display text-lg text-white">{i.title}</h3>
                  <p className="mt-2 line-clamp-3 text-sm text-white/60">{i.summary}</p>
                </div>
              </a>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
      {shown.length === 0 && <p className="glass mt-6 p-8 text-center text-white/60">Nothing matches “{q}”.</p>}
    </div>
  );
}
