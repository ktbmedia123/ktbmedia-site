// Run locally. The short URL is unlisted, but anyone knowing the path can read it.
import {createDecipheriv, createHash} from 'node:crypto';
import {readFileSync, writeFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {fileURLToPath} from 'node:url';

const [mode, file] = process.argv.slice(2);
const root = fileURLToPath(new URL('../', import.meta.url));
if (!['prepare', 'publish'].includes(mode) || !file || resolve(file).startsWith(root)) {
  throw new Error('Podaj prepare lub publish oraz plik z linkiem spoza repozytorium.');
}
const key = Buffer.from(new URL(readFileSync(file, 'utf8').trim()).hash.slice(1), 'base64url');
const data = readFileSync(new URL('../karta/dane.bin', import.meta.url));
const decoder = createDecipheriv('aes-256-gcm', key, data.subarray(0, 12));
decoder.setAuthTag(data.subarray(-16));
const html = Buffer.concat([decoder.update(data.subarray(12, -16)), decoder.final()]);
if (!html.includes('name="robots" content="noindex') || html.includes('analytics.js')) throw new Error('Sprawdź prywatność karty.');
const digest = createHash('sha256').update(html).digest('hex');
const manifest = new URL('../netlify/card-version.mjs', import.meta.url);
const version = `export const digest = '${digest}';\nexport const size = ${html.length};\n`;
if (mode === 'prepare') {
  writeFileSync(manifest, version);
} else {
  if (readFileSync(manifest, 'utf8') !== version) throw new Error('Nie wdrożono zatwierdzonej wersji.');
  const url = 'https://ktbmedia.eu/cennik';
  const result = await fetch(url, {method: 'PUT', redirect: 'error', body: html, headers: {'Content-Type':'application/octet-stream'}});
  if (!result.ok) throw new Error('Nie udało się zapisać karty. HTTP ' + result.status);
  const live = await fetch(url, {redirect:'error'});
  if (!live.ok || !live.headers.get('x-robots-tag')?.includes('noindex') || !html.equals(Buffer.from(await live.arrayBuffer()))) {
    throw new Error('Odpowiedź nie zgadza się z wersją lokalną lub brakuje noindex.');
  }
  console.log('Zgodność karty i noindex potwierdzone.');
}
