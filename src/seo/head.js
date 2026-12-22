// The per-page <head> tags, as data. Used by Seo.jsx in the browser and by
// scripts/prerender at build time so both always agree.
import { SITE_URL } from './company';
import { buildSchema, urlFor } from './schema';

export const OG_IMAGE = `${SITE_URL}/og-image.png`;

export const headTags = (page) => {
  const robots = page.noindex
    ? `noindex, ${page.nofollow ? 'nofollow' : 'follow'}`
    : 'index, follow, max-image-preview:large, max-snippet:-1';
  const url = page.path ? urlFor(page.path) : null;
  const tags = [
    ['meta', { name: 'description', content: page.description }],
    ['meta', { name: 'robots', content: robots }],
    ['meta', { property: 'og:type', content: page.type === 'article' ? 'article' : 'website' }],
    ['meta', { property: 'og:site_name', content: 'CyberAries' }],
    ['meta', { property: 'og:locale', content: 'en_IN' }],
    ['meta', { property: 'og:title', content: page.title }],
    ['meta', { property: 'og:description', content: page.description }],
    ['meta', { property: 'og:image', content: OG_IMAGE }],
    ['meta', { property: 'og:image:width', content: '1200' }],
    ['meta', { property: 'og:image:height', content: '630' }],
    ['meta', { property: 'og:image:alt', content: 'CyberAries, independent cybersecurity audit firm' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:title', content: page.title }],
    ['meta', { name: 'twitter:description', content: page.description }],
    ['meta', { name: 'twitter:image', content: OG_IMAGE }],
  ];
  if (url) tags.push(['meta', { property: 'og:url', content: url }]);
  if (url && !page.noindex) tags.push(['link', { rel: 'canonical', href: url }]);
  if (page.datePublished) tags.push(['meta', { property: 'article:published_time', content: page.datePublished }]);
  return { title: page.title, tags, schema: buildSchema(page) };
};
