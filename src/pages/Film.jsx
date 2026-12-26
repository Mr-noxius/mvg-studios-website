import { useFilm, useSite } from '../hooks';
import { montages, projects } from '../site';
import CallToAction from '../components/CallToAction';
import FilmLink from '../components/FilmLink';
import Montage from '../components/Montage';
import { PlayTag } from '../components/Project';
import Still from '../components/Still';

export default function Film() {
  const { lang, project, t } = useSite();
  const openFilm = useFilm();
  if (!project) return null;

  const text = project[lang];
  const next = projects[(projects.indexOf(project) + 1) % projects.length];

  return (
    <>
      <button type="button" className="film-hero project-frame" onClick={() => openFilm(project)}>
        <Still name={project.image} alt={text.alt} eager transitionName={`still-${project.id}`} />
        <PlayTag project={project} />
      </button>
      <div className="film-text">
        <h1>{project.title}</h1>
        <div>
          <p>{text.text}</p>
          <dl>
            <div><dt>{t.work.kind}</dt><dd>{text.kind}</dd></div>
            <div><dt>{t.work.for}</dt><dd>{text.context}</dd></div>
            <div><dt>{t.work.year}</dt><dd>{project.year}</dd></div>
            <div><dt>{t.work.makers}</dt><dd>{project.makers}</dd></div>
          </dl>
        </div>
      </div>
      {project.stills?.length > 0 && (
        <section className="stills" aria-label={t.film.stills}>
          {project.stills.map((still) => (
            <Still key={still.image} name={still.image} alt={still[lang]} sizes="(min-width: 900px) 50vw, 100vw" />
          ))}
        </section>
      )}
      {montages[project.id] && <Montage key={project.id} id={project.id} />}
      {next !== project && (
        <FilmLink project={next} className="next-film">
          <span>{t.film.next}</span>
          <strong>{next.title}</strong>
        </FilmLink>
      )}
      <CallToAction />
    </>
  );
}
