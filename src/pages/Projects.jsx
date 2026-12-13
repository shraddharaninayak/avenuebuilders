import { useEffect } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import usePage from '../hooks/usePage';
import PageHero from '../components/PageHero.jsx';
import ProjectCard from '../components/ProjectCard.jsx';
import { projects, getProject, STATUS } from '../data/projects.js';

const TABS = ['ongoing', 'completed', 'upcoming'];

export default function Projects() {
  usePage({ title: 'Projects | The Avenue Builders & Developers', description: 'Ongoing, completed and upcoming residential and commercial projects by The Avenue in Nashik.', image: '/assets/building-milestone.jpg' });
  const [params, setParams] = useSearchParams();
  const { hash } = useLocation();
  const hashed = getProject(hash.slice(1)); // legacy deep links such as /projects#urbania
  const status = TABS.includes(params.get('status')) ? params.get('status') : hashed?.status || 'ongoing';
  const list = projects.filter((p) => p.status === status);

  useEffect(() => { if (hashed) document.getElementById(hashed.slug)?.scrollIntoView({ block: 'center' }); }, [hashed, status]);

  return (
    <>
      <PageHero eyebrow="Our projects" title="Developments across Nashik." lead="Residential and commercial addresses designed for distinction." image="/assets/building-milestone.jpg" crumbs={[{ label: 'Projects' }]} />
      <section className="section">
        <div className="container">
          <div className="tabs" role="tablist" aria-label="Project status">
            {TABS.map((t) => (
              <button key={t} role="tab" id={`tab-${t}`} aria-selected={status === t} aria-controls="project-panel" className="tab" type="button"
                onClick={() => setParams({ status: t }, { replace: true })}>{STATUS[t]}<small>{projects.filter((p) => p.status === t).length}</small></button>
            ))}
          </div>
          <div id="project-panel" role="tabpanel" aria-labelledby={`tab-${status}`}>
            {list.length ? (
              <div className="pgrid">{list.map((p) => <ProjectCard key={p.slug} project={p} id={p.slug} />)}</div>
            ) : (
              <div className="empty"><h3>No upcoming projects announced yet.</h3><p className="muted">New launches will be listed here. Register your interest and we will keep you informed.</p><Link className="btn" to="/contact">Register interest</Link></div>
            )}
          </div>
          <p className="note">MahaRERA-registered projects are listed on the <Link to="/rera-projects">RERA registered projects</Link> page.</p>
        </div>
      </section>
    </>
  );
}
