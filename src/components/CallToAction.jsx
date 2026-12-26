import { Link } from 'react-router-dom';
import { useSite } from '../hooks';

export default function CallToAction() {
  const { t, to } = useSite();
  return (
    <section className="cta">
      <h2>{t.cta.title}</h2>
      <div>
        <p>{t.cta.text}</p>
        <Link className="button button-dark" to={to('contact')}>{t.actions.start}</Link>
      </div>
    </section>
  );
}
