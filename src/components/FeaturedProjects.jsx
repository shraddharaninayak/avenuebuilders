import { Link } from 'react-router-dom';
import { getProject } from '../data/projects.js';
import Reveal from './Reveal.jsx';

const FEATURED = ['aura', 'flora', 'aaryana']; // same three landmarks the original home page highlighted

export default function FeaturedProjects() {
  return (
    <section className="section" aria-labelledby="feat-h">
      <div className="container">
        <div className="section-head section-head--row">
          <div><span className="eyebrow">Featured developments</span><h2 id="feat-h">Signature landmarks of Nashik.</h2></div>
          <Link className="link-arrow" to="/projects">All projects</Link>
        </div>
        {FEATURED.map(getProject).map((p, i) => (
          <Reveal key={p.slug} className="feature">
            <Link to={p.href} className="feature__media" aria-label={p.name}><img src={p.image} alt={`${p.name}, ${p.location}`} loading="lazy" decoding="async" /></Link>
            <div>
              <span className="feature__no">{String(i + 1).padStart(2, '0')} · {p.statusLabel}</span>
              <h3><Link to={p.href}>{p.name}</Link></h3>
              <p className="feature__loc">{p.type} · {p.location}</p>
              <p className="muted">{p.summary}</p>
              <Link className="link-arrow" to={p.href}>Discover project</Link>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
