// Renders the default share image (public/og.png, 1200x630) from the SVG below.
// Run once after changing the wording: `node scripts/og-image.mjs`. Needs the Inter font installed;
// any sans-serif works as a fallback. The page title rule (no employer name) applies here too.
import sharp from 'sharp';

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#07150e"/>
  <g fill="none" stroke="#6ee7a8" stroke-opacity="0.14" stroke-width="3">
    <rect x="40" y="40" width="1120" height="550" rx="6"/>
    <line x1="840" y1="40" x2="840" y2="590"/>
    <circle cx="840" cy="315" r="110"/>
    <rect x="1010" y="180" width="150" height="270"/>
    <rect x="1100" y="250" width="60" height="130"/>
  </g>
  <circle cx="840" cy="315" r="7" fill="#6ee7a8" fill-opacity="0.5"/>
  <text x="96" y="150" font-family="Inter, DejaVu Sans, sans-serif" font-size="26" font-weight="600" letter-spacing="4" fill="#6ee7a8">JMENDOZAPEREZ.DEV</text>
  <text x="96" y="260" font-family="Inter Display, Inter, DejaVu Sans, sans-serif" font-size="78" font-weight="800" fill="#e7f6ec">Juan Sebastián</text>
  <text x="96" y="345" font-family="Inter Display, Inter, DejaVu Sans, sans-serif" font-size="78" font-weight="800" fill="#e7f6ec">Mendoza</text>
  <text x="96" y="430" font-family="Inter, DejaVu Sans, sans-serif" font-size="34" font-weight="500" fill="#e7f6ec">Senior Software Engineer</text>
  <text x="96" y="480" font-family="Inter, DejaVu Sans, sans-serif" font-size="34" font-weight="400" fill="#9fc7ae">AI features end to end, from the interface to the evals</text>
</svg>`;

await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(new URL('../public/og.png', import.meta.url).pathname);
console.log('Wrote public/og.png');
