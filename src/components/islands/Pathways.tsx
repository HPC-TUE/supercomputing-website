import { motion } from 'motion/react';

type Path = { id: string; title: string; text: string; links: readonly { label: string; href: string }[]; icon: string };

/** Role-based routing cards with staggered reveal and hover physics. Icons are passed in as SVG markup. */
export default function Pathways({ paths, icons }: { paths: readonly Path[]; icons: Record<string, string> }) {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {paths.map((p, i) => (
        <motion.article
          key={p.id}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ y: -6 }}
          className="glass group relative flex flex-col overflow-hidden p-6"
        >
          <div className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full bg-tue/0 blur-3xl transition-colors duration-500 group-hover:bg-tue/25" />
          <span className="mb-5 inline-flex size-11 items-center justify-center rounded-xl bg-tue/15 text-tue-soft"
            dangerouslySetInnerHTML={{ __html: icons[p.icon] }} />
          <h3 className="font-display text-xl text-white">{p.title}</h3>
          <p className="mt-2 text-white/65">{p.text}</p>
          <ul className="mt-5 space-y-2 border-t border-white/10 pt-4 text-sm font-bold">
            {p.links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="group/link flex items-center justify-between text-white/85 hover:text-white">
                  {l.label}
                  <span className="translate-x-0 text-tue-soft transition-transform group-hover/link:translate-x-1">→</span>
                </a>
              </li>
            ))}
          </ul>
        </motion.article>
      ))}
    </div>
  );
}
