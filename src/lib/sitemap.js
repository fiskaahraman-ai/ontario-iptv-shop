// The three sitemaps come straight from the page data, so a page added there appears here by itself.
import { site } from '@/config/site';
import { allPages } from '@/data';

export function groups() {
  const g = { pages: [], guides: [], posts: [] };
  for (const p of allPages) {
    if (p.noindex) continue;
    const key = p.type === 'post' ? 'posts' : p.type === 'guide' ? 'guides' : 'pages';
    g[key].push({ path: p.path, lastmod: p.updated });
  }
  return g;
}
const wrap = (body) => new Response(`<?xml version="1.0" encoding="UTF-8"?>\n${body}\n`, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
export const urlset = (name) => wrap(`<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${groups()[name].map((e) => `  <url><loc>${site.url}${e.path}</loc><lastmod>${e.lastmod}</lastmod></url>`).join('\n')}\n</urlset>`);
export const index = () => wrap(`<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${Object.entries(groups()).filter(([, l]) => l.length).map(([n, l]) => `  <sitemap><loc>${site.url}/sitemap-${n}.xml</loc><lastmod>${l.map((e) => e.lastmod).sort().pop()}</lastmod></sitemap>`).join('\n')}\n</sitemapindex>`);
