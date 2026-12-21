/* Copies the pinned Sveltia CMS bundle out of node_modules into public/admin/
   so /admin/ serves it from our own domain instead of a public CDN.

   Runs automatically before `npm run dev` and `npm run build` (see package.json).
   The copies are git-ignored; the version is pinned in package.json.

   Why the .mjs build: the classic sveltia-cms.js cannot work out where it was
   loaded from when used as a module script, so it quietly fetches its chunks
   from unpkg.com. The ES-module build uses import.meta.url and loads them from
   next to itself. */
import { cpSync, existsSync, mkdirSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'node_modules', '@sveltia', 'cms', 'dist');
const out = join(root, 'public', 'admin');

if (!existsSync(join(dist, 'sveltia-cms.mjs'))) {
  console.error('copy-cms: @sveltia/cms is not installed. Run `npm ci` first.');
  process.exit(1);
}

mkdirSync(out, { recursive: true });
rmSync(join(out, 'chunks'), { recursive: true, force: true });
cpSync(join(dist, 'chunks'), join(out, 'chunks'), {
  recursive: true,
  filter: (src) => !src.endsWith('.map'),
});
cpSync(join(dist, 'sveltia-cms.mjs'), join(out, 'sveltia-cms.js'));
console.log('copy-cms: Sveltia CMS copied to public/admin/');
