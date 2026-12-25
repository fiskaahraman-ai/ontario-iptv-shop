export const site = {
  name: 'Ontario IPTV Shop',
  url: 'https://www.ontario-iptv.shop',
  alternate: ['OntarioIPTV', 'ontario-iptv.shop'],
  wa: '212753936672',
  updated: '2026-12-24',
};
export const waLink = (text) => `https://wa.me/${site.wa}?text=${encodeURIComponent(text)}`;
