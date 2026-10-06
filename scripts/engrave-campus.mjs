// Turns the campus photograph into a one-colour line engraving for the footer.
// Cream lines are drawn; the ink is transparent, so the footer's navy (and its grain) shows through,
// and the sky becomes the footer itself.
//
//   node scripts/engrave-campus.mjs [output.png] [--period=6] [--edges=0.22] [--hatch=0.62]
import sharp from 'sharp';

const args = Object.fromEntries(process.argv.slice(2).filter((a) => a.startsWith('--')).map((a) => a.slice(2).split('=')));
const output = process.argv.slice(2).find((a) => !a.startsWith('--')) ?? 'public/images/campus-engraving.png';
const period = Number(args.period ?? 6); // line spacing in output pixels
const edgeThreshold = Number(args.edges ?? 0.22); // lower draws more outlines
const hatchFrom = Number(args.hatch ?? 0.62); // darkness above which cross-hatching starts
const cream = [246, 241, 233]; // the footer's paper tone (#f6f1e9)

// The façade from its cornices down to the pavement; the street below adds nothing.
const crop = { left: Number(args.left ?? 0), top: 110, width: Number(args.width ?? 2200), height: 1000 };
const source = sharp('public/images/campus.webp').extract(crop).resize({ width: Number(args.out ?? crop.width) });
const { data: rgb, info } = await source.clone().removeAlpha().raw().toBuffer({ resolveWithObject: true });
const { width, height } = info;
const size = width * height;

// Luminance, stretched between the 2nd and 98th percentiles so the engraving uses its full range.
const lum = new Float32Array(size);
for (let i = 0; i < size; i++) lum[i] = (0.2126 * rgb[i * 3] + 0.7152 * rgb[i * 3 + 1] + 0.0722 * rgb[i * 3 + 2]) / 255;
const sorted = Float32Array.from(lum).sort();
const lo = sorted[Math.floor(size * 0.02)], hi = sorted[Math.floor(size * 0.98)];
for (let i = 0; i < size; i++) lum[i] = Math.min(1, Math.max(0, (lum[i] - lo) / (hi - lo)));

// Separable box blur, repeated three times (close to a Gaussian).
function blur(values, radius) {
  let a = Float32Array.from(values), b = new Float32Array(size);
  for (let pass = 0; pass < 3; pass++) {
    for (let y = 0; y < height; y++) {
      let sum = 0;
      for (let x = -radius; x <= radius; x++) sum += a[y * width + Math.min(width - 1, Math.max(0, x))];
      for (let x = 0; x < width; x++) {
        b[y * width + x] = sum / (2 * radius + 1);
        sum += a[y * width + Math.min(width - 1, x + radius + 1)] - a[y * width + Math.max(0, x - radius)];
      }
    }
    for (let x = 0; x < width; x++) {
      let sum = 0;
      for (let y = -radius; y <= radius; y++) sum += b[Math.min(height - 1, Math.max(0, y)) * width + x];
      for (let y = 0; y < height; y++) {
        a[y * width + x] = sum / (2 * radius + 1);
        sum += b[Math.min(height - 1, y + radius + 1) * width + x] - b[Math.max(0, y - radius) * width + x];
      }
    }
  }
  return a;
}

// Sky: grown down from the top edge through bright pixels that are bluish or neutral, so the pale haze
// near the horizon is caught while bluish window panes enclosed by brick are not. Softened so the roofline
// does not stair-step.
const skyLike = (i) => {
  const r = rgb[i * 3], g = rgb[i * 3 + 1], b = rgb[i * 3 + 2];
  return b > 165 && b - r > 6 && g - r > -4;
};
const skyRaw = new Float32Array(size);
const queue = [];
for (let x = 0; x < width; x++) if (skyLike(x)) { skyRaw[x] = 1; queue.push(x); }
while (queue.length) {
  const i = queue.pop(), x = i % width;
  for (const n of [i - width, i + width, x > 0 ? i - 1 : -1, x < width - 1 ? i + 1 : -1]) {
    if (n >= 0 && n < size && !skyRaw[n] && skyLike(n)) { skyRaw[n] = 1; queue.push(n); }
  }
}
const sky = blur(skyRaw, 1);

const tone = blur(lum, 1); // shading, lightly smoothed
const wave = blur(lum, 9); // slow brightness field that bends the lines like a burin following form
const detail = blur(lum, 0);

const out = Buffer.alloc(size * 4);
for (let y = 0; y < height; y++) {
  for (let x = 0; x < width; x++) {
    const i = y * width + x;
    const dark = Math.pow(1 - tone[i], Number(args.gamma ?? 1.6)); // >1 lifts midtones towards cream

    // Main horizontal lines: thickness follows darkness; anti-aliased over about one pixel.
    const phase = (y + wave[i] * period * 1.6) / period;
    const s = Math.abs((phase - Math.floor(phase)) - 0.5);
    let ink = Math.min(1, Math.max(0, (dark * 0.5 - s) * period));

    // Cross-hatching at 45° in the deepest shadows.
    if (dark > hatchFrom) {
      const p2 = (x + y) / (period * 1.15);
      const s2 = Math.abs((p2 - Math.floor(p2)) - 0.5);
      ink = Math.max(ink, Math.min(1, Math.max(0, ((dark - hatchFrom) * 0.9 - s2) * period)));
    }

    // Outlines from the image gradient keep windows, cornices and railings legible.
    if (x > 0 && y > 0 && x < width - 1 && y < height - 1) {
      const gx = detail[i + 1] - detail[i - 1], gy = detail[i + width] - detail[i - width];
      const edge = Math.hypot(gx, gy);
      if (edge > edgeThreshold) ink = Math.max(ink, Math.min(1, (edge - edgeThreshold) * 6));
    }

    const alpha = (1 - ink) * (1 - sky[i]);
    out[i * 4] = cream[0]; out[i * 4 + 1] = cream[1]; out[i * 4 + 2] = cream[2];
    out[i * 4 + 3] = Math.round(alpha * 255);
  }
}

await sharp(out, { raw: { width, height, channels: 4 } }).png({ compressionLevel: 9 }).toFile(output);
console.log(`${output}: ${width}×${height}, period ${period}px`);
