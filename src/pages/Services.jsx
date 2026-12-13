import { Link } from 'react-router-dom';
import usePage from '../hooks/usePage';
import PageHero from '../components/PageHero.jsx';
import Reveal from '../components/Reveal.jsx';
import { company } from '../data/company.js';

export default function Services() {
  usePage({ title: 'Services | The Avenue Builders & Developers', description: 'Residential development, commercial spaces, property trading and construction management in Nashik.', image: '/assets/hero-residential-nx.jpg' });
  return (
    <>
      <PageHero eyebrow="Integrated real estate solutions" title="Real estate & development disciplines." lead="Residential property development, commercial landmarks, property trading and turnkey construction management in Nashik." image="/assets/hero-residential-nx.jpg" crumbs={[{ label: 'Services' }]} />
      <section className="section--tight container">
        {company.services.map((s, i) => (
          <Reveal key={s.title} className="service">
            <div><span className="service__no">0{i + 1}</span><h2 style={{ fontSize: 'var(--fs-h3)', margin: '0.5rem 0 1rem' }}>{s.title}</h2><p className="muted">{s.text}</p><ul>{s.points.map((p) => <li key={p}>{p}</li>)}</ul></div>
            <div className="service__media"><img src={s.image} alt="" loading="lazy" decoding="async" /></div>
          </Reveal>
        ))}
      </section>
      <section className="section cta-band"><div className="container"><h2>Looking for commercial or residential space?</h2><div className="hero__actions"><Link className="btn" to="/contact">Contact our advisors</Link><Link className="btn btn--outline" to="/projects">Explore projects</Link></div></div></section>
    </>
  );
}
