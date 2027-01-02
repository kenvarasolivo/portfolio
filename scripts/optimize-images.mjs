// Resizes + converts the PNG screenshots in public/images to WebP, in place.
//
// You never need to run this by hand: `npm run dev` and `npm run build` both
// trigger it via npm's pre- hooks. Drop a new screenshot into public/images as
// a .png with the same filename and the next build picks it up.
//
// The .png originals stay in public/images as the editable source of truth.
// They'd normally ship too - Vite copies public/ verbatim - so the Vite config
// strips *.png out of dist/images at the end of the build. Only WebP is served.
//
// Compare contents, since checkout timestamps can make stale WebPs look fresh.
// A clean checkout without a local cache always regenerates all images.
import sharp from 'sharp';
import { createHash } from 'node:crypto';
import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const IMAGES_DIR = path.resolve('public/images');
const CACHE_FILE = path.resolve('node_modules/.cache/portfolio-images.json');
const hash = (data) => createHash('sha256').update(data).digest('hex');
// Include encoder versions and this script so changes to resize rules invalidate the cache.
const version = hash(await readFile(new URL(import.meta.url))) + JSON.stringify(sharp.versions);

async function loadCache() {
  try {
    const cache = JSON.parse(await readFile(CACHE_FILE, 'utf8'));
    if (cache?.version === version) return cache.images ?? {};
  } catch (error) {
    if (error.code !== 'ENOENT' && !(error instanceof SyntaxError)) throw error;
  }
  return {};
}

// Max width per image, at ~2x its largest rendered size for retina.
// The two-up project grid renders cards up to ~800px wide; the exploration
// carousel cards are 360px; the portrait column caps at 384px.
const MAX_WIDTH = {
  'formalken.png': 900,
  'kenportrait.JPG': 900,
  'project/cinescope.png': 800,
  'project/laferrari.png': 800,
  'project/kanagawa.png': 800,
  'project/elsewhere.png': 800,
  'project/hand-vision.png': 1200,
  'project/swarm.io.png': 1200,
  _default: 1600,
};

const kb = (n) => `${(n / 1024).toFixed(0)} KB`;

// Read the directory rather than keep a hand-written list - the old hardcoded
// one had drifted out of sync with what was actually on disk.
async function findSources(dir, prefix = '') {
  const entries = await readdir(dir, { withFileTypes: true });
  const sources = [];
  for (const entry of entries) {
    const relative = prefix + entry.name;
    if (entry.isDirectory()) {
      sources.push(...await findSources(path.join(dir, entry.name), `${relative}/`));
    } else if (entry.isFile() && /\.(png|jpe?g)$/i.test(entry.name)) {
      sources.push(relative);
    }
  }
  return sources;
}

const sources = (await findSources(IMAGES_DIR)).sort();
const previous = await loadCache();
const images = {};

let converted = 0;
let totalBefore = 0;
let totalAfter = 0;

for (const file of sources) {
  const src = path.join(IMAGES_DIR, file);
  const outName = file.replace(/\.(png|jpe?g)$/i, '.webp');
  const out = path.join(IMAGES_DIR, outName);

  const input = await readFile(src);
  const source = hash(input);
  if (previous[file]?.source === source) {
    try {
      if (hash(await readFile(out)) === previous[file].output) {
        images[file] = previous[file];
        continue;
      }
    } catch (error) {
      if (error.code !== 'ENOENT') throw error;
    }
  }

  // Honor camera/phone EXIF orientation before removing image metadata.
  const img = sharp(input).rotate();
  const meta = await img.metadata();
  const sourceWidth = meta.autoOrient?.width ?? meta.width;
  const maxW = MAX_WIDTH[file] ?? MAX_WIDTH._default;

  const output = await img
    .resize({ width: Math.min(sourceWidth, maxW), withoutEnlargement: true })
    .webp({ quality: 78, effort: 6 })
    .toBuffer();
  await writeFile(out, output);
  images[file] = { source, output: hash(output) };

  const after = output.length;
  converted += 1;
  totalBefore += input.length;
  totalAfter += after;
  console.log(
    `  ${file} (${sourceWidth}px, ${kb(input.length)}) -> ${outName} ` +
      `(${Math.min(sourceWidth, maxW)}px, ${kb(after)})  ` +
      `${(100 - (after / input.length) * 100).toFixed(0)}% smaller`,
  );
}

if (converted || Object.keys(previous).length !== sources.length) {
  await mkdir(path.dirname(CACHE_FILE), { recursive: true });
  await writeFile(CACHE_FILE, JSON.stringify({ version, images }));
}
const summary = `images: ${converted} converted, ${sources.length - converted} cached`;
console.log(converted ? `${summary} - ${kb(totalBefore)} of source serves as ${kb(totalAfter)}` : summary);
