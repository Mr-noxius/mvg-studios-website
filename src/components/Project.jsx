import { useFilm, useSite } from '../hooks';
import PlayIcon from './PlayIcon';
import Still from './Still';

export default function Project({ project, detailed = false }) {
  const { lang, t } = useSite();
  const openFilm = useFilm();
  const text = project[lang];

  return (
    <article className="project">
      <button type="button" className="project-frame" onClick={() => openFilm(project)}>
        <Still name={project.image} alt={text.alt} sizes="(min-width: 900px) 66vw, 100vw" />
        <span className="play">
          <PlayIcon />
          {t.actions.watch}
          <span className="play-time">{project.duration}</span>
        </span>
      </button>
      <div className="project-text">
        <h2>{project.title}</h2>
        <p className="project-kind">{text.kind}</p>
        <p>{text.text}</p>
        {detailed && (
          <dl>
            <div><dt>{t.work.for}</dt><dd>{text.context}</dd></div>
            <div><dt>{t.work.year}</dt><dd>{project.year}</dd></div>
            <div><dt>{t.work.makers}</dt><dd>{project.makers}</dd></div>
          </dl>
        )}
      </div>
    </article>
  );
}
