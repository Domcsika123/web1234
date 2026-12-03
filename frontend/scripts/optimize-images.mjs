/* Converts the generated source images in assets-src/ into what the site serves:
     assets-src/<name>.webp|png  ->  public/images/<name>.webp      (max 1600 px wide)
                                     public/images/<name>-800.webp  (800 px, mobile srcset)
   and for every *-hero image an Open Graph card:
                                     public/images/og/<slug>.jpg    (1200x630)
   The home/overview hero (auracode-hero) also becomes the default OG image
   public/images/og/auracode.jpg. Run: npm run images */

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.join(root, 'assets-src');
const OUT = path.join(root, 'public/images');
const OG = path.join(OUT, 'og');
await fs.mkdir(OG, { recursive: true });

const files = (await fs.readdir(SRC)).filter((f) => /\.(webp|png|jpe?g)$/i.test(f));
if (!files.length) console.log('No source images in assets-src/');

for (const file of files) {
  const name = path.parse(file).name;
  const input = path.join(SRC, file);
  const meta = await sharp(input).metadata();

  const full = await sharp(input).resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 78, effort: 6 }).toFile(path.join(OUT, `${name}.webp`));
  const small = await sharp(input).resize({ width: 800 }).webp({ quality: 74, effort: 6 }).toFile(path.join(OUT, `${name}-800.webp`));
  console.log(`${name}: ${meta.width}x${meta.height} -> ${full.width}x${full.height} ${(full.size / 1024).toFixed(0)} KB, 800w ${(small.size / 1024).toFixed(0)} KB`);

  if (name.endsWith('-hero')) {
    const slug = name.replace(/-hero$/, '');
    const ogName = slug === 'auracode' ? 'auracode' : slug;
    const og = await sharp(input)
      .resize({ width: 1200, height: 630, fit: 'cover', position: 'centre' })
      .jpeg({ quality: 82, mozjpeg: true })
      .toFile(path.join(OG, `${ogName}.jpg`));
    console.log(`  og/${ogName}.jpg ${(og.size / 1024).toFixed(0)} KB`);
  }
}
