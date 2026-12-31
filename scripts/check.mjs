// Checks the built site: npm run build && npm run check:site
import { existsSync, globSync, readFileSync, statSync } from 'node:fs';
import { gzipSync } from 'node:zlib';

const KB = 1024;
const BUDGET = {
  picture: 320 * KB, // one file
  html: 60 * KB, // one page, compressed
  code: 60 * KB, // styles and scripts of one page, compressed
  first: 700 * KB, // everything a phone loads before scrolling, with fonts and pictures
};
const PHONE = 1170; // 390 px wide at 3x: the widest picture a phone asks for

const slash = (path) => path.replaceAll('\\', '/');
const errors = [];
const fail = (where, what) => errors.push(`${where}: ${what}`);
const attr = (tag, name) => {
  const m = tag.match(new RegExp(`\\s${name}(?:=(?:"([^"]*)"|'([^']*)'|([^\\s>]+)))?(?=[\\s/>])`, 'i'));
  return m ? (m[1] ?? m[2] ?? m[3] ?? '').replaceAll('&amp;', '&').replaceAll('&#38;', '&') : null;
};
const size = new Map();
const gzip = (file) => size.get(file) ?? size.set(file, gzipSync(readFileSync(file)).length).get(file);

if (!existsSync('dist/index.html')) {
  console.error('No dist/index.html. Run npm run build first.');
  process.exit(1);
}

// ---------- pages
const origin = 'https://oyu-inkubasiya.vercel.app';
const pages = new Map();
for (const path of globSync('dist/**/*.html').map(slash)) {
  const html = readFileSync(path, 'utf8');
  const markup = html.replace(/<(script|style)\b([^>]*)>[\s\S]*?<\/\1>/gi, '<$1$2></$1>').replace(/<!--[\s\S]*?-->/g, '');
  const tags = markup.match(/<[a-z][^\s>]*(?:"[^"]*"|'[^']*'|[^'">])*>/gi) ?? [];
  pages.set(path, { html, tags, ids: new Set(tags.map((tag) => attr(tag, 'id')).filter(Boolean)) });
}
/** The file an address opens, with the clean addresses of Vercel */
function open(pathname) {
  const clean = decodeURIComponent(pathname).replace(/\/$/, '');
  return [`dist${clean}`, `dist${clean}.html`, `dist${clean}/index.html`].find((file) => existsSync(file) && statSync(file).isFile());
}
function link(from, address) {
  if (!address || /^(mailto|tel|data|blob):/.test(address)) return;
  const base = `${origin}/${from.replace(/^dist\//, '').replace(/(^|\/)index\.html$/, '$1').replace(/\.html$/, '')}`;
  let url;
  try {
    url = new URL(address, base);
  } catch {
    return fail(from, `the address "${address}" is malformed`);
  }
  if (url.protocol === 'http:') fail(from, `not a secure address: ${address}`);
  if (url.origin !== origin) return;
  const file = open(url.pathname);
  if (!file) return fail(from, `broken link ${address}`);
  const anchor = decodeURIComponent(url.hash.slice(1));
  if (anchor && anchor !== 'top' && pages.has(file) && !pages.get(file).ids.has(anchor)) fail(from, `no "#${anchor}" on the page ${address}`);
  return file;
}
const candidates = (srcset) => srcset.split(/,\s+/).map((part) => {
  const [url, width = ''] = part.trim().split(/\s+/);
  return { url, width: width.endsWith('w') ? parseInt(width) : 0 };
});

let heaviest = { total: 0 };
for (const [path, { html, tags }] of pages) {
  const seen = new Set();
  for (const tag of tags) {
    const id = attr(tag, 'id');
    if (id && seen.has(id)) fail(path, `the id "${id}" is there twice`);
    if (id) seen.add(id);
  }
  const load = new Set();
  let code = 0;
  for (const tag of tags) {
    const name = tag.match(/^<([^\s>/]+)/)[1].toLowerCase();
    for (const key of ['href', 'src', 'poster', 'action']) if (attr(tag, key) !== null) link(path, attr(tag, key));
    const handler = tag.match(/\s(on[a-z]+)=/);
    if (handler) fail(path, `the security policy blocks the inline ${handler[1]} on <${name}>, use addEventListener`);
    const srcset = attr(tag, 'srcset');
    if (srcset) for (const { url } of candidates(srcset)) link(path, url);
    if (name === 'meta' && /^(og:image|og:url)$/.test(attr(tag, 'property') ?? '')) link(path, attr(tag, 'content'));
    if (name === 'img' && attr(tag, 'alt') === null) fail(path, `picture without alt: ${attr(tag, 'src')}`);

    const file = (url) => url?.startsWith('/') && open(new URL(url, origin).pathname);
    if (name === 'link' && /stylesheet|modulepreload/.test(attr(tag, 'rel') ?? '')) load.add(file(attr(tag, 'href')));
    if (name === 'link' && attr(tag, 'as') === 'font') load.add(file(attr(tag, 'href')));
    if (name === 'script' && attr(tag, 'src')) load.add(file(attr(tag, 'src')));
    if (name === 'img' && attr(tag, 'loading') !== 'lazy') {
      const fit = srcset && candidates(srcset).filter((c) => c.width).sort((a, b) => a.width - b.width);
      load.add(file(fit?.length ? (fit.find((c) => c.width >= PHONE) ?? fit.at(-1)).url : attr(tag, 'src')));
    }
  }
  const weight = gzipSync(html).length;
  let total = weight;
  for (const file of load) {
    if (!file) continue;
    const text = /\.(css|js)$/.test(file);
    const bytes = text ? gzip(file) : statSync(file).size;
    if (text) code += bytes;
    total += bytes;
  }
  if (weight > BUDGET.html) fail(path, `the page is ${Math.round(weight / KB)} KB, the budget is ${BUDGET.html / KB} KB`);
  if (code > BUDGET.code) fail(path, `styles and scripts are ${Math.round(code / KB)} KB, the budget is ${BUDGET.code / KB} KB`);
  if (total > BUDGET.first) fail(path, `the first screen loads ${Math.round(total / KB)} KB, the budget is ${BUDGET.first / KB} KB`);
  if (total > heaviest.total) heaviest = { path, total, weight, code };
}
for (const css of globSync('dist/**/*.css').map(slash))
  for (const [, url] of readFileSync(css, 'utf8').matchAll(/url\(["']?([^"')]+)["']?\)/g)) if (!url.startsWith('data:') && !url.startsWith('#')) link(css, url);
for (const [, url] of readFileSync('dist/sitemap.xml', 'utf8').matchAll(/(?:<loc>|href=")([^<"]+)/g)) link('dist/sitemap.xml', url);

// ---------- pictures
let pictures = 0;
for (const file of globSync('dist/**/*.{webp,avif,jpg,jpeg,png,gif,svg}').map(slash)) {
  pictures++;
  const bytes = statSync(file).size;
  if (bytes > BUDGET.picture) fail(file, `${Math.round(bytes / KB)} KB, the budget is ${BUDGET.picture / KB} KB`);
}
const source = globSync('src/**/*.{json,astro,ts,css,md}').map((file) => readFileSync(file, 'utf8')).join('\n');
for (const file of globSync('src/assets/**/*.*').map(slash)) if (!source.includes(file.replace('src/assets/', ''))) fail(file, 'nothing uses this file');

// ---------- both languages
const ONE_LANGUAGE = new Set(['src/data/site.json postDialog.originalInAzerbaijani']); // a note only English readers need
function translated(value, where) {
  if (!value || typeof value !== 'object') return;
  if ('az' in value || 'en' in value) {
    const empty = (side) => value[side] === undefined || value[side] === null || (typeof value[side] === 'string' && !value[side].trim());
    // null on both sides says that there is no text at all, for example a post with a picture only
    const none = value.az === null && value.en === null;
    for (const side of ['az', 'en']) if (empty(side) && !none && !ONE_LANGUAGE.has(where)) fail(where, `no ${side} text`);
  }
  for (const [key, child] of Object.entries(value)) translated(child, where + (/\.json$/.test(where) ? ' ' : '.') + key);
}
for (const file of globSync('src/data/*.json').map(slash)) translated(JSON.parse(readFileSync(file, 'utf8')), file);

if (errors.length) {
  console.error(`${errors.length} problems:\n` + errors.map((line) => `  ${line}`).join('\n'));
  process.exit(1);
}
console.log(`${pages.size} pages and ${pictures} pictures are fine. Heaviest first screen: ${heaviest.path}, ${Math.round(heaviest.total / KB)} KB.`);
