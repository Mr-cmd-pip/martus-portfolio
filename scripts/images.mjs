// Screenshot variants (AVIF + WebP at 640/1200/2400 wide) and the size manifest the site reads.
// Usage: node scripts/images.mjs                       rebuild missing variants and src/data/images.json
//        node scripts/images.mjs name=path/shot.png    also (re)import a source as public/images/projects/name.webp
import { existsSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const dir = fileURLToPath(new URL('../public/images/projects/', import.meta.url));
const webp = { quality: 82 };
const avif = { quality: 55, effort: 5 };
const variant = /-(640|2400)$/;

for (const arg of process.argv.slice(2)) {
  const [name, src] = arg.split('=');
  for (const f of readdirSync(dir)) if (f.replace(/(-640|-2400)?\.(webp|avif)$/, '') === name) rmSync(dir + f);
  const { width } = await sharp(src).metadata();
  await sharp(src).resize({ width: 1200, withoutEnlargement: true }).webp(webp).toFile(`${dir}${name}.webp`);
  if (width > 640) await sharp(src).resize({ width: 640 }).webp(webp).toFile(`${dir}${name}-640.webp`);
  if (width > 1200) await sharp(src).resize({ width: 2400, withoutEnlargement: true }).webp(webp).toFile(`${dir}${name}-2400.webp`);
}

const manifest = {};
for (const f of readdirSync(dir).filter((x) => x.endsWith('.webp')).sort()) {
  const name = f.slice(0, -5);
  if (variant.test(name)) continue;
  const { width: w, height: h } = await sharp(dir + f).metadata();
  if (w > 640 && !existsSync(`${dir}${name}-640.webp`)) await sharp(dir + f).resize({ width: 640 }).webp(webp).toFile(`${dir}${name}-640.webp`);
  const files = [];
  for (const suffix of ['-640', '', '-2400']) {
    const src = `${dir}${name}${suffix}.webp`;
    if (!existsSync(src)) continue;
    const width = (await sharp(src).metadata()).width;
    if (!existsSync(`${dir}${name}${suffix}.avif`)) await sharp(src).avif(avif).toFile(`${dir}${name}${suffix}.avif`);
    files.push([width, `${name}${suffix}`]);
  }
  manifest[`/images/projects/${f}`] = { w, h, files };
}
writeFileSync(new URL('../src/data/images.json', import.meta.url), `${JSON.stringify(manifest, null, 1)}\n`);
console.log(`${Object.keys(manifest).length} images`);
