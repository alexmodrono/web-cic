// Prepares the footer illustration (source/illustrations/campus.svg) for the web:
// moves its blue-and-cream palette onto the site's navy and paper, drops the provenance block the
// browser does not need, and rounds coordinates. The original, with its content credentials, stays in
// source/.
//
//   node scripts/prepare-campus-illustration.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import sharp from 'sharp';

const input = 'source/illustrations/campus.svg';
const output = 'public/images/campus-illustration.svg';

const hex = (value) => [1, 3, 5].map((i) => parseInt(value.slice(i, i + 2), 16));
const toHex = (rgb) => `#${rgb.map((v) => Math.round(Math.min(255, Math.max(0, v))).toString(16).padStart(2, '0')).join('')}`;

// The footer ends where the building meets the ground: the street below the plinth is cropped away, and a
// thin cream seam joins the plinth to the footer's cream base bar.
const width = 1376, base = 648, ground = 4;

// Every colour in the artwork lies between its blue (the sky) and its cream. Each is moved by the same
// fraction of the way between the site's navy and paper, keeping the small shifts that give it texture.
const sourceBlue = hex('#0F3D8E'), sourceCream = hex('#F3E6CD');
const siteNavy = hex('#002147'), siteCream = hex('#F3EADA');
const axis = sourceCream.map((v, i) => v - sourceBlue[i]);
const axisLength = axis.reduce((sum, v) => sum + v * v, 0);

function recolour(value) {
  const colour = hex(value);
  const t = Math.min(1, Math.max(0, colour.reduce((sum, v, i) => sum + (v - sourceBlue[i]) * axis[i], 0) / axisLength));
  return toHex(colour.map((v, i) => v + (1 - t) * (siteNavy[i] - sourceBlue[i]) + t * (siteCream[i] - sourceCream[i])));
}

let svg = readFileSync(input, 'utf8');
const before = svg.length;
svg = svg
  .replace(/<metadata>[\s\S]*?<\/metadata>/, '')
  .replace(/(fill|stop-color)="(#[0-9A-Fa-f]{6})"/g, (_, attribute, value) => `${attribute}="${recolour(value)}"`)
  // A tenth of a unit is far below a screen pixel at any size the footer uses.
  .replace(/-?\d+\.\d{2,}/g, (number) => String(Math.round(Number(number) * 10) / 10))
  .replace(/height="768" viewBox="0 0 1376 768"/, `height="${base + ground}" viewBox="0 0 ${width} ${base + ground}"`)
  .replace(/<\/svg>\s*$/, `<rect x="0" y="${base - 2}" width="${width}" height="${ground + 2}" fill="${toHex(siteCream)}"/></svg>`);
if (!svg.includes(`viewBox="0 0 ${width} ${base + ground}"`)) throw new Error('The source viewBox changed; update the crop.');

writeFileSync(output, svg);
console.log(`${output}: ${Math.round(before / 1024)} KB → ${Math.round(svg.length / 1024)} KB`);

// Phones show only the corner tower (object-position 80% in the footer CSS). A raster of that part, from
// 20% to 95% of the width, is far lighter to decode than thousands of vector paths.
const crop = { from: 0.2, to: 0.95 };
for (const pixels of [800, 1400]) {
  const scale = pixels / ((crop.to - crop.from) * width);
  const full = await sharp(Buffer.from(svg), { density: 72 * scale }).png().toBuffer({ resolveWithObject: true });
  const file = `public/images/campus-illustration-tower-${pixels}.webp`;
  const { size } = await sharp(full.data)
    .extract({ left: Math.round(crop.from * full.info.width), top: 0, width: pixels, height: full.info.height })
    .webp({ quality: 78, effort: 6 }).toFile(file);
  console.log(`${file}: ${Math.round(size / 1024)} KB`);
}
