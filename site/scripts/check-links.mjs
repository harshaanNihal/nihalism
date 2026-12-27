// Checks every internal link and anchor in the built site, as GitHub Pages will serve it under the base path.
// Usage: node scripts/check-links.mjs, after a build. Prints one broken link per line, exits 1 if there is any.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

// The same as `site` and `base` in astro.config.mjs.
const SITE = 'https://harshaannihal.github.io';
const BASE = '/nihalism/';
const dist = fileURLToPath(new URL('../dist', import.meta.url));

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" };
const decode = (value) => value.replace(/&(#x?[\da-f]+|\w+);/gi, (match, name) => {
  if (name[0] !== '#') return ENTITIES[name] ?? match;
  return String.fromCodePoint(name[1].toLowerCase() === 'x' ? parseInt(name.slice(2), 16) : Number(name.slice(1)));
});

const TAG = /<[a-z][^\s/>]*(?:\s+[^\s"'>/=]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'>]+))?|\s*\/)*\s*>/gi;
const ATTRIBUTE = /\s([^\s"'>/=]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+))/g;

function parse(html) {
  const ids = new Set();
  const links = [];
  // Comments and the insides of scripts and styles hold no links.
  const markup = html.replace(/(<(script|style)\b[^>]*>)[\s\S]*?(<\/\2>)/gi, '$1$3').replace(/<!--[\s\S]*?-->/g, '');
  for (const [tag] of markup.matchAll(TAG)) {
    for (const [, name, double, single, bare] of tag.matchAll(ATTRIBUTE)) {
      const value = decode(double ?? single ?? bare);
      if (name === 'id' || (name === 'name' && /^<a\s/i.test(tag))) ids.add(value);
      if (name === 'href' || name === 'src') links.push({ value, canonical: /\srel="canonical"/.test(tag) });
    }
  }
  return { ids, links };
}

const kindOf = (path) => statSync(join(dist, path), { throwIfNoEntry: false });

let files = [];
try {
  files = readdirSync(dist, { recursive: true }).map((file) => file.split(sep).join('/'));
} catch {
  // Reported below, together with an empty folder.
}
const pages = new Map(files.filter((file) => file.endsWith('.html') && kindOf(file).isFile())
  .map((file) => [file, parse(readFileSync(join(dist, file), 'utf8'))]));

// What is wrong with a link found on the page at `from`, or nothing.
function problem(value, from) {
  const url = new URL(value, SITE + BASE + from.replace(/(^|\/)index\.html$/, '$1'));
  if (url.origin !== SITE) return;
  // A full address outside the base path is another site on the same host.
  const written = /^([a-z]+:)?\/\//i.test(value);
  if (!url.pathname.startsWith(BASE)) return written ? undefined : `outside ${BASE}`;

  const path = decodeURIComponent(url.pathname.slice(BASE.length));
  const file = path === '' || path.endsWith('/') ? `${path}index.html` : path;
  const found = kindOf(file);
  if (!found) return 'no such page or file';
  if (found.isDirectory()) return 'needs a trailing slash';

  const anchor = decodeURIComponent(url.hash.slice(1));
  if (anchor && pages.has(file) && !pages.get(file).ids.has(anchor)) return `no element with id "${anchor}"`;
}

const broken = new Set();
let checked = 0;
for (const [from, { links }] of pages) {
  for (const { value, canonical } of links) {
    // The 404 page has no address of its own, so its canonical link leads nowhere by design.
    if (!value || (canonical && from === '404.html')) continue;
    checked += 1;
    const reason = problem(value.trim(), from);
    if (reason) broken.add(`${from}: ${value} (${reason})`);
  }
}

for (const line of broken) console.log(line);
if (!pages.size) console.log('check-links: no pages in dist/. Build first.');
else console.log(`check-links: ${checked} links on ${pages.size} pages, ${broken.size || 'none'} broken`);
process.exitCode = broken.size || !pages.size ? 1 : 0;
