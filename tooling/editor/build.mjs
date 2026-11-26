import { build } from 'esbuild';
import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const editorRoot = dirname(fileURLToPath(import.meta.url));
const output = join(editorRoot, '../../frontend/assets/vendor');
await mkdir(output, { recursive: true });
const result = await build({
  entryPoints: [join(editorRoot, 'editor.mjs')],
  outfile: join(output, 'editor.js'),
  bundle: true, minify: true, format: 'esm', target: 'es2022', metafile: true, legalComments: 'none'
});
const packages = new Set();
for (const file of Object.keys(result.metafile.inputs)) {
  const suffix = file.replaceAll('\\', '/').split('node_modules/').at(-1);
  if (suffix === file) continue;
  const parts = suffix.split('/');
  packages.add(parts.slice(0, parts[0].startsWith('@') ? 2 : 1).join('/'));
}
const licenses = [];
for (const name of [...packages].sort()) {
  const path = join(editorRoot, 'node_modules', name);
  const meta = JSON.parse(await readFile(join(path, 'package.json'), 'utf8'));
  const filename = (await readdir(path)).find(item => /^licen[cs]e(?:\..*)?$/i.test(item));
  if (!filename) throw new Error('Falta el archivo de licencia de ' + name);
  licenses.push(name + ' ' + meta.version + '\n\n' + await readFile(join(path, filename), 'utf8'));
}
await writeFile(join(output, 'editor-licenses.txt'), licenses.join('\n\n'));
