import { useFilm, useSite } from '../hooks';
import FilmLink from './FilmLink';
import PlayIcon from './PlayIcon';
import Still from './Still';

export function PlayTag({ project }) {
  const { t } = useSite();
  return (
    <span className="play">
      <PlayIcon />
      {t.actions.watch}
      <span className="play-time">{project.duration}</span>
    </span>
  );
}

export default function Project({ project }) {
  const { lang, t } = useSite();
  const openFilm = useFilm();
  const text = project[lang];

  return (
    <article className="project">
      <button type="button" className="project-frame" onClick={() => openFilm(project)}>
        <Still name={project.image} alt={text.alt} sizes="(min-width: 900px) 66vw, 100vw" transitionName={`still-${project.id}`} />
        <PlayTag project={project} />
      </button>
      <div className="project-text">
        <h2><FilmLink project={project}>{project.title}</FilmLink></h2>
        <p className="project-kind">{text.kind}, {project.year}</p>
        <p>{text.text}</p>
        <FilmLink project={project} className="text-link" aria-label={`${t.actions.more}: ${project.title}`}>
          {t.actions.more}
        </FilmLink>
      </div>
    </article>
  );
}
