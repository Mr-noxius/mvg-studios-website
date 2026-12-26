import content from './content.json';
import montages from './montages.json';

export { content, montages };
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

/** Path of a page. A film page takes the project id: pathFor('nl', 'film', 'gevormd-door-druk'). */
export const pathFor = (lang, page, id) => {
  const slug = page === 'film' ? `${PAGES.work}/${id}` : PAGES[page];
  return `/${[lang === 'en' ? 'en' : '', slug].filter(Boolean).join('/')}`;
};

/** Turns a URL path into { lang, page, project }. page is null when nothing matches. */
export const parsePath = (pathname) => {
  const parts = pathname.split('/').filter(Boolean);
  const lang = parts[0] === 'en' ? 'en' : 'nl';
  if (lang === 'en') parts.shift();
  if (parts.length === 2 && parts[0] === PAGES.work) {
    const project = projects.find(({ id }) => id === parts[1]);
    return { lang, page: project ? 'film' : null, project };
  }
  const slug = parts.join('/');
  const match = Object.entries(PAGES).find(([, value]) => value === slug);
  return { lang, page: match ? match[0] : null };
};

/** Every address the site has, for the routes, the static HTML and the sitemap. */
export const allPages = [
  ...Object.keys(PAGES).map((page) => ({ page })),
  ...projects.map((project) => ({ page: 'film', project })),
];

/** Title, description and link tags for one page. Used for the static HTML and on navigation. */
export const headFor = (lang, page, project) => {
  const meta = page === 'film'
    ? { metaTitle: `${project.title}: ${project[lang].kind.toLowerCase()} | ${site.name}`, metaDescription: project[lang].text }
    : content[lang][page ?? 'notFound'];
  const url = (language) => site.url + pathFor(language, page, project?.id);
  return {
    title: meta.metaTitle,
    description: meta.metaDescription,
    canonical: page ? url(lang) : null,
    alternates: page ? { nl: url('nl'), en: url('en') } : null,
    image: `${site.url}/og${project ? `-${project.id}` : ''}.jpg`,
  };
};
