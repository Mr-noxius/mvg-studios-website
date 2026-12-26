// Turns the built app into one static HTML file per page, so search engines and
// link previews see the full text. Runs as the last step of `npm run build`.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const server = path.join(root, 'dist-ssr');
const { render, site, projects, PAGES, pathFor, headFor } = await import(
  pathToFileURL(path.join(server, 'entry-server.js'))
);

const escape = (text) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const jsonLd = (data) => `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;

const organisation = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': `${site.url}/#studio`,
  name: site.name,
  url: site.url,
  email: site.email,
  image: `${site.url}/og.jpg`,
  founder: { '@type': 'Person', name: 'Menno van Gils' },
  address: { '@type': 'PostalAddress', addressLocality: 'Amsterdam', addressCountry: 'NL' },
  sameAs: [site.youtube, site.instagram, site.vimeo, site.linkedin].filter(Boolean),
  ...(site.phone && { telephone: site.phone }),
};

const videos = (lang) => projects.map((project) => {
  const [minutes, seconds] = project.duration.split(':');
  return {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: project.title,
    description: project[lang].text,
    thumbnailUrl: `${site.url}/media/${project.image}-1280.webp`,
    uploadDate: project.published,
    duration: `PT${Number(minutes)}M${Number(seconds)}S`,
    ...(project.video
      ? { contentUrl: site.url + project.video }
      : { embedUrl: `https://www.youtube-nocookie.com/embed/${project.youtubeId}` }),
  };
});

const headHtml = (lang, page) => {
  const head = headFor(lang, page);
  const tags = [
    `<title>${escape(head.title)}</title>`,
    `<meta name="description" content="${escape(head.description)}" />`,
  ];
  if (!page) return [...tags, '<meta name="robots" content="noindex" />'].join('\n    ');
  tags.push(
    `<link rel="canonical" href="${head.canonical}" />`,
    `<link rel="alternate" hreflang="nl" href="${head.alternates.nl}" />`,
    `<link rel="alternate" hreflang="en" href="${head.alternates.en}" />`,
    `<link rel="alternate" hreflang="x-default" href="${head.alternates.nl}" />`,
    '<meta property="og:type" content="website" />',
    `<meta property="og:site_name" content="${site.name}" />`,
    `<meta property="og:locale" content="${lang === 'en' ? 'en_GB' : 'nl_NL'}" />`,
    `<meta property="og:title" content="${escape(head.title)}" />`,
    `<meta property="og:description" content="${escape(head.description)}" />`,
    `<meta property="og:url" content="${head.canonical}" />`,
    `<meta property="og:image" content="${site.url}/og.jpg" />`,
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    '<meta name="twitter:card" content="summary_large_image" />',
  );
  if (page === 'home') {
    tags.push(jsonLd(organisation));
    if (!site.heroVideo) {
      const src = `/media/${site.heroImage}`;
      tags.push(`<link rel="preload" as="image" imagesrcset="${src}-640.webp 640w, ${src}-1280.webp 1280w" imagesizes="100vw" />`);
    }
  }
  if (page === 'work') tags.push(...videos(lang).map(jsonLd));
  return tags.join('\n    ');
};

const template = await readFile(path.join(dist, 'index.html'), 'utf8');
const build = (lang, page, url) => template
  .replace('<html lang="nl">', `<html lang="${lang}">`)
  .replace('<!--head-->', () => headHtml(lang, page))
  .replace('<div id="root"><!--app--></div>', () => `<div id="root" data-path="${page ? url : ''}">${render(url)}</div>`);

const urls = [];
for (const lang of ['nl', 'en']) {
  for (const page of Object.keys(PAGES)) {
    const url = pathFor(lang, page);
    urls.push({ lang, page, url });
    const file = path.join(dist, url, 'index.html');
    await mkdir(path.dirname(file), { recursive: true });
    await writeFile(file, build(lang, page, url));
  }
}
await writeFile(path.join(dist, '404.html'), build('nl', null, '/404'));

const sitemap = urls.map(({ page, url }) => {
  const { alternates } = headFor('nl', page);
  return `  <url>
    <loc>${site.url}${url}</loc>
    <xhtml:link rel="alternate" hreflang="nl" href="${alternates.nl}"/>
    <xhtml:link rel="alternate" hreflang="en" href="${alternates.en}"/>
  </url>`;
}).join('\n');
await writeFile(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${sitemap}
</urlset>
`);
await writeFile(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`);
await rm(server, { recursive: true });
console.log(`Prerendered ${urls.length} pages and the 404 page`);
