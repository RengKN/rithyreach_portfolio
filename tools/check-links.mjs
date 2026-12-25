// Checks every link, image and anchor in the built pages.
//   node tools/check-links.mjs              files inside the site
//   node tools/check-links.mjs --external   also the links to other websites
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

process.chdir(path.join(path.dirname(fileURLToPath(import.meta.url)), '..'));
const SITE = fs.readFileSync('tools/build.mjs', 'utf8').match(/const SITE = '([^']+)'/)[1];
const pages = fs.readdirSync('.', { recursive: true }).map(f => f.replaceAll('\\', '/'))
  .filter(f => f.endsWith('.html') && !/^(\.|worker\/|node_modules\/)/.test(f));
const html = Object.fromEntries(pages.map(f => [f, fs.readFileSync(f, 'utf8')]));
const errors = [], external = new Map();

for (const [file, text] of Object.entries(html)) {
  const here = SITE + file.replace(/index\.html$/, '');
  const refs = [...text.matchAll(/\s(?:href|src)="([^"]+)"|\scontent="(https?:[^"\s]+)"/g)].map(m => m[1] || m[2])
    .concat([...text.matchAll(/\ssrcset="([^"]+)"/g)].flatMap(m => m[1].split(',').map(s => s.trim().split(' ')[0])));
  for (const raw of refs) {
    const ref = raw.replaceAll('&amp;', '&');
    if (/^(mailto|tel|data):/.test(ref)) continue;
    let u; try { u = new URL(ref, here); } catch { errors.push(`${file}: bad address ${ref}`); continue; }
    if (!u.href.startsWith(SITE)) { if (u.pathname !== '/' || !/^fonts\./.test(u.hostname)) external.set(u.href, file); continue; }
    let target = decodeURIComponent(u.pathname.slice(new URL(SITE).pathname.length));
    if (target === '' || target.endsWith('/')) target += 'index.html';
    if (!fs.existsSync(target)) { errors.push(`${file}: ${ref} is missing`); continue; }
    if (u.hash && html[target] && !new RegExp(`\\sid="${u.hash.slice(1)}"`).test(html[target])) errors.push(`${file}: ${ref} points to an id that does not exist`);
  }
}
console.log(`${pages.length} pages checked, ${errors.length} broken internal links`);

if (process.argv.includes('--external')) {
  const once = async u => {
    const res = await fetch(u, { redirect: 'follow', signal: AbortSignal.timeout(50000), headers: { 'User-Agent': 'Mozilla/5.0 (link check)' } });
    res.body?.cancel();
    return res.status;
  };
  const dead = s => s >= 400 && ![401, 403, 405, 429].includes(s); // those mean "no robots", not "gone"
  await Promise.all([...external].map(async ([u, file]) => {
    let why;
    for (let i = 0; i < 2; i++) {
      try { const s = await once(u); why = dead(s) ? `status ${s}` : ''; } catch (e) { why = e.cause?.code || e.name; }
      if (!why) return;
    }
    errors.push(`${file}: ${u} is dead (${why})`);
  }));
  console.log(`${external.size} external links checked`);
}
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
