import { useSite } from '../hooks';
import { projects } from '../site';
import CallToAction from '../components/CallToAction';
import Project from '../components/Project';

export default function Work() {
  const { t } = useSite();
  return (
    <>
      <div className="page-head">
        <h1>{t.work.title}</h1>
        <p>{t.work.text}</p>
      </div>
      <div className="projects">
        {projects.map((project) => <Project key={project.id} project={project} detailed />)}
      </div>
      <CallToAction />
    </>
  );
}
