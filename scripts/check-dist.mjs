import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(fileURLToPath(new URL('..', import.meta.url)));
const dist = join(root, 'dist');

const required = [
  'index.html',
  '.nojekyll',
  'brand/magic-logo-256.png',
  'brand/magic-logo.png',
  'brand/magic-banner.png',
  'a4d/elephant.glb',
  'a4d/elephant.preview.png',
  'a4d/elephant.a4d',
];

const problems = [];
const allowEmpty = new Set(['.nojekyll']);
for (const file of required) {
  const target = join(dist, file);
  if (!existsSync(target)) problems.push(`missing dist/${file}`);
  else if (statSync(target).size === 0 && !allowEmpty.has(file)) problems.push(`empty dist/${file}`);
}

const index = existsSync(join(dist, 'index.html')) ? readFileSync(join(dist, 'index.html'), 'utf8') : '';
if (index && !index.includes('./assets/')) problems.push('index.html has no relative ./assets/ reference');
if (index && !index.includes('Magic')) problems.push('index.html is missing the Magic title');
if (index && index.includes('/src/main.jsx')) problems.push('index.html still points at the dev entry');

const assets = existsSync(join(dist, 'assets')) ? readdirSync(join(dist, 'assets')) : [];
const js = assets.filter((f) => f.endsWith('.js'));
const css = assets.filter((f) => f.endsWith('.css'));
if (!js.length) problems.push('no JS bundle in dist/assets');
if (!css.length) problems.push('no CSS bundle in dist/assets');

// A lightweight content sanity check: the built JS should carry the copy and
// the big-ticket links, not an accidentally empty shell.
const allJs = js.map((f) => readFileSync(join(dist, 'assets', f), 'utf8')).join('\n');
for (const token of [
  'Cast worlds.',
  'Write',
  'Strange power.',
  'a4d',
  'elephant',
  'magic-lang.magic-language',
  'marketplace.visualstudio.com/items?itemName=magic-lang.magic-language',
  'releases/latest/download/Magic-0.5.0-windows-x64-setup.exe',
  'Magic UI-inspired motion',
]) {
  if (!allJs.includes(token)) problems.push(`built JS does not contain expected content: ${token}`);
}

const a4d = join(dist, 'a4d', 'elephant.glb');
if (existsSync(a4d)) {
  const header = readFileSync(a4d).subarray(0, 4).toString('ascii');
  if (header !== 'glTF') problems.push('dist/a4d/elephant.glb is not a GLB (bad magic header)');
}

if (problems.length) {
  console.error('Site bundle check failed:');
  for (const problem of problems) console.error(` - ${problem}`);
  process.exit(1);
}

const total = (function sum(dir) {
  let bytes = 0;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    bytes += entry.isDirectory() ? sum(p) : statSync(p).size;
  }
  return bytes;
})(dist);

console.log(`Site bundle OK — ${js.length} JS chunk(s), ${css.length} CSS file(s), ${(total / 1024 / 1024).toFixed(1)} MB total.`);
console.log(`Checked ${required.length} required files in ${relative(root, dist)}.`);
