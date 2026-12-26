import { useSite } from '../hooks';
import { site } from '../site';

export default function Privacy() {
  const { t } = useSite();
  return (
    <>
      <div className="page-head">
        <h1>{t.privacy.title}</h1>
      </div>
      <div className="prose light">
        {t.privacy.sections.map(({ title, text }) => (
          <section key={title}>
            <h2>{title}</h2>
            <p>{text}</p>
          </section>
        ))}
        <p><a href={`mailto:${site.email}`}>{site.email}</a></p>
      </div>
    </>
  );
}
