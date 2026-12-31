// Runs after the build. Writes the content security policy into every page, with the hashes of its own inline scripts,
// so no other script can run. frame-ancestors cannot be set in a page: it is a header in vercel.json.
import { createHash } from 'node:crypto';
import { globSync, readFileSync, writeFileSync } from 'node:fs';

const pages = globSync('dist/**/*.html');
for (const page of pages) {
  const html = readFileSync(page, 'utf8').replace(/<meta http-equiv="content-security-policy"[^>]*>/i, '');
  const hashes = new Set();
  for (const [, attributes, code] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    if (/\ssrc=/.test(attributes) || /type="?application\/(ld\+)?json/.test(attributes)) continue;
    hashes.add(`'sha256-${createHash('sha256').update(code).digest('base64')}'`);
  }
  const policy = [
    "default-src 'self'",
    ["script-src 'self'", ...hashes].join(' '),
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data:",
    "object-src 'none'",
    "base-uri 'none'",
    "form-action 'self'",
  ].join('; ');
  const tag = `<meta http-equiv="content-security-policy" content="${policy}">`;
  if (!/<meta charset="?utf-8"?\s*\/?>/i.test(html)) throw new Error(`${page}: no <meta charset>, the policy has no place`);
  writeFileSync(page, html.replace(/<meta charset="?utf-8"?\s*\/?>/i, (charset) => charset + tag));
}
console.log(`Content security policy written into ${pages.length} pages`);
