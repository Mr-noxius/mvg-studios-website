import { Link } from 'react-router-dom';
import { useSite } from '../hooks';
import { site } from '../site';
import Logo from './Logo';

const SOCIALS = [['YouTube', site.youtube], ['Instagram', site.instagram], ['Vimeo', site.vimeo], ['LinkedIn', site.linkedin]];

export default function Footer() {
  const { t, to } = useSite();
  const details = [
    site.legalName,
    site.address,
    site.kvk && `KVK ${site.kvk}`,
    site.btw && `Btw ${site.btw}`,
  ].filter(Boolean);

  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-brand">
          <Logo />
          <p className="slogan" lang="en">{site.slogan}</p>
        </div>
        <div>
          <h2>{t.footer.contact}</h2>
          <ul>
            <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
            {site.phone && <li><a href={`tel:${site.phone.replace(/[^+\d]/g, '')}`}>{site.phone}</a></li>}
            <li>Amsterdam</li>
          </ul>
        </div>
        <div>
          <h2>{t.footer.pages}</h2>
          <ul>
            {['work', 'services', 'about', 'contact'].map((key) => (
              <li key={key}><Link to={to(key)}>{t.nav[key]}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h2>{t.footer.follow}</h2>
          <ul>
            {SOCIALS.filter(([, url]) => url).map(([name, url]) => (
              <li key={name}><a href={url} target="_blank" rel="noopener">{name}</a></li>
            ))}
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {site.name}</span>
        {details.map((line) => <span key={line}>{line}</span>)}
        <Link to={to('privacy')}>{t.footer.privacy}</Link>
      </div>
    </footer>
  );
}
