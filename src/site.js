import content from './content.json';

export { content };
export const { site, projects } = content;

/** Every public page, by key. The Dutch version lives at the root, English under /en. */
export const PAGES = {
  home: '',
  work: 'work',
  services: 'services',
  about: 'about',
  contact: 'contact',
  privacy: 'privacy',
};

export const pathFor = (lang, page) => {
  const parts = [lang === 'en' ? 'en' : '', PAGES[page]].filter(Boolean);
  return `/${parts.join('/')}`;
};

/** Turns a URL path into { lang, page }. page is null when nothing matches. */
export const parsePath = (pathname) => {
  const parts = pathname.split('/').filter(Boolean);
  const lang = parts[0] === 'en' ? 'en' : 'nl';
  if (lang === 'en') parts.shift();
  const slug = parts.join('/');
  const match = Object.entries(PAGES).find(([, value]) => value === slug);
  return { lang, page: match ? match[0] : null };
};

/** Title, description and link tags for one page. Used for the static HTML and on navigation. */
export const headFor = (lang, page) => {
  const { metaTitle, metaDescription } = content[lang][page ?? 'notFound'];
  return {
    title: metaTitle,
    description: metaDescription,
    canonical: page ? site.url + pathFor(lang, page) : null,
    alternates: page ? { nl: site.url + pathFor('nl', page), en: site.url + pathFor('en', page) } : null,
  };
};
