import { createHash } from 'node:crypto';
import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';
import * as fontkit from 'fontkit';
import sharp from 'sharp';
import { renderAscii } from '../lib/ascii3d.js';
import { cards, sections } from './social-cards.mjs';

const root = new URL('../', import.meta.url);
const output = new URL('public/og/', root);
await mkdir(output, { recursive: true });

const W = 1200, H = 630, CX = W / 2;
// Messengers that show a small thumbnail crop the middle square, so the logo,
// headline and label all stay inside this width.
const SAFE = 590;
const accent = '#ff5235', ink = '#eceef2', muted = '#a9adb6';
const escape = text => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const round = value => Math.round(value * 100) / 100;

// Text is drawn as outlines of the site's own fonts. The build server has no
// system fonts, and SVG <text> rendered there as empty boxes.
const families = {};
for (const [family, file] of [['sans', 'inter-tight'], ['mono', 'jetbrains-mono']]) {
  families[family] = await Promise.all(['latin', 'cyrillic'].map(async subset =>
    ({ base: fontkit.create(await readFile(new URL(`public/fonts/${file}-${subset}.woff2`, root))), weights: new Map() })));
}
function fontFor(family, char, weight) {
  const code = char.codePointAt(0);
  const entry = families[family].find(({ base }) => base.hasGlyphForCodePoint(code));
  if (!entry) throw new Error(`No glyph for "${char}" in the ${family} font`);
  if (!entry.weights.has(weight)) entry.weights.set(weight, entry.base.getVariation({ wght: weight }));
  return entry.weights.get(weight);
}

// Returns outlines for one line with the baseline at y = 0 and the pen starting at x = 0.
function line(text, { family = 'sans', size, weight = 400, tracking = 0 }) {
  const runs = [];
  for (const char of text) {
    const font = fontFor(family, char, weight);
    if (runs.at(-1)?.font === font) runs.at(-1).text += char;
    else runs.push({ font, text: char });
  }
  let x = 0, paths = '';
  for (const { font, text: run } of runs) {
    const scale = size / font.unitsPerEm;
    const { glyphs, positions } = font.layout(run);
    glyphs.forEach((glyph, i) => {
      const d = glyph.path.toSVG();
      if (d) paths += `<path transform="translate(${round(x)} 0) scale(${scale} ${-scale})" d="${d}"/>`;
      x += positions[i].xAdvance * scale + tracking * size;
    });
  }
  return { paths, width: x - tracking * size };
}

// anchor: start | middle | end, relative to x.
function text(value, x, y, { fill = ink, anchor = 'start', ...style }) {
  const { paths, width } = line(value, style);
  const left = anchor === 'middle' ? x - width / 2 : anchor === 'end' ? x - width : x;
  return { width, left, svg: `<g fill="${fill}" transform="translate(${round(left)} ${y})">${paths}</g>` };
}

function symbol(x, y, size, fill) {
  const rays = Array.from({ length: 8 }, (_, i) => `<path d="M28 23h8V13l-8-8-6 6 6 6Z" transform="rotate(${i * 45} 32 32)"/>`).join('');
  return `<g fill="${fill}" transform="translate(${x} ${y}) scale(${size / 64})">${rays}</g>`;
}

// The 3D shape as a grid of mono glyphs: 6 x 10 px cells before scaling.
function figure(shape, scale, fill) {
  const knot = shape === 'knot';
  const cols = 88, rows = 52;
  const grid = renderAscii(shape, { cols, rows, scale: knot ? 7 : 20, yaw: -.38, pitch: .26, spin: knot ? .4 : -.08 }).split('\n');
  const font = fontFor('mono', '#', 700), unit = 10 / font.unitsPerEm;
  const glyphs = new Map();
  let uses = '';
  grid.forEach((row, r) => [...row].forEach((char, c) => {
    if (char === ' ') return;
    if (!glyphs.has(char)) glyphs.set(char, fontFor('mono', char, 700).glyphForCodePoint(char.codePointAt(0)).path.toSVG());
    uses += `<use xlink:href="#g${char.codePointAt(0)}" x="${c * 6 / unit}" y="${-(r * 10 + 8) / unit}"/>`;
  }));
  const defs = [...glyphs].map(([char, d]) => `<path id="g${char.codePointAt(0)}" d="${d}"/>`).join('');
  const width = cols * 6 * scale, height = rows * 10 * scale;
  return `<defs>${defs}</defs><g fill="${fill}" transform="translate(${round(CX - width / 2)} ${round(H / 2 - height / 2)}) scale(${scale * unit} ${-scale * unit})">${uses}</g>`;
}

function label(value, y) {
  const style = { family: 'mono', size: 25, weight: 500, tracking: .08, fill: muted };
  style.size = Math.min(25, 25 * (SAFE - 30) / line(value, style).width);
  const { width } = line(value, style);
  const left = CX - (width + 30) / 2;
  return `<rect x="${round(left)}" y="${y - 17}" width="15" height="15" fill="${accent}"/>` + text(value, left + 30, y, style).svg;
}

function backdrop(shape, scale, fill) {
  const ticks = Array.from({ length: 19 }, (_, i) => `M${60 + i * 60} 28v8`).join('');
  return `<defs><radialGradient id="glow" cx="50%" cy="46%" r="62%"><stop stop-color="#202329"/><stop offset="1" stop-color="#0b0c0e"/></radialGradient></defs>
    <rect width="${W}" height="${H}" fill="url(#glow)"/>
    ${figure(shape, scale, fill)}
    <path d="M28 28H1172V602H28Z${ticks}" stroke="#34363b" fill="none"/>
    <path d="M18 28h20M28 18v20M1162 28h20M1172 18v20M18 602h20M28 592v20M1162 602h20M1172 592v20" stroke="#c9cbd0" stroke-width="2"/>`;
}

function homeCard(tagline) {
  const size = 168;
  const wordmark = text('rootforce', CX, 352, { size, weight: 300, tracking: -.055, anchor: 'middle' });
  // The accent dashes cross "t", "f" and "o" at mid-height, as in the site hero.
  const k = wordmark.width / 1030, mid = 352 - size * .3;
  const dash = (x, y, width) => `M${round(wordmark.left + (457 + x) * k)} ${round(mid + y * k)}h${round(width * k)}v${round(11 * k)}h${round(-width * k)}z`;
  return backdrop('knot', 1.16, '#30333b')
    + symbol(CX - 44, 78, 88, ink)
    + wordmark.svg
    + `<path fill="${accent}" d="${dash(0, 12, 14)}${dash(38, 0, 68)}${dash(118, 12, 27)}"/>`
    + text(tagline, CX, 446, { size: 47, weight: 400, tracking: -.03, fill: '#d7dae0', anchor: 'middle' }).svg
    + label('rootforce.dev', 548);
}

function pageCard(shape, title, section) {
  const lines = title.split('/');
  const style = { weight: 500, tracking: -.03 };
  const widest = Math.max(...lines.map(value => line(value, { ...style, size: 100 }).width));
  const size = Math.min(lines.length > 1 ? 118 : 150, Math.floor(100 * SAFE / widest));
  const leading = size * 1.04;
  // Centre the block of cap-height lines on the card.
  const first = 322 + size * .36 - leading * (lines.length - 1) / 2;
  const brand = line('rootforce', { size: 42, weight: 550, tracking: -.06 });
  const lockup = CX - (48 + 10 + brand.width) / 2;
  return backdrop(shape, 1.08, '#5a261b')
    + symbol(lockup, 70, 48, ink)
    + text('rootforce', lockup + 58, 109, { size: 42, weight: 550, tracking: -.06 }).svg
    + lines.map((value, i) => text(value, CX, round(first + i * leading), { ...style, size, anchor: 'middle' }).svg).join('')
    + label(section.toUpperCase(), 548);
}

function cover(path, shape, title, locale) {
  const copy = sections[locale];
  const section = path === 'work' ? copy.studio : copy[path.split('/')[0]] || copy.studio;
  const body = path ? pageCard(shape, title, section) : homeCard(title);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${W}" height="${H}">${body}</svg>`;
  if (svg.includes('<text')) throw new Error('Social cards must not depend on system fonts');
  return sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer();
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
  const mark = await readFile(new URL('public/brand/rootforce-symbol.svg', root));
  await sharp(mark).resize(512, 512).png().toFile(new URL('public/brand/rootforce-logo.png', root).pathname);
  await copyFile(new URL('public' + manifest['/'], root), new URL('public/brand/rootforce-social.png', root));
}
console.log(`Generated social metadata for ${Object.keys(manifest).length} URLs.`);
