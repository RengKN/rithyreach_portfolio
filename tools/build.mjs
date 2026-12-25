// Builds the site from:
//   index.html         the English home page (edit it directly; only the parts between
//                      <!-- build:x --> markers are generated)
//   src/km.json        Khmer text for every data-i18n key in index.html
//   src/projects.mjs   projects and design pieces
//
//   node tools/build.mjs           write the files
//   node tools/build.mjs --check   change nothing, fail if a file is out of date (used by CI)
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { projects as allProjects, designs, categories } from '../src/projects.mjs';

const projects = allProjects.filter(p => !p.menuOnly); // the ones shown in the Portfolio section

process.chdir(path.join(path.dirname(fileURLToPath(import.meta.url)), '..'));
const CHECK = process.argv.includes('--check');

// Moving to your own domain? Change this one line, rebuild, and set the domain in the GitHub Pages settings.
const SITE = 'https://rinrithyreach.github.io/rithyreach_portfolio/';
const BASE_PATH = new URL(SITE).pathname;

const NAME = 'Rin Rithyreach';
const read = f => fs.readFileSync(f, 'utf8').replace(/\r\n/g, '\n');
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const km = JSON.parse(read('src/km.json'));
const sha = s => crypto.createHash('sha256').update(s).digest('hex').slice(0, 8);
const V = { css: sha(read('assets/site.css')), js: sha(read('assets/site.js')) };
const problems = [];

const UI = {
  en: {
    home: 'Home', portfolio: 'Portfolio', contact: 'Contact', back: 'All projects', skip: 'Skip to content', toTop: 'Back to top', main: 'Main',
    title: `${NAME} – Web Developer & Designer in Cambodia`,
    desc: 'Rin Rithyreach builds websites, online stores and browser tools, and designs brands, from Phnom Penh, Cambodia. See the projects and get in touch.',
    need: 'The need', built: 'What I built', role: 'My role', result: 'The result', live: 'Open the live site', code: 'View the code',
    offline: 'The public demo of this project is offline at the moment. Get in touch if you would like to see it.', offlineLink: 'Contact me',
    slow: 'The demo runs on a free server that sleeps when nobody uses it, so the first visit can take up to a minute to open.',
    shotAlt: t => `Screenshot of ${t}`, logoAlt: t => `Logo used for ${t}`, prev: 'Previous', next: 'Next',
    byline: 'Portfolio. Designed &amp; Developed by', view: 'View larger',
    nfTitle: 'Page not found', nfText: 'That page does not exist, or it has moved.', nfBtn: 'Go to the home page'
  },
  km: {
    home: 'ទំព័រដើម', portfolio: 'ស្នាដៃ', contact: 'ទំនាក់ទំនង', back: 'គម្រោងទាំងអស់', skip: 'រំលងទៅមាតិកា', toTop: 'ត្រឡប់ទៅលើ', main: 'ម៉ឺនុយមេ',
    title: `${NAME} – អ្នកអភិវឌ្ឍន៍គេហទំព័រ និងអ្នករចនា នៅកម្ពុជា`,
    desc: 'Rin Rithyreach បង្កើតគេហទំព័រ ហាងអនឡាញ ឧបករណ៍ក្នុងកម្មវិធីរុករក និងរចនាម៉ាក ពីរាជធានីភ្នំពេញ ប្រទេសកម្ពុជា។ មើលគម្រោង និងទាក់ទងមក។',
    need: 'តម្រូវការ', built: 'អ្វីដែលខ្ញុំបានបង្កើត', role: 'តួនាទីរបស់ខ្ញុំ', result: 'លទ្ធផល', live: 'បើកគេហទំព័រ', code: 'មើលកូដ',
    offline: 'ទំព័រសាកល្បងសាធារណៈនៃគម្រោងនេះមិនដំណើរការនៅពេលនេះទេ។ សូមទាក់ទងមក បើអ្នកចង់មើល។', offlineLink: 'ទាក់ទងខ្ញុំ',
    slow: 'ទំព័រសាកល្បងដំណើរការលើម៉ាស៊ីនមេឥតគិតថ្លៃ ដែលសម្រាកពេលគ្មានអ្នកប្រើ ដូច្នេះការបើកលើកដំបូងអាចចំណាយពេលដល់មួយនាទី។',
    shotAlt: t => `រូបថតអេក្រង់ ${t}`, logoAlt: t => `ឡូហ្គោសម្រាប់ ${t}`, prev: 'មុន', next: 'បន្ទាប់',
    byline: 'ស្នាដៃ។ រចនា និងអភិវឌ្ឍដោយ', view: 'មើលរូបធំ',
    nfTitle: 'រកមិនឃើញទំព័រ', nfText: 'ទំព័រនេះមិនមាន ឬត្រូវបានផ្លាស់ទី។', nfBtn: 'ទៅទំព័រដើម'
  }
};

const url = (lang, p) => SITE + (lang === 'km' ? 'km/' : '') + p;
const up = (lang, p) => '../'.repeat(p.split('/').length - 1 + (lang === 'km' ? 1 : 0)); // from a page back to the site root
const homeOf = p => '../'.repeat(p.split('/').length - 1) || './';                        // back to the home page in the same language

/* ── shared pieces ── */
function head(lang, p, { title, desc, image, imageAlt, type = 'website', ld = [] }) {
  const root = up(lang, p);
  const img = SITE + 'img/' + (image || (lang === 'km' ? 'og-km.jpg' : 'og.jpg'));
  return `<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url(lang, p)}">
<link rel="alternate" hreflang="en" href="${url('en', p)}">
<link rel="alternate" hreflang="km" href="${url('km', p)}">
<link rel="alternate" hreflang="x-default" href="${url('en', p)}">
<meta property="og:type" content="${type}">
<meta property="og:site_name" content="${NAME}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url(lang, p)}">
<meta property="og:image" content="${img}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(imageAlt || title)}">
<meta property="og:locale" content="${lang === 'km' ? 'km_KH' : 'en_US'}">
<meta property="og:locale:alternate" content="${lang === 'km' ? 'en_US' : 'km_KH'}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0d1117">
<link rel="manifest" href="${root}manifest.webmanifest">
<link rel="icon" type="image/png" sizes="32x32" href="${root}img/favicon-32.png">
<link rel="icon" type="image/png" sizes="192x192" href="${root}img/favicon-192.png">
<link rel="apple-touch-icon" href="${root}img/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800;900&family=Kantumruy+Pro:wght@400;500;600;700&display=swap" rel="stylesheet" crossorigin>
<link rel="stylesheet" href="${root}assets/site.css?v=${V.css}">${ld.map(x => `
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', ...x }).replace(/</g, '\\u003c')}</script>`).join('')}`;
}
const langLink = (lang, p) => {
  const to = lang === 'en' ? 'km' : 'en';
  const href = lang === 'en' ? up('en', p) + 'km/' + p : up('km', p) + p;
  return `<a class="lang-toggle" href="${href}" hreflang="${to}" lang="${to}" data-lang-link>${to === 'km' ? 'ខ្មែរ' : 'EN'}</a>`;
};
const script = (lang, p) => `<script src="${up(lang, p)}assets/site.js?v=${V.js}" defer></script>`;
const person = lang => ({ '@type': 'Person', name: NAME, url: url(lang, ''), jobTitle: lang === 'km' ? 'អ្នកអភិវឌ្ឍន៍គេហទំព័រ និងអ្នករចនា' : 'Web Developer & Designer', sameAs: ['https://github.com/rinrithyreach'], address: { '@type': 'PostalAddress', addressLocality: 'Phnom Penh', addressCountry: 'KH' } });

const THEME_BTN = read('index.html').match(/<button class="theme-toggle"[\s\S]*?<\/button>/)[0];
const TOP_BTN = read('index.html').match(/<button class="scroll-top"[\s\S]*?<\/button>/)[0].replace(' data-i18n-label="toTop"', '');

/* ── inner page shell ── */
function page(lang, p, meta, body) {
  const t = UI[lang], h = homeOf(p);
  return `<!DOCTYPE html>
<!-- Generated by tools/build.mjs. Edit the files in src/ instead. -->
<html lang="${lang}">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<script>document.documentElement.classList.add('js');try{if(localStorage.getItem('portfolio-theme')==='light')document.documentElement.dataset.theme='light'}catch(e){}</script>
${head(lang, p, meta)}
</head>
<body>
<a class="skip" href="#main">${t.skip}</a>
<div class="scroll-progress" id="scrollProgress" aria-hidden="true"></div>
<nav id="navbar" aria-label="${t.main}">
  <a href="${h}" class="logo"><span class="logo-icon" aria-hidden="true">R</span> Portfolio</a>
  <ul class="nav-links" id="navLinks">
    <li><a href="${h}">${t.home}</a></li>
    <li><a href="${h}#portfolio">${t.portfolio}</a></li>
    <li><a href="${h}#contact">${t.contact}</a></li>
  </ul>
  <div class="nav-actions">
    ${THEME_BTN}
    ${langLink(lang, p)}
  </div>
  <button class="menu-toggle" id="menuToggle" type="button" aria-label="Menu" aria-expanded="false" aria-controls="navLinks">
    <span></span><span></span><span></span>
  </button>
</nav>
<main id="main" tabindex="-1">
${body}
</main>
<footer>
  <p>&copy; <span id="footerYear">2026</span> <span>${t.byline}</span> <strong>${NAME}</strong></p>
</footer>
${TOP_BTN.replace('Back to top', t.toTop)}
${script(lang, p)}
</body>
</html>
`;
}

/* ── home page pieces ── */
const tags = x => `<div class="tags">${x.map(t => `<span class="tag">${esc(t)}</span>`).join('')}</div>`;
function thumb(pr, lang, root) {
  const t = pr.title[lang];
  return pr.kind === 'shot'
    ? `<div class="port-thumb shot"><img src="${root}img/${pr.image}-640.webp" srcset="${root}img/${pr.image}-640.webp 640w, ${root}img/${pr.image}.webp 1280w" sizes="(max-width: 768px) 50vw, 540px" alt="${esc(UI[lang].shotAlt(t))}" width="640" height="400" loading="lazy" decoding="async"></div>`
    : `<div class="port-thumb logo"><img src="${root}img/${pr.image}" alt="${esc(UI[lang].logoAlt(t))}" width="${pr.size[0]}" height="${pr.size[1]}" loading="lazy" decoding="async"></div>`;
}
function cards(lang) {
  const root = up(lang, '');
  const list = [
    ...projects.map(p => [p, `href="projects/${p.slug}/"`, thumb(p, lang, root), tags(p.tags)]),
    ...designs.map(d => [{ ...d, cat: 'design' }, `href="${root}img/${d.image}" data-lightbox`,
      `<div class="port-thumb logo"><img src="${root}img/${d.image}" alt="${esc(d.title[lang])}" width="${d.size[0]}" height="${d.size[1]}" loading="lazy" decoding="async"></div>`,
      tags([UI[lang].view])])
  ];
  return list.map(([x, attrs, img, extra], i) => `    <a ${attrs} class="port-link" data-cat="${x.cat}">
      <div class="port-card reveal"${i % 2 ? ' style="transition-delay:0.08s"' : ''}>
        ${img}
        <div class="port-body">
          <div class="port-cat">${categories[x.cat][lang]}</div>
          <h3>${esc(x.title[lang])}</h3>
          <p>${esc(x.card[lang])}</p>
          ${extra}
        </div>
      </div>
    </a>`).join('\n');
}
function fill(html, name, content) {
  const re = new RegExp(`<!-- build:${name} -->[\\s\\S]*?<!-- /build:${name} -->`);
  if (!re.test(html)) throw new Error(`index.html lost its <!-- build:${name} --> marker`);
  return html.replace(re, () => `<!-- build:${name} -->${content}<!-- /build:${name} -->`);
}
function home(lang) {
  const t = UI[lang], root = up(lang, '');
  let h = read('index.html');
  if (lang === 'km') {
    const used = new Set();
    const tr = key => { used.add(key); if (km[key] == null) problems.push(`src/km.json has no text for "${key}"`); return km[key] ?? key; };
    h = h.replace('<html lang="en">', '<html lang="km">').replace('<!DOCTYPE html>', '<!DOCTYPE html>\n<!-- Generated by tools/build.mjs from index.html and src/km.json. Edit those instead. -->');
    h = h.replace(/<(\w+)([^>]*\sdata-i18n="([^"]+)"[^>]*)>([\s\S]*?)<\/\1>/g, (_, tag, attrs, key) => `<${tag}${attrs}>${tr(key)}</${tag}>`);
    h = h.replace(/<[^>]*\sdata-i18n-ph="([^"]+)"[^>]*>/g, (m, key) => m.replace(/placeholder="[^"]*"/, () => `placeholder="${esc(tr(key))}"`));
    h = h.replace(/<[^>]*\sdata-i18n-label="([^"]+)"[^>]*>/g, (m, key) => m.replace(/aria-label="[^"]*"/, () => `aria-label="${esc(tr(key))}"`));
    h = h.replace(/(src|href)="(img|assets)\//g, `$1="${root}$2/`);
    for (const k of Object.keys(km)) if (!used.has(k)) problems.push(`src/km.json has unused text "${k}"`);
  }
  // a returning visitor who picked Khmer lands on the Khmer page; search engines never carry that setting
  const remember = lang === 'en' ? `<script>try{var l=localStorage.getItem('portfolio-lang')||localStorage.getItem('lang');if(l==='km'&&document.referrer.indexOf(location.origin+location.pathname)!==0)location.replace('km/'+location.hash)}catch(e){}</script>\n` : '';
  h = fill(h, 'head', '\n' + remember + head(lang, '', {
    title: t.title, desc: t.desc, ld: [person(lang), { '@type': 'WebSite', name: NAME, url: url(lang, ''), inLanguage: lang }]
  }) + '\n');
  h = fill(h, 'lang', langLink(lang, ''));
  h = fill(h, 'cards', '\n' + cards(lang) + '\n    ');
  h = fill(h, 'script', script(lang, ''));
  return h;
}

/* ── case studies ── */
function caseStudy(lang, i) {
  const pr = projects[i], t = UI[lang], p = `projects/${pr.slug}/`, root = up(lang, p), h = homeOf(p), title = pr.title[lang];
  const shot = pr.kind === 'shot';
  const near = (j, label) => { const q = projects[(j + projects.length) % projects.length]; return `<a href="../${q.slug}/">${label}: ${esc(q.title[lang])}</a>`; };
  const actions = [
    pr.live && `<a class="btn-green-lg" href="${pr.live}" data-track="live-${pr.slug}">${t.live}</a>`,
    pr.repo && `<a class="btn-outline" href="${pr.repo}" data-track="code-${pr.slug}">${t.code}</a>`
  ].filter(Boolean).join('\n    ');
  const block = (name, text) => text ? `\n    <h2>${t[name]}</h2>\n    <p>${esc(text[lang])}</p>` : '';
  const parts = [
    `<a class="crumb" href="${h}#portfolio">← ${t.back}</a>`,
    `<p class="meta">${categories[pr.cat][lang]}</p>`,
    `<h1>${esc(title)}</h1>`,
    `<p class="lead">${esc(pr.card[lang])}</p>`,
    tags(pr.tags),
    actions && `<div class="page-actions">\n    ${actions}\n  </div>`,
    pr.offline && `<p class="note">${t.offline} <a href="${h}#contact">${t.offlineLink}</a></p>`,
    pr.slow && `<p class="note">${t.slow}</p>`,
    shot
      ? `<figure><img src="${root}img/${pr.image}.webp" alt="${esc(t.shotAlt(title))}" width="1280" height="800"></figure>`
      : `<figure class="logo-fig"><img src="${root}img/${pr.image}" alt="${esc(t.logoAlt(title))}" width="${pr.size[0]}" height="${pr.size[1]}"></figure>`,
    `<div class="prose">
    <h2>${t.need}</h2>
    <p>${esc(pr.need[lang])}</p>
    <h2>${t.built}</h2>
    <ul>
${pr.built[lang].map(x => `      <li>${esc(x)}</li>`).join('\n')}
    </ul>${block('role', pr.role)}${block('result', pr.result)}
  </div>`,
    `<div class="next-prev">${near(i - 1, t.prev)}${near(i + 1, t.next)}</div>`
  ].filter(Boolean);
  return page(lang, p, {
    title: `${title} – ${NAME}`, desc: pr.card[lang], type: 'article',
    image: shot ? `${pr.image}-og.jpg` : undefined, imageAlt: shot ? t.shotAlt(title) : undefined,
    ld: [
      { '@type': 'CreativeWork', name: title, description: pr.card[lang], url: url(lang, p), inLanguage: lang, creator: person(lang), keywords: pr.tags.join(', ') },
      { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: t.home, item: url(lang, '') }, { '@type': 'ListItem', position: 2, name: title, item: url(lang, p) }] }
    ]
  }, `<article class="page page-wide">\n  ${parts.join('\n  ')}\n</article>`);
}

/* ── everything ── */
const out = {};
const paths = ['', ...projects.map(p => `projects/${p.slug}/`)];
out['index.html'] = home('en');
out['km/index.html'] = home('km');
for (const lang of ['en', 'km']) {
  const d = lang === 'km' ? 'km/' : '';
  projects.forEach((p, i) => { out[`${d}projects/${p.slug}/index.html`] = caseStudy(lang, i); });
}
// GitHub Pages shows 404.html at any depth, so its links start from the site root
out['404.html'] = page('en', '', { title: `${UI.en.nfTitle} – ${NAME}`, desc: UI.en.nfText }, `<div class="page">
  <h1>${UI.en.nfTitle}</h1>
  <p class="lead">${UI.en.nfText}</p>
  <p class="lead" lang="km">${UI.km.nfText}</p>
  <div class="page-actions"><a class="btn-green-lg" href="./">${UI.en.nfBtn}</a><a class="btn-outline" href="km/" lang="km">${UI.km.nfBtn}</a></div>
</div>`)
  .replace(/<link rel="(canonical|alternate)"[^>]*>\n/g, '').replace('<meta name="theme-color"', '<meta name="robots" content="noindex">\n<meta name="theme-color"')
  .replace(/(href|src)="(?!https?:|#|mailto:|tel:)(?:\.\/)?([^"]*)"/g, `$1="${BASE_PATH}$2"`);
out['sitemap.xml'] = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${paths.flatMap(p => ['en', 'km'].map(l => `  <url><loc>${url(l, p)}</loc><xhtml:link rel="alternate" hreflang="en" href="${url('en', p)}"/><xhtml:link rel="alternate" hreflang="km" href="${url('km', p)}"/></url>`)).join('\n')}
</urlset>
`;
out['robots.txt'] = `User-agent: *\nAllow: /\n\nSitemap: ${SITE}sitemap.xml\n`;
out['manifest.webmanifest'] = JSON.stringify({
  id: './', name: `${NAME} – Portfolio`, short_name: 'Rithyreach', description: UI.en.desc, lang: 'en',
  start_url: './', scope: './', display: 'standalone', background_color: '#0d1117', theme_color: '#0d1117',
  icons: [
    { src: 'img/favicon-192.png', sizes: '192x192', type: 'image/png' },
    { src: 'img/icon-512.png', sizes: '512x512', type: 'image/png' },
    { src: 'img/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }
  ]
}, null, 2) + '\n';
// the cache name changes whenever the pages, styles or script change
const swVersion = sha(JSON.stringify(out) + V.css + V.js);
out['sw.js'] = read('src/sw.js').replace('__VERSION__', swVersion).replace('__PRECACHE__', JSON.stringify(['./', 'km/', `assets/site.css?v=${V.css}`, `assets/site.js?v=${V.js}`, 'img/favicon-32.png']));

if (problems.length) { console.error(problems.join('\n')); process.exit(1); }
let stale = 0;
for (const [file, text] of Object.entries(out)) {
  if (fs.existsSync(file) && read(file) === text) continue;
  stale++;
  if (CHECK) console.error('Out of date: ' + file);
  else { fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, text); }
}
if (CHECK && stale) { console.error('Run "node tools/build.mjs" and commit the result.'); process.exit(1); }
console.log(CHECK ? `All ${Object.keys(out).length} files are up to date.` : `${stale} of ${Object.keys(out).length} files written.`);
