// Regenerates public/og.png (1200×630), public/apple-touch-icon.png (180×180) and one
// share image (1200×630) for each article whose frontmatter sets `image: "/og/<slug>.png"`,
// from inline SVG using sharp (bundled with Astro). Run: bun run images
import { mkdirSync, readdirSync, readFileSync } from 'node:fs';
import sharp from 'sharp';
import { PERSON } from '../src/consts';

const BG = '#0F1113';
const TEXT = '#E6E4DF';
const MUTED = '#8B9096';
const RULE = '#24282C';
const ACCENT = '#3DD6A3';
const SANS = 'Helvetica Neue, Helvetica, Arial, sans-serif';
const MONO = 'Menlo, Monaco, Courier New, monospace';

const og = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="${BG}"/>
  <text x="96" y="150" font-family="${MONO}" font-size="24" letter-spacing="3" fill="${ACCENT}">// MOHAMEDAZOUZ.COM</text>
  <text x="96" y="300" font-family="${SANS}" font-size="92" font-weight="700" fill="${TEXT}">${PERSON.name}<tspan fill="${ACCENT}" font-weight="400"> ▍</tspan></text>
  <text x="96" y="380" font-family="${SANS}" font-size="40" fill="${TEXT}">Engineering Leader · Agentic AI</text>
  <text x="96" y="436" font-family="${SANS}" font-size="34" fill="${MUTED}">Platforms at scale · People and culture first</text>
  <line x1="96" y1="510" x2="1104" y2="510" stroke="${RULE}" stroke-width="2"/>
  <text x="96" y="560" font-family="${MONO}" font-size="24" letter-spacing="2" fill="${MUTED}">LONDON, UK</text>
  <circle cx="1092" cy="552" r="9" fill="${ACCENT}"/>
</svg>`;

const icon = `
<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 32 32">
  <rect width="32" height="32" fill="${BG}"/>
  <path fill="${ACCENT}" d="M7 23V9h3.2l5.8 8.2L21.8 9H25v14h-3v-9.2l-5 7h-.1l-5-7V23z"/>
</svg>`;

await sharp(Buffer.from(og)).png({ compressionLevel: 9 }).toFile('public/og.png');
await sharp(Buffer.from(icon), { density: 450 }).resize(180, 180).png().toFile('public/apple-touch-icon.png');
console.log('Generated public/og.png and public/apple-touch-icon.png');

// ---------- Article share images ----------
const ARTICLES = 'src/content/articles';
const MAX_WIDTH = 1008; // 1200 minus the 96px margins
const MAX_SIZE = 84;
const MIN_SIZE = 60; // smaller is hard to read in a thumbnail

const escapeXml = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// Frontmatter strings are double-quoted, so they parse as JSON.
const field = (md: string, name: string): string | undefined => {
  const value = md.split(/^---$/m)[1]?.match(new RegExp(`^${name}:\\s*(".*")\\s*$`, 'm'))?.[1];
  return value && JSON.parse(value);
};

// One line per sentence, or two lines of similar length for a single sentence.
const splitTitle = (title: string): string[] => {
  const sentences = title.split(/(?<=[.?!])\s+/);
  if (sentences.length > 1) return sentences;
  const words = title.split(' ');
  const longest = (i: number) => Math.max(words.slice(0, i).join(' ').length, words.slice(i).join(' ').length);
  const splits = words.map((_, i) => i).slice(1);
  if (splits.length === 0) return [title];
  const at = splits.reduce((best, i) => (longest(i) < longest(best) ? i : best));
  return [words.slice(0, at).join(' '), words.slice(at).join(' ')];
};

const titleText = (line: string, x: number, y: number, size: number) =>
  `<text x="${x}" y="${y}" font-family="${SANS}" font-size="${size}" font-weight="700" fill="${TEXT}">${escapeXml(line)}</text>`;

const measure = async (line: string, size: number): Promise<number> => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="4000" height="200"><rect width="4000" height="200" fill="${BG}"/>${titleText(line, 20, 130, size)}</svg>`;
  const { info } = await sharp(Buffer.from(svg)).trim().toBuffer({ resolveWithObject: true });
  return info.width;
};

mkdirSync('public/og', { recursive: true });
for (const file of readdirSync(ARTICLES).filter((f) => f.endsWith('.md'))) {
  const md = readFileSync(`${ARTICLES}/${file}`, 'utf8');
  const path = `/og/${file.replace(/\.md$/, '.png')}`;
  if (field(md, 'image') !== path) continue;
  const title = field(md, 'title');
  if (!title) throw new Error(`${file}: title must be a double-quoted string`);

  const lines = splitTitle(title);
  const widest = Math.max(...(await Promise.all(lines.map((l) => measure(l, MAX_SIZE)))));
  const size = Math.min(MAX_SIZE, Math.floor((MAX_SIZE * MAX_WIDTH) / widest));
  if (lines.length > 2 || size < MIN_SIZE) throw new Error(`${file}: title is too long for the share image`);

  const lineHeight = Math.round(size * 1.2);
  const first = lines.length === 1 ? 330 : 290;
  const byline = first + lineHeight * (lines.length - 1) + 110;
  const card = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="${BG}"/>
  <text x="96" y="150" font-family="${MONO}" font-size="24" letter-spacing="3" fill="${ACCENT}">// MOHAMEDAZOUZ.COM</text>
  ${lines.map((l, i) => titleText(l, 96, first + i * lineHeight, size)).join('\n  ')}
  <text x="96" y="${byline}" font-family="${SANS}" font-size="40" fill="${MUTED}">${PERSON.name}</text>
</svg>`;
  await sharp(Buffer.from(card)).png({ compressionLevel: 9 }).toFile(`public${path}`);
  console.log(`Generated public${path} (title ${size}px)`);
}
