import { Link, useParams } from 'react-router-dom';
import usePage from '../hooks/usePage';
import PageHero from '../components/PageHero.jsx';
import ProjectCard from '../components/ProjectCard.jsx';
import { getProject, projects, STATUS } from '../data/projects.js';

// Detail page for projects that have no dedicated brochure page (the nine brochure pages keep their own routes).
export default function ProjectDetails() {
  const { slug } = useParams();
  const p = getProject(slug);
  usePage({ title: p ? `${p.name} | The Avenue Builders & Developers` : 'Project not found | The Avenue', description: p ? p.summary : '', image: p?.image });
  if (!p) {
    return <><PageHero title="Project not found." crumbs={[{ label: 'Projects', to: '/projects' }]} /><section className="section container"><Link className="btn" to="/projects">View all projects</Link></section></>;
  }
  const more = projects.filter((x) => x.slug !== p.slug && x.status === p.status && x.type === p.type).slice(0, 3);
  return (
    <>
      <PageHero eyebrow={`${STATUS[p.status]} · ${p.type}`} title={p.name} lead={p.location} image={p.image} crumbs={[{ label: 'Projects', to: '/projects' }, { label: p.name }]} />
      <section className="section">
        <div className="container pd-grid">
          <div className="pd-media"><img src={p.image} alt={`${p.name}, ${p.location}`} decoding="async" /></div>
          <div>
            <h2 style={{ fontSize: 'var(--fs-h3)', marginBottom: '1.25rem' }}>About the project</h2>
            <p className="lead">{p.summary}</p>
            <dl className="dl">
              <div><dt>Status</dt><dd>{p.statusLabel}</dd></div>
              <div><dt>Type</dt><dd>{p.type}</dd></div>
              <div><dt>Location</dt><dd>{p.location}</dd></div>
              <div><dt>MahaRERA</dt><dd>{p.rera ? <span className="rera-no">{p.rera}</span> : <span className="rera-pending">To be supplied</span>}</dd></div>
            </dl>
            <div className="hero__actions" style={{ marginTop: 0 }}>
              <Link className="btn" to={`/contact?project=${p.slug}`}>Enquire about this project</Link>
              {p.brochurePdf && <a className="btn btn--outline" href={p.brochurePdf} target="_blank" rel="noopener noreferrer">View brochure (PDF)</a>}
            </div>
          </div>
        </div>
      </section>
      {more.length > 0 && <section className="section section--surface"><div className="container"><div className="section-head"><h2>More {p.type.toLowerCase()} projects</h2></div><div className="pgrid">{more.map((m) => <ProjectCard key={m.slug} project={m} />)}</div></div></section>}
    </>
  );
}
