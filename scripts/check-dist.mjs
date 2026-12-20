// Reads dist/ after `astro build`. Run: pnpm check:dist
import { readFileSync, existsSync } from "node:fs";
import { pages } from "../src/data/pages.ts";
import { TITLE_MAX, DESCRIPTION_MIN, DESCRIPTION_MAX } from "../src/lib/seo.ts";

const errors = [];
// A deploy build must not ship localhost canonicals. Set SITE_URL in the host.
if ((process.env.CF_PAGES || process.env.WORKERS_CI) && /localhost/.test(readFileSync("dist/index.html", "utf8").match(/rel="canonical" href="([^"]*)"/)?.[1] ?? ""))
  errors.push("canonical points at localhost: set SITE_URL");
const titles = new Set();
const sitemap = existsSync("dist/sitemap-0.xml") ? readFileSync("dist/sitemap-0.xml", "utf8") : "";
if (!existsSync("dist/sitemap-index.xml")) errors.push("missing sitemap-index.xml");
const fileOf = (path) => `dist${path === "/" ? "" : path}/index.html`;
const idsOf = (html) => [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);

for (const { path } of pages) {
  const file = fileOf(path);
  if (!existsSync(file)) { errors.push(`${path}: missing ${file}`); continue; }
  const html = readFileSync(file, "utf8");
  const title = html.match(/<title>(.*?)<\/title>/s)?.[1]?.trim();
  const desc = html.match(/<meta name="description" content="(.*?)"/s)?.[1];
  if (!title) errors.push(`${path}: no title`);
  else if (title.length > TITLE_MAX) errors.push(`${path}: title too long (${title.length})`);
  else if (titles.has(title)) errors.push(`${path}: duplicate title`);
  else titles.add(title);
  if (!desc) errors.push(`${path}: no description`);
  else if (desc.length < DESCRIPTION_MIN || desc.length > DESCRIPTION_MAX) errors.push(`${path}: description length ${desc.length}`);
  if (!/<link rel="canonical"/.test(html)) errors.push(`${path}: no canonical`);
  // Every local asset the head points at must exist in dist/.
  const assets = [...html.matchAll(/<(?:link|meta)[^>]*(?:href|content)="(https?:\/\/[^"/]+)?(\/[^"]+\.(?:png|ico|svg|webmanifest|woff2))"/g)];
  for (const [, , file] of assets) if (!existsSync(`dist${file}`)) errors.push(`${path}: missing asset ${file}`);
  if (!/property="og:image:alt"/.test(html)) errors.push(`${path}: no og:image:alt`);
  if (path === "/" && !/application\/ld\+json/.test(html)) errors.push(`${path}: no JSON-LD`);
  const h1 = (html.match(/<h1[\s>]/g) ?? []).length;
  if (h1 !== 1) errors.push(`${path}: ${h1} h1`);
  if (!sitemap.includes(path === "/" ? "/</loc>" : `${path}/</loc>`)) errors.push(`${path}: not in sitemap`);

  // Duplicate ids break anchors and aria references.
  const ids = idsOf(html);
  for (const id of new Set(ids.filter((id, i) => ids.indexOf(id) !== i))) errors.push(`${path}: duplicate id "${id}"`);

  // Every internal link with a #hash must hit an id on its target page.
  for (const [, href] of html.matchAll(/<a [^>]*href="([^"]*#[^"]+)"/g)) {
    const [target, hash] = href.split("#");
    const targetPath = target === "" ? path : target;
    const tFile = fileOf(targetPath);
    if (target.startsWith("http")) continue;
    if (!existsSync(tFile)) { errors.push(`${path}: link ${href} -> missing page`); continue; }
    if (!idsOf(readFileSync(tFile, "utf8")).includes(hash)) errors.push(`${path}: link ${href} -> no id "${hash}"`);
  }
}
if (sitemap.includes("/404")) errors.push("404 is in the sitemap");
if (!existsSync("dist/404.html")) errors.push("missing 404.html");

if (errors.length) { console.error(errors.join("\n")); process.exit(1); }
console.log(`dist ok: ${pages.length} page(s)`);
