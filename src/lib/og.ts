import fs from 'node:fs';
import path from 'node:path';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';

/**
 * Branded Open Graph / LinkedIn preview cards (1200×627, LinkedIn's recommended size),
 * rendered with Satori (HTML/CSS → SVG) and resvg (SVG → PNG). Fonts are the site's own.
 */
const fontDir = path.join(process.cwd(), 'public/fonts');
const fonts = [
  { name: 'Gilroy', data: fs.readFileSync(path.join(fontDir, 'Gilroy-Bold.ttf')), weight: 700 as const, style: 'normal' as const },
  { name: 'Lato', data: fs.readFileSync(path.join(fontDir, 'Lato-Regular.ttf')), weight: 400 as const, style: 'normal' as const },
  { name: 'Lato', data: fs.readFileSync(path.join(fontDir, 'Lato-Bold.ttf')), weight: 700 as const, style: 'normal' as const },
];
const logo = 'data:image/svg+xml;base64,' + fs.readFileSync(path.join(process.cwd(), 'public/brand/logo.svg')).toString('base64');

type El = { type: string; props: Record<string, unknown> };
const h = (type: string, style: Record<string, unknown>, ...children: (El | string)[]): El =>
  ({ type, props: { style, children: children.length === 1 ? children[0] : children } });

export async function renderCard({ title, kicker, date }: { title: string; kicker: string; date: string }) {
  const size = title.length > 70 ? 54 : title.length > 45 ? 64 : 74;
  const tree = h('div', { width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '64px 72px', background: 'linear-gradient(135deg, #0b0d10 0%, #12161c 55%, #3a0b0b 100%)', color: '#fff', fontFamily: 'Lato' },
    h('div', { display: 'flex', alignItems: 'center', justifyContent: 'space-between' },
      h('div', { display: 'flex', alignItems: 'center', gap: '18px' },
        { type: 'img', props: { src: logo, width: 96, height: 48 } } as El,
        h('div', { fontFamily: 'Gilroy', fontSize: 30 }, 'Supercomputing Center')),
      h('div', { display: 'flex', fontSize: 22, fontWeight: 700, letterSpacing: 4, color: '#ff6b6b', textTransform: 'uppercase' }, kicker)),
    h('div', { display: 'flex', fontFamily: 'Gilroy', fontSize: size, lineHeight: 1.06, letterSpacing: -1 }, title),
    h('div', { display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 24, color: 'rgba(255,255,255,0.7)' },
      h('div', { display: 'flex' }, date),
      h('div', { display: 'flex', alignItems: 'center', gap: '12px' },
        h('div', { width: 14, height: 14, borderRadius: 7, background: '#c81919' }),
        h('div', { display: 'flex', fontFamily: 'Gilroy', color: '#fff' }, 'Compute to Compete'))),
  );
  const svg = await satori(tree as any, { width: 1200, height: 627, fonts });
  return new Resvg(svg, { fitTo: { mode: 'width', value: 1200 } }).render().asPng();
}
