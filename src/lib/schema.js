import { site } from '@/config/site';
import { plans } from '@/config/plans';
import { byPath } from '@/data';

const abs = (p) => `${site.url}${p}`;
const org = { '@type': 'Organization', '@id': abs('/#shop'), name: site.name, alternateName: site.alternate, url: abs('/'), logo: abs('/apple-icon.png'), areaServed: { '@type': 'AdministrativeArea', name: 'Ontario, Canada' } };

export function graph(page) {
  const list = [org, { '@type': 'WebSite', '@id': abs('/#web'), name: site.name, url: abs('/'), inLanguage: 'en-CA', publisher: { '@id': abs('/#shop') } }];
  if (page.path !== '/') {
    const trail = [['Home', '/']];
    if (page.type === 'post') trail.push(['Blog', '/blog/']);
    trail.push([page.crumb, page.path]);
    list.push({ '@type': 'BreadcrumbList', itemListElement: trail.map(([name, p], i) => ({ '@type': 'ListItem', position: i + 1, name, item: abs(p) })) });
  }
  if (page.type === 'guide' || page.type === 'post') {
    list.push({ '@type': page.type === 'post' ? 'BlogPosting' : 'Article', headline: page.h1, description: page.meta, mainEntityOfPage: abs(page.path), image: abs(`/img/${page.img[0]}.webp`), datePublished: page.published || page.updated, dateModified: page.updated, author: { '@type': 'Organization', name: 'Support team', url: abs('/about/') }, publisher: { '@id': abs('/#shop') } });
  }
  if (page.type === 'pricing') {
    list.push({ '@type': 'Product', name: 'Ontario TV streaming plan', description: page.meta, image: abs(`/img/${page.img[0]}.webp`), brand: { '@type': 'Brand', name: site.name }, offers: plans.flatMap((p) => p.prices.map((price, i) => ({ '@type': 'Offer', name: `${p.months} months, ${i + 1} screen${i ? 's' : ''}`, price, priceCurrency: 'CAD', url: abs('/pricing/'), availability: 'https://schema.org/InStock' }))) });
  }
  const faq = page.blocks.filter(([k]) => k === 'faq').flatMap(([, q]) => q);
  if (faq.length) list.push({ '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1') } })) });
  return { '@context': 'https://schema.org', '@graph': list };
}

export function metaFor(path) {
  const p = byPath[path];
  const image = p.img ? `/img/${p.img[0]}.webp` : '/img/ontario-channel-and-sport-tile-wall.webp';
  return {
    title: p.title, description: p.meta,
    alternates: { canonical: abs(path) },
    robots: p.noindex ? { index: false, follow: true } : undefined,
    openGraph: { title: p.title, description: p.meta, url: abs(path), siteName: site.name, locale: 'en_CA', type: p.type === 'post' || p.type === 'guide' ? 'article' : 'website', images: [abs(image)] },
  };
}
