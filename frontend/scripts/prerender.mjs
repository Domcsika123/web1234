/* Build-time prerender for GitHub Pages.

   Serves build/ locally, opens every route in headless Chrome, scrolls through
   it (so scroll-reveal sections are visible), and saves the rendered HTML:
     /                  -> build/index.html
     /weboldal-keszites -> build/weboldal-keszites.html  (Pages serves it at
                           /weboldal-keszites with 200, no trailing-slash redirect)
     unknown routes     -> build/404.html (noindex)
   Also writes sitemap.xml + robots.txt and checks every indexable page for
   one H1, title/description length, canonical, OG tags, JSON-LD and broken
   internal links. Exits with an error if a check fails. */

import http from 'node:http';
import fs from 'node:fs/promises';
import { createReadStream } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const BUILD = path.join(root, 'build');
const config = JSON.parse(await fs.readFile(path.join(root, 'src/seo/routes.json'), 'utf8'));
const SITE = config.site;
const template = await fs.readFile(path.join(BUILD, 'index.html'), 'utf8');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain',
  '.map': 'application/json',
};

// Static server with SPA fallback to the original (un-prerendered) template
const server = http.createServer(async (req, res) => {
  const { pathname } = new URL(req.url, 'http://localhost');
  const file = path.join(BUILD, decodeURIComponent(pathname));
  if (file.startsWith(BUILD)) {
    try {
      const stat = await fs.stat(file);
      if (stat.isFile()) {
        res.writeHead(200, { 'content-type': MIME[path.extname(file)] || 'application/octet-stream' });
        createReadStream(file).pipe(res);
        return;
      }
    } catch {
      /* fall through to the SPA template */
    }
  }
  res.writeHead(200, { 'content-type': MIME['.html'] });
  res.end(template);
});
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const origin = `http://127.0.0.1:${server.address().port}`;

const outFile = (route) =>
  route === '/' ? path.join(BUILD, 'index.html') : path.join(BUILD, `${route.slice(1)}.html`);

const browser = await puppeteer.launch({ headless: true });
const page = await browser.newPage();
await page.setViewport({ width: 1366, height: 900 });
await page.setRequestInterception(true);
// Only our own files: no analytics, external images or fonts during prerender
page.on('request', (req) => (req.url().startsWith(origin) || req.url().startsWith('data:') ? req.continue() : req.abort()));
const pageErrors = [];
page.on('pageerror', (err) => pageErrors.push(err.message));

const render = async (route) => {
  await page.goto(`${origin}${route}`, { waitUntil: 'networkidle0', timeout: 60000 });
  await page.evaluate(async () => {
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    // behavior 'instant': the site sets scroll-behavior: smooth, which would
    // turn each step into an unfinished animation
    for (let y = 0; y < document.documentElement.scrollHeight; y += 400) {
      window.scrollTo({ top: y, behavior: 'instant' });
      await wait(120);
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
    await wait(900);
  });
  return page.evaluate(() => {
    // Client-only UI (the cookie consent card): never part of the static HTML
    document.querySelectorAll('[data-no-prerender]').forEach((n) => n.remove());
    // Scripts injected at runtime by the analytics snippet; the template re-adds them
    document.querySelectorAll('script[src]').forEach((s) => {
      const src = s.getAttribute('src');
      if (!src.startsWith('/static/')) s.remove();
    });
    // React <Seo> tags: removed by src/index.js before the live app renders its own
    document.head
      .querySelectorAll('title, meta[name="description"], meta[name="robots"], link[rel="canonical"], meta[property^="og:"], meta[name^="twitter:"]')
      .forEach((n) => n.setAttribute('data-prerender', ''));
    return `<!doctype html>\n${document.documentElement.outerHTML}`;
  });
};

const results = [];
const routes = [
  ...config.indexable.map((r) => ({ path: r.path, indexable: true })),
  ...config.prerenderOnly.map((p) => ({ path: p, indexable: false })),
];

for (const route of routes) {
  const html = await render(route.path);
  const facts = await page.evaluate(() => ({
    h1: document.querySelectorAll('#root h1').length,
    title: document.title,
    description: document.querySelector('meta[name="description"]')?.content || '',
    canonical: document.querySelector('link[rel="canonical"]')?.href || '',
    og: ['og:title', 'og:description', 'og:image', 'og:url'].every((p) => document.querySelector(`meta[property="${p}"]`)),
    twitter: !!document.querySelector('meta[name="twitter:card"]'),
    jsonLd: Array.from(document.querySelectorAll('script[type="application/ld+json"]')).map((s) => s.textContent),
    links: Array.from(document.querySelectorAll('#root a[href^="/"]')).map((a) => a.getAttribute('href')),
    images: Array.from(document.querySelectorAll('#root img')).map((i) => ({ src: i.getAttribute('src'), alt: i.getAttribute('alt') })),
  }));
  await fs.mkdir(path.dirname(outFile(route.path)), { recursive: true });
  await fs.writeFile(outFile(route.path), html);
  results.push({ ...route, ...facts, bytes: html.length });
}

// 404 page: render an unknown route, mark it noindex
const notFoundHtml = await render('/__nem-letezo-oldal');
await fs.writeFile(path.join(BUILD, '404.html'), notFoundHtml);

await browser.close();
server.close();

// sitemap.xml + robots.txt
const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${config.indexable
  .map((r) => `  <url>
    <loc>${SITE}${r.path === '/' ? '/' : r.path}</loc>
    <lastmod>${today}</lastmod>
    <priority>${r.priority}</priority>
  </url>`)
  .join('\n')}
</urlset>
`;
await fs.writeFile(path.join(BUILD, 'sitemap.xml'), sitemap);
await fs.writeFile(
  path.join(BUILD, 'robots.txt'),
  `User-agent: *\nAllow: /\nDisallow: /preview/\n\nSitemap: ${SITE}/sitemap.xml\n`
);

// Checks
const known = new Set(routes.map((r) => r.path));
const problems = [];
for (const r of results) {
  const where = r.path;
  if (r.indexable) {
    if (r.h1 !== 1) problems.push(`${where}: ${r.h1} H1 (expected 1)`);
    if (!r.title || r.title.length > 60) problems.push(`${where}: title ${r.title.length} chars: "${r.title}"`);
    if (!r.description || r.description.length > 155) problems.push(`${where}: description ${r.description.length} chars`);
    if (r.canonical !== `${SITE}${r.path === '/' ? '/' : r.path}`) problems.push(`${where}: canonical "${r.canonical}"`);
    if (!r.og || !r.twitter) problems.push(`${where}: missing Open Graph / Twitter tags`);
    if (r.jsonLd.length === 0) problems.push(`${where}: no JSON-LD`);
  }
  for (const block of r.jsonLd) {
    try {
      JSON.parse(block);
    } catch {
      problems.push(`${where}: invalid JSON-LD`);
    }
  }
  for (const img of r.images) if (!img.alt && img.alt !== '') problems.push(`${where}: image without alt ${img.src}`);
  for (const href of r.links) {
    const target = href.split(/[?#]/)[0] || '/';
    if (known.has(target)) continue;
    try {
      await fs.access(path.join(BUILD, target));
    } catch {
      problems.push(`${where}: broken link ${href}`);
    }
  }
}
if (pageErrors.length) problems.push(...pageErrors.map((e) => `runtime error: ${e}`));

console.log('\nPrerendered pages:');
for (const r of results) {
  console.log(
    `  ${r.path.padEnd(22)} h1=${r.h1}  title=${String(r.title.length).padStart(2)}  desc=${String(r.description.length).padStart(3)}  jsonld=${r.jsonLd.length}  ${(r.bytes / 1024).toFixed(0)} KB`
  );
}
console.log('  404.html, sitemap.xml, robots.txt');

if (problems.length) {
  console.error(`\n${problems.length} problem(s):`);
  problems.forEach((p) => console.error(`  - ${p}`));
  process.exit(1);
}
console.log('\nAll SEO checks passed.');
