import { Link, useNavigate } from 'react-router-dom';
import { useSite } from '../hooks';
import { canTransition, withTransition } from '../transition';

/** Link to the page of one film; its still moves along to the new page. */
export default function FilmLink({ project, children, ...rest }) {
  const { to } = useSite();
  const navigate = useNavigate();
  const path = to('film', project.id);

  const onClick = (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button || !canTransition()) return;
    event.preventDefault();
    withTransition(() => navigate(path));
  };

  return <Link to={path} onClick={onClick} {...rest}>{children}</Link>;
}
