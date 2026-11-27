// Writes labelled image placeholders to public/images. They mark where the
// brand's official photography goes - replace each file with a real photo
// (same name, or update src/brand/brand.ts). Never draw the product instead.
import { mkdirSync, writeFileSync } from 'node:fs';

const slots = [
  ['hero-portrait.svg', 1200, 1500, 'Hero · studio shot, dark background', '4:5 portrait'],
  ['exterior-front34.svg', 1600, 900, 'Exterior · 3/4 front', '16:9'],
  ['exterior-front.svg', 1600, 900, 'Exterior · front', '16:9'],
  ['exterior-side.svg', 1600, 900, 'Exterior · side', '16:9'],
  ['exterior-rear.svg', 1600, 900, 'Exterior · rear', '16:9'],
  ['detail.svg', 1200, 1200, 'Detail · wheel, light or badge', '1:1'],
  ['interior.svg', 1200, 1200, 'Interior · cockpit', '1:1'],
  ['lifestyle.svg', 1600, 900, 'Lifestyle · on the road', '16:9']
];

const svg = (
  w,
  h,
  title,
  ratio
) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#26241f"/>
      <stop offset="1" stop-color="#0c0c0d"/>
    </linearGradient>
  </defs>
  <rect width="${w}" height="${h}" fill="url(#g)"/>
  <rect x="${w * 0.04}" y="${h * 0.04}" width="${w * 0.92}" height="${h * 0.92}" fill="none" stroke="#c9a46a" stroke-opacity="0.35" stroke-width="3" stroke-dasharray="18 14"/>
  <g fill="none" stroke="#c9a46a" stroke-opacity="0.6" stroke-width="4" transform="translate(${w / 2 - 40} ${h / 2 - 110})">
    <rect x="0" y="0" width="80" height="60" rx="8"/><circle cx="40" cy="30" r="14"/><path d="M26 0 L32 -10 H48 L54 0"/>
  </g>
  <text x="50%" y="${h / 2 + 10}" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="${Math.round(w / 26)}" fill="#e6e4df">${title}</text>
  <text x="50%" y="${h / 2 + 10 + w / 20}" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="${Math.round(w / 44)}" fill="#9a9a9f">${ratio} · replace with the brand's official photography</text>
</svg>
`;

mkdirSync('public/images', { recursive: true });
for (const [file, w, h, title, ratio] of slots) writeFileSync(`public/images/${file}`, svg(w, h, title, ratio));
console.log(`${slots.length} placeholders written to public/images`);
