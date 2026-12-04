// Usage: node scripts/run.mjs <build|dev> <production|preview>
// production (default for `npm run build`): License-Pending photos are NEVER copied to dist; original placeholder artwork is used.
// preview: copies pending-license/images into public/_preview for local design review only (shows a visible banner).
import { spawnSync } from 'node:child_process';
import { cpSync, rmSync, mkdirSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const [cmd = 'build', mode = 'production'] = process.argv.slice(2);
const previewDir = join(root, 'public', '_preview');
rmSync(previewDir, { recursive: true, force: true });
if (mode === 'preview') {
  const src = join(root, 'pending-license', 'images');
  if (existsSync(src)) {
    mkdirSync(previewDir, { recursive: true });
    cpSync(src, join(previewDir, 'images'), { recursive: true });
    console.warn('\n⚠  PREVIEW MODE: License-Pending photos included. DO NOT deploy this build.\n');
  } else {
    console.warn('\n⚠  PREVIEW MODE requested but pending-license/images not found (extract nkp-pending-license-images.zip into the project root). Placeholders will show instead.\n');
  }
}
const env = { ...process.env, PUBLIC_IMAGE_MODE: mode };
const bin = join(root, 'node_modules', 'astro', 'astro.js');
const r = spawnSync(process.execPath, [bin, cmd], { cwd: root, stdio: 'inherit', env });
if (cmd === 'build') rmSync(previewDir, { recursive: true, force: true }); // keep source tree clean
if (r.status !== 0) process.exit(r.status ?? 1);
if (cmd === 'build' && mode === 'production') {
  const v = spawnSync(process.execPath, [join(root, 'scripts', 'verify-dist.mjs')], { cwd: root, stdio: 'inherit' });
  process.exit(v.status ?? 1);
}
