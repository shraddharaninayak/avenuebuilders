import { Link } from 'react-router-dom';

export default function ProjectCard({ project, id }) {
  const p = project;
  return (
    <article className="pcard" id={id}>
      <Link to={p.href} className="pcard__media" aria-label={`${p.name}: view project`}>
        <img src={p.image} alt={`${p.name}, ${p.location}`} loading="lazy" decoding="async" />
        <span className={`badge badge--${p.status} pcard__badge`}>{p.statusLabel}</span>
      </Link>
      <div className="pcard__body">
        <span className="pcard__type">{p.type}</span>
        <h3><Link to={p.href}>{p.name}</Link></h3>
        <p className="pcard__loc">{p.location}</p>
        {p.rera && <p className="pcard__rera">MahaRERA {p.rera}</p>}
        <Link className="link-arrow" to={p.href}>View project</Link>
      </div>
    </article>
  );
}
