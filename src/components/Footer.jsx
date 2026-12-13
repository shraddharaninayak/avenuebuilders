import { Link } from 'react-router-dom';
import { company } from '../data/company.js';
import { footerExplore, footerInsights } from '../data/navigation.js';

export default function Footer() {
  return (
    <footer className="av-footer">
      <div className="container">
        <div className="av-footer__grid">
          <div>
            <img src={company.logoLight} alt={company.name} width="105" height="44" loading="lazy" />
            <p className="muted" style={{ maxWidth: '22rem', color: 'var(--text-on-dark-muted)' }}>{company.tagline}. Residential and commercial developments across Nashik since {company.established}.</p>
          </div>
          <nav aria-label="Explore"><h2>Explore</h2><ul>{footerExplore.map((l) => <li key={l.to}><Link to={l.to}>{l.label}</Link></li>)}</ul></nav>
          <nav aria-label="Insights"><h2>Insights</h2><ul>{footerInsights.map((l) => <li key={l.to}><Link to={l.to}>{l.label}</Link></li>)}</ul></nav>
          <div>
            <h2>Visit &amp; contact</h2>
            <address>
              {company.address}<br /><br />
              {company.phones.map((p) => <span key={p}><a href={`tel:${p.replace(/\s/g, '')}`}>{p}</a><br /></span>)}
              <a href={`mailto:${company.email}`}>{company.email}</a><br /><br />
              {company.hours}
            </address>
          </div>
        </div>
        <p className="av-footer__disclaimer">Project imagery is indicative. Specifications, amenities and availability are subject to change; refer to the MahaRERA-registered details of each project.</p>
        <div className="av-footer__bottom">
          <span>© {new Date().getFullYear()} {company.name}</span>
          <a href={company.social.facebook} target="_blank" rel="noopener noreferrer">Facebook</a>
        </div>
      </div>
    </footer>
  );
}
