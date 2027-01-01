// À lancer après toute modification de index.html : node update-csp.mjs
// Recalcule les empreintes autorisées et celle publiée dans README.md. Sans cela, le navigateur bloque le code modifié.
import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
const file = new URL('./index.html', import.meta.url);
let html = readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
const hashes = tag => [...html.matchAll(new RegExp(`<${tag}>([\\s\\S]*?)</${tag}>`, 'g'))]
  .map(m => `'sha256-${createHash('sha256').update(m[1]).digest('base64')}'`).join(' ');
const csp = `default-src 'none'; script-src ${hashes('script')} 'wasm-unsafe-eval'; style-src ${hashes('style')}; img-src 'self'; manifest-src 'self'; worker-src 'self'; connect-src 'none'; base-uri 'none'; form-action 'none'`;
html = html.replace(/(Content-Security-Policy" content=")[^"]*/, (_, a) => a + csp);
writeFileSync(file, html);
const readme = new URL('./README.md', import.meta.url);
const sum = createHash('sha256').update(html).digest('hex');
writeFileSync(readme, readFileSync(readme, 'utf8').replace(/^[0-9a-f]{64}$/m, sum));
console.log('CSP et empreinte mises à jour :', sum);
