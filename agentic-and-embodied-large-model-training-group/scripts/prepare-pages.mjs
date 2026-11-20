import { cp, readdir, readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
const dist = path.join(root, 'dist');
const html = await readFile(path.join(dist, 'index.html'), 'utf8');
const productionBase = '/groups/agentic-and-embodied-large-model-training-group/';
if (!html.includes(`https://mmlab-sigs.github.io${productionBase}`)) {
  throw new Error('Build with the production site URL and base before preparing Pages.');
}
// Copy only generated routes and assets; preserve source and historical images.
const allowed = new Set(['index.html', '404.html', 'publications', 'team', 'assets', 'media', 'favicon.svg', 'images']);
const entries = await readdir(dist);
for (const entry of entries) {
  if (!allowed.has(entry)) throw new Error(`Unexpected build output: ${entry}`);
}
for (const entry of entries) {
  await cp(path.join(dist, entry), path.join(root, entry), { recursive: true });
}
console.log('Prepared the new group pages for the existing Jekyll deployment. Commit the generated files with the source.');
