/**
 * Checks the prerendered site in dist/client (run after build + prerender):
 *  - every internal href/src resolves to a file under the /AISafety/ base
 *  - every page has title, description, canonical, og:image
 *  - impact counters never render a literal 0 in the initial HTML
 *  - sitemap.xml lists every page
 * Exit code 1 on any failure.
 */
import { readdirSync, readFileSync, existsSync, statSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "dist/client");
const BASE = "/AISafety/";
const problems = [];

const pages = [];
(function walk(d) {
  for (const f of readdirSync(d)) {
    const p = join(d, f);
    if (statSync(p).isDirectory()) walk(p);
    else if (f === "index.html") pages.push(p);
  }
})(root);

const exists = (urlPath) => {
  const rel = decodeURIComponent(urlPath.slice(BASE.length)).split(/[?#]/)[0];
  const p = join(root, rel);
  return existsSync(p) && (statSync(p).isFile() || existsSync(join(p, "index.html")));
};

for (const file of pages) {
  const html = readFileSync(file, "utf8");
  const route = "/" + file.slice(root.length + 1).replace(/index\.html$/, "");
  for (const tag of ['<title>', 'name="description"', 'rel="canonical"', 'property="og:image"']) {
    if (!html.includes(tag)) problems.push(`${route}: missing ${tag}`);
  }
  for (const m of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const u = m[1];
    if (/^(https?:|mailto:|#|data:|tel:)/.test(u)) continue;
    if (u.startsWith("/") && !u.startsWith(BASE)) problems.push(`${route}: link outside base path: ${u}`);
    else if (u.startsWith(BASE) && !exists(u)) problems.push(`${route}: broken link ${u}`);
  }
  if (/font-display[^>]*>0(\+)?<\/div>/.test(html)) problems.push(`${route}: counter renders 0 in initial HTML`);
}

const sitemap = readFileSync(join(root, "sitemap.xml"), "utf8");
for (const file of pages) {
  const route = file.slice(root.length + 1).replace(/index\.html$/, "");
  const loc = `https://mrinala2009.github.io/AISafety/${route}`;
  if (!sitemap.includes(`<loc>${loc}</loc>`)) problems.push(`sitemap missing ${loc}`);
}

console.log(`Checked ${pages.length} pages.`);
if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log("All checks passed.");
