// Turns photo/rehan.png (transparent background) into the web versions the site uses:
// a day photo, and a night photo lit by the bulb from the upper right.
// The night light is baked in, so the browser has nothing to calculate.
// Run with: npm run photo
import sharp from 'sharp';

const source = process.argv[2] ?? 'photo/rehan.png';
const { hasAlpha, width, height } = await sharp(source).metadata();
if (!hasAlpha) console.warn('Warning: this photo has no transparent background, so a box will show around you.');

const layer = (stops, at) => Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><radialGradient id="g" gradientUnits="userSpaceOnUse" ${at}>${stops}</radialGradient><rect width="100%" height="100%" fill="url(#g)"/></svg>`);
const at = `cx="${width * 1.02}" cy="${height * 0.06}" r="${height * 0.95}"`;
const shadow = layer('<stop stop-color="#fff0d8"/><stop offset=".5" stop-color="#e6d9cf"/><stop offset="1" stop-color="#6f7fae"/>', at);
const glow = layer('<stop stop-color="#ffb04a" stop-opacity=".5"/><stop offset=".6" stop-color="#ff9a3a" stop-opacity="0"/>', at);

/* A thin warm edge on the side that faces the bulb: the body outline minus the same outline moved away from the light. */
const alpha = await sharp(source).ensureAlpha().extractChannel(3).raw().toBuffer();
const moved = await sharp(alpha, { raw: { width, height, channels: 1 } }).blur(9).extractChannel(0).raw().toBuffer();
const rim = Buffer.alloc(width * height * 4);
for (let y = 0; y < height; y++) {
  for (let x = 0; x < width; x++) {
    const from = Math.max(0, y - 7) * width + Math.min(width - 1, x + 11);
    const i = y * width + x;
    const near = Math.max(0, 1 - Math.hypot(x - width, y) / (height * 0.95)); // fades away from the bulb
    rim.set([255, 190, 112, (alpha[i] / 255) * Math.max(0, 255 - moved[from] * 1.02) * 0.75 * near], i * 4);
  }
}
const night = await sharp(source).ensureAlpha()
  .composite([
    { input: shadow, blend: 'multiply' }, { input: glow, blend: 'soft-light' },
    { input: rim, raw: { width, height, channels: 4 }, blend: 'screen' }, { input: source, blend: 'dest-in' },
  ])
  .png().toBuffer();

for (const w of [600, 1100]) {
  for (const [name, input] of [['day', source], ['night', night]]) {
    await sharp(input).resize({ width: w, withoutEnlargement: true }).webp({ quality: 82 }).toFile(`public/img/rehan-${name}-${w}.webp`);
  }
}
console.log('Photos updated.');
