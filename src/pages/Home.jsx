import { Link } from 'react-router-dom';
import { useFilm, useSite } from '../hooks';
import { montages, projects, site } from '../site';
import CallToAction from '../components/CallToAction';
import FilmLink from '../components/FilmLink';
import FormatPicker from '../components/FormatPicker';
import HeroMedia from '../components/HeroMedia';
import Montage from '../components/Montage';
import PlayIcon from '../components/PlayIcon';
import Project from '../components/Project';

export default function Home() {
  const { t, to } = useSite();
  const openFilm = useFilm();
  const { home } = t;
  const heroFilm = projects.find(({ id }) => id === site.heroFilm) ?? projects[0];

  return (
    <>
      <section className="hero">
        <div className="hero-media"><HeroMedia /></div>
        <div className="hero-text">
          <h1>{home.title}</h1>
          <div className="hero-side">
            <p>{home.text}</p>
            <div className="actions">
              <button type="button" className="button" onClick={() => openFilm(heroFilm)}>
                <PlayIcon /> {t.actions.watch}
              </button>
              <Link className="text-link" to={to('contact')}>{t.actions.start}</Link>
            </div>
          </div>
          {site.heroVideo && <FilmLink project={heroFilm} className="hero-credit">{home.heroCredit}</FilmLink>}
        </div>
      </section>

      <section className="projects section-film">
        {projects.slice(0, 2).map((project) => <Project key={project.id} project={project} />)}
      </section>

      {montages[heroFilm.id] && <Montage id={heroFilm.id} />}

      <section className="section light">
        <div className="section-head">
          <h2>{home.servicesTitle}</h2>
          <p>{home.servicesText}</p>
        </div>
        <FormatPicker />
      </section>

      <section className="section">
        <h2>{home.processTitle}</h2>
        <ol className="process">
          {home.process.map(({ title, text }) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
        <Link className="text-link" to={to('about')}>{t.actions.about}</Link>
      </section>

      <CallToAction />
    </>
  );
}
