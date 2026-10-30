#!/usr/bin/env node
/** Generates small WebP images and WOFF2 fonts. Run after the migration: node scripts/optimize-assets.mjs */
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import wawoff2 from 'wawoff2';

const PUB = path.resolve('public');
const OUT = path.join(PUB, 'img');
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
const manifest = {};
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);

async function optimize(rel, width, quality = 76) {
  const url = '/' + rel;
  const out = path.join(OUT, rel.replace(/\.\w+$/, '.webp'));
  fs.mkdirSync(path.dirname(out), { recursive: true });
  const info = await sharp(path.join(PUB, rel)).rotate().resize({ width, withoutEnlargement: true }).webp({ quality, effort: 5 }).toFile(out);
  manifest[url] = { src: '/' + path.relative(PUB, out), width: info.width, height: info.height };
  // Small version for list thumbnails, so rows on phones never load the article-size image.
  if (width > 480 && info.width > 480) {
    const small = out.replace(/\.webp$/, '-480.webp');
    await sharp(path.join(PUB, rel)).rotate().resize({ width: 480 }).webp({ quality, effort: 5 }).toFile(small);
    manifest[url].thumb = '/' + path.relative(PUB, small);
  }
}

// Post images (cards and articles) and portraits.
for (const dir of ['blog', 'assets/images/people'])
  for (const f of walk(path.join(PUB, dir)))
    if (/\.(png|jpe?g|webp)$/i.test(f)) await optimize(path.relative(PUB, f), dir === 'blog' ? 960 : 320).catch(() => {});
await optimize('assets/images/maintenance.webp', 960);

// Hero: wide crop for desktop, tall crop for phones.
const home = path.join(PUB, 'assets/images/backdrops/home.png');
await sharp(home).resize(2000, 760, { fit: 'cover', position: 'centre' }).webp({ quality: 66, effort: 5 }).toFile(path.join(OUT, 'hero-desktop.webp'));
await sharp(home).resize(900, 760, { fit: 'cover', position: 'centre' }).webp({ quality: 62, effort: 5 }).toFile(path.join(OUT, 'hero-phone.webp'));
await sharp(home).resize(2000, 420, { fit: 'cover', position: 'centre' }).webp({ quality: 56, effort: 5 }).toFile(path.join(OUT, 'band.webp'));

fs.writeFileSync('src/data/generated/images.json', JSON.stringify(manifest));

for (const f of ['Lato-Regular', 'Lato-Bold', 'Lato-Italic']) {
  const ttf = fs.readFileSync(path.join(PUB, 'fonts', f + '.ttf'));
  fs.writeFileSync(path.join(PUB, 'fonts', f + '.woff2'), Buffer.from(await wawoff2.compress(ttf)));
}
const kb = (p) => Math.round(fs.statSync(p).size / 1024) + ' KB';
console.log('images:', Object.keys(manifest).length, '| hero', kb(path.join(OUT, 'hero-desktop.webp')), '/ phone', kb(path.join(OUT, 'hero-phone.webp')), '| band', kb(path.join(OUT, 'band.webp')), '| Lato', kb(path.join(PUB, 'fonts/Lato-Regular.woff2')));
