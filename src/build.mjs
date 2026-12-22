import { readdirSync, writeFileSync, copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';
import { SITE, BRAND, EMAIL, PHONE, PAGES, GROUPS, TOP, esc } from './lib.mjs';
import { header } from './nav.mjs';
const here = dirname(fileURLToPath(import.meta.url));
const out = join(here, '..'); // the built site is served from the repo root
mkdirSync(join(out, 'assets'), { recursive: true });
const footer = (p) => `
<footer class="ft">
  <p class="ft-name" aria-hidden="true">${BRAND}</p>
  <div class="wrap">
    <div class="ft-row">
      <div class="ft-places">
        <a href="mailto:${EMAIL}">${EMAIL}</a>
        <a href="tel:${PHONE.replace(/\s/g, '')}">${PHONE}</a>
        <a href="quote.html">Request a quote</a>
      </div>
      <div class="ft-links">
        ${GROUPS.map((g) => `<div><h2><a href="${g.hub}">${g.name}</a></h2>${g.cats.slice(0, TOP).map(([n, h]) => `<a href="${h.replace(/&/g, '&amp;')}">${n}</a>`).join('')}<a href="index.html#g-${g.id}">All ${g.cats.length} categories</a></div>`).join('')}
      </div>
    </div>
    <div class="ft-legal"><span>© <span id="yr">2026</span> ${BRAND}. Sourcing, quality control and shipping from China.</span>${p.credit ? `<span>${p.credit}</span>` : ''}<a href="#top">Back to top</a></div>
  </div>
</footer>`;

const ld = (p) => {
  const org = { '@type': 'Organization', '@id': `${SITE}/#org`, name: BRAND, url: SITE + '/', logo: `${SITE}/assets/icon-512.png`, email: EMAIL, telephone: PHONE, areaServed: 'Worldwide',
    contactPoint: { '@type': 'ContactPoint', contactType: 'sales', email: EMAIL, availableLanguage: ['English', 'Chinese'] } };
  const url = p.slug === 'index' ? SITE + '/' : `${SITE}/${p.slug}.html`;
  const graph = [org];
  if (p.slug === 'index') graph.push({ '@type': 'WebSite', '@id': `${SITE}/#site`, url: SITE + '/', name: BRAND, publisher: { '@id': `${SITE}/#org` } });
  if (p.service) graph.push({ '@type': 'Service', name: p.service.name, serviceType: p.service.type, description: p.desc, provider: { '@id': `${SITE}/#org` }, areaServed: 'Worldwide', url, ...(p.og ? { image: `${SITE}/assets/${p.og}` } : {}),
    ...(p.service.offers ? { hasOfferCatalog: { '@type': 'OfferCatalog', name: p.service.name, itemListElement: p.service.offers.map((o) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: o } })) } } : {}) });
  if (p.faq?.length) graph.push({ '@type': 'FAQPage', mainEntity: p.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a.replace(/<[^>]+>/g, '') } })) });
  if (p.slug !== 'index') graph.push({ '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE + '/' }, ...(p.parent ? [{ '@type': 'ListItem', position: 2, name: p.parent.name, item: `${SITE}/${p.parent.href}` }] : []), { '@type': 'ListItem', position: p.parent ? 3 : 2, name: p.crumb || p.h1, item: url }] });
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
};
const page = (p) => {
  const url = p.slug === 'index' ? SITE + '/' : `${SITE}/${p.slug}.html`;
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(p.title)}</title>
<meta name="claude:search" content="${esc(p.search || p.desc)}">
<meta name="description" content="${esc(p.desc)}">
<link rel="canonical" href="${url}">
<meta name="robots" content="index,follow,max-image-preview:large">
<meta name="theme-color" content="#030e21">${p.head || ''}
<meta property="og:type" content="website">
<meta property="og:site_name" content="${BRAND}">
<meta property="og:title" content="${esc(p.ogTitle || p.title)}">
<meta property="og:description" content="${esc(p.desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}/assets/${p.og || `og-${p.slug}.jpg`}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/png" sizes="32x32" href="assets/icon-32.png">
<link rel="apple-touch-icon" href="assets/icon-180.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?${p.fonts}&family=Ma+Shan+Zheng&text=%E6%98%93&display=swap">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?${p.fonts}&family=Manrope:wght@400..800&display=swap">
<script>document.documentElement.classList.add("js")</script>
<link rel="stylesheet" href="assets/base.css">${(p.assets || []).map((a) => `
<link rel="stylesheet" href="assets/${a}.css">`).join('')}
<style>${p.css}</style>
<script type="application/ld+json">${ld(p)}</script>
</head>
<body class="pg-${p.slug}" id="top">
${header(p)}
<main id="main">
${p.body}
</main>
${footer(p)}
<script src="assets/site.js"></script>${(p.assets || []).map((a) => `
<script src="assets/${a}.js"></script>`).join('')}
${p.script ? `<script>{${p.script}}</script>` : ''}
</body>
</html>`;
};

const IMG = JSON.parse(readFileSync(join(here, 'images.json'), 'utf8'));
const realImgs = (html) => { let n = 0; return html.replace(/(<(div|figure|span|a)[^>]*?class="[^"]*\bslot\b[^"]*"[^>]*?data-img="assets\/img\/([^"]+)" data-alt="([^"]*)"[^>]*>)[\s\S]*?<\/svg>(?=<\/\2>)/g, (m, open, tag, f, alt) => {
  const d = IMG[f]; if (!d) return m; n++;
  return open.replace(/ data-img="[^"]*" data-alt="[^"]*"/, '').replace('slot', 'slot has-img') + `<img class="slot-img" src="assets/img/${f}" alt="${alt}" width="${d[0]}" height="${d[1]}"${n > 1 ? ' loading="lazy"' : ' fetchpriority="high"'} decoding="async">`; }); };
const files = readdirSync(join(here, 'pages')).filter((f) => f.endsWith('.mjs'));
const urls = [];
for (const f of files) {
  const mod = (await import(pathToFileURL(join(here, 'pages', f)).href + '?' + Date.now())).default;
  for (const p of [].concat(mod)) {
    writeFileSync(join(out, `${p.slug}.html`), realImgs(page(p)));
    urls.push([p.slug === 'index' ? SITE + '/' : `${SITE}/${p.slug}.html`, p.slug === 'index' ? '1.0' : '0.8']);
  }
}
for (const f of ['base.css', 'site.js', 'hero.css', 'hero.js', 'cat.css', 'cat.js']) copyFileSync(join(here, f), join(out, 'assets', f));
const today = new Date().toISOString().slice(0, 10);
writeFileSync(join(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(([u, pr]) => `  <url><loc>${u}</loc><lastmod>${today}</lastmod><priority>${pr}</priority></url>`).join('\n')}\n</urlset>\n`);
writeFileSync(join(out, 'robots.txt'), `User-agent: *\nAllow: /\n\n# AI search crawlers are welcome to read and cite this site\nUser-agent: GPTBot\nAllow: /\nUser-agent: OAI-SearchBot\nAllow: /\nUser-agent: PerplexityBot\nAllow: /\nUser-agent: ClaudeBot\nAllow: /\nUser-agent: Google-Extended\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
console.log('built', urls.length, 'pages');
writeFileSync(join(out, 'llms.txt'), `# ${BRAND}\n\n> China sourcing agent for business buyers worldwide: supplier search and verification, price negotiation, samples, production follow-up, quality inspection and shipping door to door.\n\n## Pages\n- [Home](${SITE}/): how the service works, order timeline planner, FAQ\n${PAGES.map((p) => `- [${p.name}](${SITE}/${p.slug}.html): ${p.sub}`).join('\n')}\n- [Request a quote](${SITE}/quote.html)\n`);
