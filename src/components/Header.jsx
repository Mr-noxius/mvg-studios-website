import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useSite } from '../hooks';
import { pathFor } from '../site';
import Logo from './Logo';

const LINKS = ['work', 'services', 'about', 'contact'];

export default function Header() {
  const { lang, page, project, t, to } = useSite();
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const menu = useRef(null);
  const other = lang === 'nl' ? 'en' : 'nl';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    menu.current?.close();
  }, [pathname]);

  const links = LINKS.map((key) => (
    <li key={key}><NavLink to={to(key)}>{t.nav[key]}</NavLink></li>
  ));
  const language = (
    <Link className="language" to={pathFor(other, page ?? 'home', project?.id)} lang={other} hrefLang={other}>
      {other === 'en' ? 'English' : 'Nederlands'}
    </Link>
  );

  return (
    <header className={`header${scrolled ? ' is-scrolled' : ''}`}>
      <Link className="header-logo" to={to('home')} aria-label={t.nav.home}><Logo /></Link>
      <nav className="header-nav" aria-label={t.nav.menu}>
        <ul>{links}</ul>
        {language}
      </nav>
      <button type="button" className="menu-button" aria-haspopup="dialog" onClick={() => menu.current.showModal()}>
        {t.nav.menu}
      </button>
      <dialog ref={menu} className="menu" aria-label={t.nav.menu}>
        <div className="menu-top">
          <Logo className="menu-logo" />
          <button type="button" className="menu-button" onClick={() => menu.current.close()}>{t.nav.close}</button>
        </div>
        {/* Tapping the page you are already on should close the menu as well. */}
        <ul onClick={(event) => event.target.closest('a') && menu.current.close()}>{links}</ul>
        {language}
      </dialog>
    </header>
  );
}
