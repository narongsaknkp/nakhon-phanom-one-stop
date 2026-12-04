// Fails the production build if any License-Pending photo (or preview folder) leaked into dist/.
import { readdirSync, statSync, readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const manifest = JSON.parse(readFileSync(join(root, 'src/data/image-manifest.json'), 'utf8'));
const pending = manifest.images.filter(i => i.license_status !== 'Cleared');
const names = new Set(['_preview', 'nkp-pic', 'hero-a-bridge-sunrise', 'hero-b-mekong']);
for (const i of pending) { names.add(i.id); for (const p of Object.values(i.variants.map)) names.add(p.split('/').pop().replace(/-\d+\.webp$/, '')); }
const walk = d => readdirSync(d).flatMap(f => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
const leaks = [];
for (const f of walk(dist)) {
  const rel = f.slice(dist.length + 1);
  for (const n of names) if (rel.includes(n)) leaks.push(`${rel}  (file name matches ${n})`);
  if (/\.(html|css|js|json|xml|txt)$/.test(f)) {
    const t = readFileSync(f, 'utf8');
    for (const n of names) if (t.includes('/' + n) || t.includes('_preview')) leaks.push(`${rel}  (references ${n})`);
  }
}
if (leaks.length) { console.error('\n✖ LICENSE GUARD FAILED — pending-license assets found in dist:\n' + [...new Set(leaks)].join('\n')); process.exit(1); }
console.log('\n✔ License guard: no License-Pending photos in dist/.');
