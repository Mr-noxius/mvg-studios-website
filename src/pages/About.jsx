import { useSite } from '../hooks';
import CallToAction from '../components/CallToAction';
import Still from '../components/Still';

export default function About() {
  const { t } = useSite();
  const { about } = t;
  return (
    <>
      <div className="page-head">
        <h1>{about.title}</h1>
      </div>
      <div className="about">
        <figure>
          <Still name="winnaar" alt={about.imageAlt} eager sizes="(min-width: 900px) 58vw, 100vw" />
          <figcaption>{about.caption}</figcaption>
        </figure>
        <div className="about-text">
          {about.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
      </div>
      <section className="section crew">
        <h2>{about.crewTitle}</h2>
        <p>{about.crewText}</p>
      </section>
      <CallToAction />
    </>
  );
}
