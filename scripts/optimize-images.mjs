// Usage: node scripts/optimize-images.mjs public/images/projects/new.png ...
// Writes a .webp next to each input (q80, max 1200px wide). Point data files at the .webp, delete the original.
import sharp from 'sharp';
for (const file of process.argv.slice(2)) {
  const out = file.replace(/\.(png|jpe?g)$/i, '.webp');
  const info = await sharp(file).resize({ width: 1200, withoutEnlargement: true }).webp({ quality: 80 }).toFile(out);
  console.log(`${out} ${(info.size / 1024).toFixed(0)} KB ${info.width}x${info.height}`);
}
