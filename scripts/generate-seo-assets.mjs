import { createHash } from 'node:crypto';
import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';
import sharp from 'sharp';
import { renderAscii } from '../lib/ascii3d.js';
import { cards, sections } from './social-cards.mjs';

const root = new URL('../', import.meta.url);
const output = new URL('public/og/', root);
await mkdir(output, { recursive: true });
const symbol = await readFile(new URL('public/brand/rootforce-symbol.svg', root), 'utf8');
const mark = symbol.replace(/<svg[^>]*>/, '').replace('</svg>', '').replace('#0c1015', '#e9eaec');
const accent = '#ff5235';
const svg = (width, height, body) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">${body}</svg>`);
const escape = text => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

function figure(shape) {
  const knot = shape === 'knot';
  const lines = renderAscii(shape, {
    cols: 88, rows: 52, scale: knot ? 7 : 20, yaw: -.38, pitch: .26, spin: knot ? .4 : -.08,
  }).split('\n');
  return `<g font-family="monospace" font-size="10" font-weight="bold" fill="${knot ? '#727988' : accent}" xml:space="preserve">
    ${lines.map((line, i) => `<text x="0" y="${10 + i * 10}">${escape(line)}</text>`).join('')}
  </g>`;
}

// Measure the rendered ink before scaling so long words also fit on Linux and macOS.
async function lettering(text, size, maxWidth, weight = 500) {
  const lines = text.split('/');
  const source = svg(4200, 270 * lines.length + 100, lines.map((line, i) =>
    `<text x="16" y="${255 + 270 * i}" font-family="Arial, Liberation Sans, sans-serif"
      font-weight="${weight}" font-size="240" letter-spacing="-10" fill="#eceef2">${escape(line)}</text>`
  ).join(''));
  const ink = await sharp(source).trim().png().toBuffer();
  const { data, info } = await sharp(ink).resize(maxWidth, size, { fit: 'inside' }).png().toBuffer({ resolveWithObject: true });
  return { input: data, width: info.width, height: info.height };
}

async function cover(path, shape, title, locale) {
  const home = !path;
  const section = path.split('/')[0];
  const copy = sections[locale];
  const label = home ? title : path === 'work' ? copy.studio : copy[section] || copy.studio;
  const placement = home ? 'translate(327 10) scale(1.05)' : 'translate(655 80) scale(.9)';
  const ticks = Array.from({ length: 19 }, (_, i) => `M${60 + i * 60} 28v8`).join('');
  const frame = svg(1200, 630, `
    <defs><radialGradient id="glow"><stop stop-color="#1d1f24"/><stop offset="1" stop-color="#0b0c0e"/></radialGradient></defs>
    <rect width="1200" height="630" fill="url(#glow)"/>
    <path d="M28 28H1172V602H28Z${ticks}" stroke="#393b40" fill="none"/>
    <path d="M18 28h20M28 18v20M1162 28h20M1172 18v20M18 602h20M28 592v20M1162 602h20M1172 592v20" stroke="#ccc" stroke-width="2"/>
    <g transform="${placement}">${figure(shape)}</g>
    <g transform="translate(67 65) scale(.83)">${mark}</g>
    <g font-family="monospace" font-size="21" fill="#bcbfc7">
      <text x="1127" y="99" text-anchor="end">[ ${locale.toUpperCase()} ]</text>
      <rect x="76" y="538" width="13" height="13" fill="${accent}"/>
      <text x="104" y="552">${escape(label.toUpperCase())}</text>
      <path d="M1080 554l34 -34m-29 0h29v29" fill="none" stroke="${accent}" stroke-width="5"/>
    </g>`);
  const layers = [];
  if (home) {
    const wordmark = await lettering('rootforce', 222, 1030, 300);
    layers.push({ input: wordmark.input, left: Math.round((1200 - wordmark.width) / 2), top: Math.round(310 - wordmark.height / 2) });
    layers.push({ input: svg(145, 24, `<path fill="${accent}" d="M0 12h14v10H0zM38 0h68v10H38zM118 12h27v10h-27z"/>`), left: 542, top: 334 });
  } else {
    const brand = await lettering('rootforce', 39, 220);
    layers.push({ input: brand.input, left: 134, top: 72 });
    const heading = await lettering(title, title.includes('/') ? 220 : 158, 550);
    layers.push({ input: heading.input, left: 72, top: Math.round(315 - heading.height / 2) });
  }
  return sharp(frame).composite(layers).png({ compressionLevel: 9 }).toBuffer();
}

const manifest = {};
async function save(name, png) {
  const hash = createHash('sha256').update(png).digest('hex').slice(0, 12);
  const filename = `${name}-${hash}.png`;
  await writeFile(new URL(filename, output), png);
  return '/og/' + filename;
}
const locales = ['en', 'de', 'ru'];
const prefix = locale => locale === 'en' ? '/' : '/' + locale + '/';
for (const [path, shape, ...titles] of cards) {
  for (const [i, locale] of locales.entries()) {
    const png = await cover(path, shape, titles[i], locale);
    const key = prefix(locale) + (path ? path + '/' : '');
    manifest[key] = await save(locale + '-' + (path || 'home').replaceAll('/', '-'), png);
  }
}

// Keep the existing editorial art for individual articles in every language.
const posts = JSON.parse(await readFile(new URL('lib/blog/en.json', root), 'utf8'));
for (const slug of Object.keys(posts)) {
  const image = await save('article-' + slug, await readFile(new URL('public/blog/' + slug + '.png', root)));
  for (const locale of locales) manifest[prefix(locale) + 'blog/' + slug + '/'] = image;
}
await writeFile(new URL('lib/social-images.json', root), JSON.stringify(manifest, null, 2) + '\n');
if (process.argv.includes('--brand')) {
  await sharp(Buffer.from(symbol)).resize(512, 512).png().toFile(new URL('public/brand/rootforce-logo.png', root).pathname);
  await copyFile(new URL('public' + manifest['/'], root), new URL('public/brand/rootforce-social.png', root));
}
console.log(`Generated social metadata for ${Object.keys(manifest).length} URLs.`);
