import usePage from '../hooks/usePage';
import PageHero from '../components/PageHero.jsx';
import FactsFigures from '../components/FactsFigures.jsx';
import Reveal from '../components/Reveal.jsx';
import { Link } from 'react-router-dom';
import { company } from '../data/company.js';

export default function About() {
  usePage({ title: 'About Us | The Avenue Builders & Developers', description: 'Established in 2019, The Avenue Builders & Developers is a property development and construction company in North Maharashtra.', image: '/assets/about-hero-building.jpg' });
  return (
    <>
      <PageHero eyebrow="Our legacy & heritage" title="Pioneering progressive real estate in Nashik." lead="Enduring passion, uncompromising quality and more than a decade's combined experience." image="/assets/about-hero-building.jpg" crumbs={[{ label: 'About' }]} />
      <section className="section">
        <div className="container split split--wide-media">
          <Reveal>
            <span className="eyebrow">Our story</span>
            <h2>We deliver beyond residential properties.</h2>
            <hr className="rule" />
            <p className="lead">We deliver to our customers the joy of living, the serenity of space, and the place to interact with family.</p>
            <p className="muted">Avenue Builders &amp; Developers, established in {company.established}, is a leading property development and construction company in North Maharashtra. With more than a decade&apos;s combined experience, the portfolio includes residential, commercial, industrial and agriculture developments, and more than 1.2 million sq. ft. delivered to date.</p>
            <p className="muted">The team focuses on meeting each client&apos;s need with innovative solutions, informed by international market trends. The company emphasises quality, customer satisfaction and strong relationships built on trust.</p>
          </Reveal>
          <Reveal delay={0.1} className="split__media"><img src="/assets/about-hero-building.jpg" alt="An Avenue development" loading="lazy" decoding="async" /></Reveal>
        </div>
      </section>
      <FactsFigures showLink />
      <section className="section">
        <div className="container">
          <div className="section-head"><span className="eyebrow">Executive leadership</span><h2>The directors of The Avenue.</h2></div>
          <div className="dgrid">
            {company.directors.map((d) => (
              <Reveal key={d.name} className="director">
                <img src={d.image} alt={d.name} loading="lazy" decoding="async" />
                <div><h3>{d.name}</h3><p className="eyebrow" style={{ margin: '0.75rem 0' }}>{d.role} · {d.qualification}</p><ul>{d.points.map((p) => <li key={p}>{p}</li>)}</ul></div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="section on-dark">
        <div className="container">
          <div className="section-head"><span className="eyebrow">Guiding principles</span><h2>Purpose, aspiration and philosophy.</h2>
            <p className="lead" style={{ marginTop: '1.5rem' }}>To create exceptional living experiences by blending creativity, sustainability and technology, while fostering a culture of trust, transparency and customer delight.</p></div>
          <div className="pillars">{company.principles.map((p) => <Reveal key={p.title} className="pillar"><h3>{p.title}</h3><p className="muted">{p.text}</p></Reveal>)}</div>
        </div>
      </section>
      <section className="section cta-band"><div className="container"><h2>Let&apos;s build your tomorrow.</h2><p className="lead">Discuss your space requirements with our experts.</p><div className="hero__actions"><Link className="btn" to="/contact">Enquire now</Link><Link className="btn btn--outline" to="/projects">Explore projects</Link></div></div></section>
    </>
  );
}
