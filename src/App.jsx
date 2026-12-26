import { useEffect, useRef } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { useSite } from './hooks';
import { headFor, PAGES } from './site';
import Header from './components/Header';
import Footer from './components/Footer';
import FilmPlayer from './components/FilmPlayer';
import Home from './pages/Home';
import Work from './pages/Work';
import Services from './pages/Services';
import About from './pages/About';
import Contact from './pages/Contact';
import Privacy from './pages/Privacy';
import NotFound from './pages/NotFound';

const ELEMENTS = {
  home: <Home />,
  work: <Work />,
  services: <Services />,
  about: <About />,
  contact: <Contact />,
  privacy: <Privacy />,
};

export default function App() {
  const { pathname } = useLocation();
  const { lang, page, t } = useSite();
  const main = useRef(null);
  const firstRender = useRef(true);

  useEffect(() => {
    // The static HTML already holds the right tags for the first page.
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    const head = headFor(lang, page);
    document.documentElement.lang = lang;
    document.title = head.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', head.description);
    if (head.canonical) document.querySelector('link[rel="canonical"]')?.setAttribute('href', head.canonical);
    window.scrollTo(0, 0);
    main.current?.focus({ preventScroll: true });
  }, [pathname, lang, page]);

  return (
    <FilmPlayer>
      <a className="skip-link" href="#main">{t.nav.skip}</a>
      <Header />
      <main id="main" ref={main} tabIndex={-1}>
        <Routes>
          {Object.entries(PAGES).flatMap(([key, slug]) => [
            <Route key={key} path={`/${slug}`} element={ELEMENTS[key]} />,
            <Route key={`en-${key}`} path={`/en/${slug}`} element={ELEMENTS[key]} />,
          ])}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </FilmPlayer>
  );
}
