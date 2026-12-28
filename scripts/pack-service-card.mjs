// Run locally with a trusted, reviewed export. Never send the original ZIP or the link to the build.
import {createCipheriv, randomBytes} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const [archive, linkFile] = process.argv.slice(2);
if (!archive || !linkFile || path.resolve(linkFile).startsWith(root)) {
  throw new Error('Podaj ścieżkę ZIP oraz plik na link poza katalogiem projektu.');
}
const read = name => execFileSync('unzip', ['-p', path.resolve(archive), 'karta-uslug/' + name]);
const part = name => fs.readFileSync(new URL('./service-card/' + name, import.meta.url), 'utf8');
const source = read('index.html').toString('utf8');
// The volume controls replace only the catalogue UI. Rates, non-volume items
// and the receipt (including bonus hours) still come from the reviewed export.
const controlsAt = source.indexOf('const $=i=>document.getElementById(i)');
const receiptAt = source.indexOf("let txt='';", controlsAt);
if (controlsAt < 0 || receiptAt < 0 ||
    !/id:'soc1'.*?d:'4 publikacje.*?id:'soc2'.*?d:'8 publikacji.*?id:'soc3'.*?d:'12 publikacji/s.test(source) ||
    !/id:'ga1'.*?d:'2 kampanie.*?id:'ga2'.*?d:'Do 6 kampanii.*?id:'ma1'.*?d:'2 kampanie.*?id:'ma2'.*?d:'Do 4 kampanii/s.test(source)) {
  throw new Error('Zmienione pakiety lub format karty. Sprawdź progi i zakres suwaków.');
}
const assembled = source.slice(0, controlsAt) + part('quantity.js') + '\n' + part('controls.js') + '\n' + source.slice(receiptAt);
const html = assembled
  .replace('Proszę zaznaczyć pozycje. Rachunek policzy koszt na start i kwotę miesięczną.', 'Na start proponujemy Social Standard. Suwakiem można wybrać od 4 do 24 publikacji miesięcznie. Aby dodać kampanie do wyceny, wystarczy zaznaczyć pole lub przesunąć ich suwak.')
  .replace('Stan na 25 grudnia 2026 r.', 'Stan na 28 grudnia 2026 r.')
  .replace('<script>{', () => '<style>\n' + part('controls.css') + '\n</style>\n<script>{')
  .replace(/<meta name="claude:search"[^>]+>/, '<meta name="robots" content="noindex, nofollow, noarchive, nosnippet, noimageindex"><meta name="referrer" content="no-referrer">')
  .replace('src="logo.png"', 'src="data:image/png;base64,' + read('logo.png').toString('base64') + '"')
  .replace('</head>', `<link rel="icon" href="/assets/favicon-32.png">
<style>
  #karta {container-type:inline-size}
  #karta h2 {font-size:min(clamp(34px,7.4vw,54px),9.65cqw); overflow-wrap:anywhere}
  #karta .it h3 {overflow-wrap:anywhere}
  @media(max-width:370px) {
    header.w h1 {font-size:12.9vw}
    #karta .it {grid-template-columns:28px minmax(0,1fr)}
    #karta .it .c {grid-column:2; justify-self:start}
    body .bar em {font-size:13px; padding-inline:8px}
  }
</style></head>`)
  .replace(/^const stan=.*$/m, '')
  .replace(';self.claude?.hot?.snapshot?.(stan)', '')
  .replace(/^const start=.*\r?\nself\.claude.*$/m, `licz();
addEventListener('hashchange', () => location.reload());
document.querySelector('.bar a').addEventListener('click', event => {
  event.preventDefault();
  $('rachunek').scrollIntoView();
});`);
if (!html.includes('noindex') || !html.includes('data:image/png') || html.includes('self.claude') ||
    !html.includes('scrollIntoView') || !html.includes('.qty-slider') || !html.includes('Na start proponujemy Social Standard')) {
  throw new Error('Zmieniony format eksportu. Sprawdź kod karty przed ponownym pakowaniem.');
}

// Keep the existing link for edits. Choose a new file to rotate it.
if (!fs.existsSync(linkFile)) {
  fs.writeFileSync(linkFile, 'https://ktbmedia.eu/karta/#' + randomBytes(32).toString('base64url') + '\n', {mode: 0o600, flag: 'wx'});
}
const link = fs.readFileSync(linkFile, 'utf8').trim();
if (!/^https:\/\/ktbmedia\.eu\/karta\/#[-_A-Za-z0-9]{43}$/.test(link)) throw new Error('Nieprawidłowy plik linku.');
const key = Buffer.from(new URL(link).hash.slice(1), 'base64url');
const iv = randomBytes(12);
const cipher = createCipheriv('aes-256-gcm', key, iv);
const data = Buffer.concat([iv, cipher.update(html, 'utf8'), cipher.final(), cipher.getAuthTag()]);
fs.writeFileSync(path.join(root, 'karta/dane.bin'), data);
