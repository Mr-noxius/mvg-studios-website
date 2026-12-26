import { Link } from 'react-router-dom';
import { useSite } from '../hooks';

export default function NotFound() {
  const { t, to } = useSite();
  return (
    <div className="page-head not-found">
      <h1>{t.notFound.title}</h1>
      <p>{t.notFound.text}</p>
      <Link className="button" to={to('home')}>{t.notFound.button}</Link>
    </div>
  );
}
