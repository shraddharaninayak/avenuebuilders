import { Link } from 'react-router-dom';
import { awards } from '../data/awards.js';
import { projects } from '../data/projects.js';
import Reveal from './Reveal.jsx';

export const registrations = projects.filter((p) => p.rera);

// Awards are shown only if recorded in data/awards.js; verified MahaRERA registrations from the project records are
// shown as credentials. Nothing here is invented.
export default function AwardsSection({ dark = false, compact = false }) {
  return (
    <section className={`section ${dark ? 'on-dark' : ''}`} aria-labelledby="awards-h">
      <div className="container">
        <div className="section-head section-head--row">
          <div>
            <span className="eyebrow">Awards &amp; Certifications</span>
            <h2 id="awards-h">Recognition, registrations and credentials.</h2>
          </div>
          {compact && <Link className="link-arrow" to="/awards">View all</Link>}
        </div>

        {awards.length > 0 ? (
          awards.map((a) => (
            <Reveal key={a.title + a.year} className="award">
              <div className="award__year">{a.year}</div>
              <div><h3>{a.title}</h3><p className="muted">{a.organization}{a.certification ? ` · ${a.certification}` : ''}</p>
                {a.document && <a className="link-arrow" href={a.document} target="_blank" rel="noopener noreferrer">View document</a>}</div>
              {a.image && <img className="award__img" src={a.image} alt={a.title} loading="lazy" decoding="async" />}
            </Reveal>
          ))
        ) : (
          <div className="placeholder">
            <span className="placeholder__tag">Content to be supplied</span>
            <p style={{ margin: 0, maxWidth: '40rem' }}>Industry awards and quality certifications will be listed here once the company provides them, with the awarding body, year and supporting document.</p>
          </div>
        )}

        {!compact && registrations.length > 0 && (
          <div style={{ marginTop: 'clamp(3rem, 6vw, 5rem)' }}>
            <h3 style={{ marginBottom: '1.5rem' }}>MahaRERA registrations</h3>
            <ul className="cred-list">
              {registrations.map((p) => (
                <li key={p.slug}>
                  <strong>{p.name}</strong>
                  <code>{p.rera}</code>
                  <Link className="link-arrow" to={p.href}>Project</Link>
                </li>
              ))}
            </ul>
            <p className="note">Registration numbers are as printed in each project&apos;s brochure. Verify on the <a href="https://maharera.maharashtra.gov.in" target="_blank" rel="noopener noreferrer">MahaRERA website</a>.</p>
          </div>
        )}
      </div>
    </section>
  );
}
