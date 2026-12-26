import { Link } from 'react-router-dom';
import { useSite } from '../hooks';
import CallToAction from '../components/CallToAction';
import Clip from '../components/Clip';

export default function Services() {
  const { t, to } = useSite();
  const { services } = t;
  return (
    <>
      <div className="page-head">
        <h1>{services.title}</h1>
        <p>{services.text}</p>
      </div>
      <div className="services light">
        {services.items.map((item) => (
          <section key={item.id} id={item.id} className="service">
            <Clip name={item.clip} ratio={item.ratio} />
            <div className="service-text">
              <h2>{item.title}</h2>
              <p>{item.long}</p>
              <p className="service-suited"><strong>{services.suited}</strong> {item.suited}</p>
              <Link className="text-link" to={`${to('contact')}?type=${item.id}`} aria-label={`${t.actions.request}: ${item.title}`}>
                {t.actions.request}
              </Link>
            </div>
          </section>
        ))}
        <p className="services-credit">{services.credit}</p>
      </div>
      <CallToAction />
    </>
  );
}
