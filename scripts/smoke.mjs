// Draws the smoke behind the portrait: blue-grey for dark mode, morning mist (blue and gold) for light mode. They are plain images, so the browser only has to move them.
// Run with: node scripts/smoke.mjs
import sharp from 'sharp';

const size = 640;
const fade = (t) => t * t * (3 - 2 * t);

function noise(seed) {
  const at = (x, y) => { const n = Math.sin(x * 127.1 + y * 311.7 + seed * 74.7) * 43758.5453; return n - Math.floor(n); };
  const smooth = (x, y) => {
    const a = Math.floor(x), b = Math.floor(y), u = fade(x - a), v = fade(y - b);
    return (at(a, b) * (1 - u) + at(a + 1, b) * u) * (1 - v) + (at(a, b + 1) * (1 - u) + at(a + 1, b + 1) * u) * v;
  };
  return (x, y) => { let sum = 0, k = 0.5; for (let i = 0; i < 5; i++) { sum += smooth(x, y) * k; x = x * 2.03 + 9.1; y = y * 2.03 + 3.7; k /= 2; } return sum; };
}

const night = (p) => [150 + 40 * p, 172 + 36 * p, 212 + 24 * p];
const blue = (p) => [92 + 50 * p, 132 + 45 * p, 196 + 30 * p];
const gold = (p) => [240 + 10 * p, 164 + 40 * p, 84 + 50 * p];
for (const [name, seed, zoom, tint] of [['a', 3, 3.1, night], ['b', 11, 4.2, night], ['day-a', 3, 3.1, blue], ['day-b', 11, 4.2, gold]]) {
  const f = noise(seed), out = Buffer.alloc(size * size * 4);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = (x / size) * zoom, v = (y / size) * zoom;
      const p = f(u, v), q = f(u + 5.2, v + 1.3);           // bend the noise with itself to get curls
      const curl = f(u + 2.6 * p, v + 2.6 * q);
      const edge = Math.max(0, 1 - Math.hypot(x / size - 0.5, y / size - 0.5) * 2); // nothing touches the border
      const a = Math.max(0, curl - 0.27) * 2.9 * fade(Math.min(1, edge * 1.25));
      out.set([...tint(p), Math.min(1, a) * 255 + Math.random() - 0.5], (y * size + x) * 4);
    }
  }
  await sharp(out, { raw: { width: size, height: size, channels: 4 } }).webp({ quality: 55, alphaQuality: 100 }).toFile(`public/img/smoke-${name}.webp`);
}
console.log('Smoke drawn.');
