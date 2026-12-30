// Run once on a fresh dist/ after the Astro build for GitHub project sites.
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { SITE } from '../src/site.ts';

const url = new URL(process.env.PAGES_URL ?? 'https://jeaniefun.github.io/jeanies-travel-blog/');
const base = url.pathname.replace(/\/$/, '');
const publicSite = url.origin + base;
for (const file of readdirSync('dist', {recursive:true})) {
  if (!/\.(html|css|js|xml|txt|json)$/.test(file)) continue;
  const path = 'dist/' + file;
  let text = readFileSync(path, 'utf8');
  // Local navigation, responsive image candidates, CSS fonts and search.
  text = text.replace(/(\b(?:href|src|srcset)=["']|,\s+(?=\/_astro\/)|url\(["']?|fetch\(["'`]|"url":")\/(?!\/)/g, '$1' + base + '/');
  // Canonical links, structured data, feed links and share destinations.
  text = text.replaceAll(SITE.url, publicSite)
             .replaceAll(encodeURIComponent(SITE.url), encodeURIComponent(publicSite));
  writeFileSync(path, text);
}
// Keep Astro’s _astro directory when GitHub publishes from a branch.
writeFileSync('dist/.nojekyll', '');
