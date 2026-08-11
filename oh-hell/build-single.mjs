// Bundle the app into one self-contained HTML file (no service worker, no
// external assets) for hosting anywhere a single page can go — e.g. a
// claude.ai Artifact or an email attachment.
//
//   node oh-hell/build-single.mjs [outFile]
//
// The output contains page content only (no <html>/<head>/<body> shell) so a
// host that wraps it in its own document skeleton renders it as-is; browsers
// opening the file directly recover the implied elements automatically.

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const out = process.argv[2] ?? path.join(root, 'dist', 'oh-hell.html');

const read = (p) => readFileSync(path.join(root, p), 'utf8');

// Turn an ES module into an IIFE that returns its exports as a namespace.
function moduleToIife(source, nsComment) {
  const names = [...source.matchAll(/^export (?:function|const) (\w+)/gm)].map((m) => m[1]);
  const body = source
    .replace(/^import .*$/gm, '')
    .replace(/^export /gm, '');
  return `// ---- ${nsComment} ----\n(() => {\n${body}\nreturn { ${names.join(', ')} };\n})()`;
}

const gameJs = moduleToIife(read('js/game.js'), 'js/game.js');
const storeJs = moduleToIife(read('js/store.js'), 'js/store.js');
// ui.js imports these namespaces as G and store; provide them as outer consts.
const uiJs = moduleToIife(read('js/ui.js'), 'js/ui.js');

const script = `const G = ${gameJs};
const store = ${storeJs};
const ui = ${uiJs};
ui.init();
window.__ohhell = { store, game: G, ui };`;

const css = read('css/style.css');

const html = read('index.html');
const bodyMatch = html.match(/<body[^>]*>([\s\S]*)<\/body>/);
if (!bodyMatch) throw new Error('index.html: <body> not found');
const body = bodyMatch[1]
  .replace(/\s*<script type="module" src="js\/app\.js"><\/script>/, '')
  .trim();

const page = `<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Oh Hell Scorekeeper</title>
<style>
${css}</style>

${body}

<script type="module">
${script}
</script>
`;

mkdirSync(path.dirname(out), { recursive: true });
writeFileSync(out, page);
console.log(`wrote ${out} (${(page.length / 1024).toFixed(1)} KB)`);
