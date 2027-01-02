// Vista previa de borradores: copia public/ a .preview/public y genera ahi con los cambios de geo-2027.mjs
// y los articulos draft (menos _ejemplo). No toca public/. Despues corre el mismo lint sobre la copia.
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(ROOT, '.preview', 'public');
fs.rmSync(out, { recursive: true, force: true });
fs.cpSync(path.join(ROOT, 'public'), out, { recursive: true });
const env = { ...process.env, GEO_PREVIEW: '1', WEB_OUT: out };
for (const s of ['build.mjs', 'lint-blog.mjs']) {
  const r = spawnSync(process.execPath, [path.join(ROOT, 'scripts', s)], { env, stdio: 'inherit' });
  if (r.status) process.exit(r.status);
}
