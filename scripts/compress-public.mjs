// Shrinks the original images used inside articles and the documentation, keeping their paths.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
let before = 0, after = 0;
for (const dir of ['public/assets', 'public/blog', 'public/legacy']) {
  if (!fs.existsSync(dir)) continue;
  for (const f of walk(dir)) {
    if (!/\.(png|jpe?g)$/i.test(f) || f.endsWith('backdrops/home.png') || fs.statSync(f).size < 150_000) continue;
    const png = /\.png$/i.test(f);
    const img = sharp(f).rotate().resize({ width: 1600, withoutEnlargement: true });
    const buf = await (png ? img.png({ palette: true, quality: 82, compressionLevel: 9 }) : img.jpeg({ quality: 78, mozjpeg: true })).toBuffer();
    const size = fs.statSync(f).size;
    before += size; after += Math.min(size, buf.length);
    if (buf.length < size) fs.writeFileSync(f, buf);
  }
}
console.log(`compressed ${(before / 1048576).toFixed(1)} MB -> ${(after / 1048576).toFixed(1)} MB`);
