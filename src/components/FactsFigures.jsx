import { Link } from 'react-router-dom';
import CountUp from './CountUp.jsx';
import Reveal from './Reveal.jsx';
import { company, facts } from '../data/company.js';

export default function FactsFigures({ showLink = true }) {
  return (
    <section className="section on-dark" aria-labelledby="facts-h">
      <div className="container">
        <div className="section-head section-head--row">
          <div>
            <span className="eyebrow">Facts &amp; Figures</span>
            <h2 id="facts-h">A decade of building, in numbers.</h2>
          </div>
          {showLink && <Link className="link-arrow" to="/facts-figures">View all figures</Link>}
        </div>
        <dl className="facts">
          {facts.map((f, i) => (
            <Reveal key={f.key} delay={i * 0.08} className="fact">
              <dt className="fact__label">{f.label}</dt>
              <dd className="fact__num" style={{ margin: 0 }}><CountUp value={f.value} decimals={f.decimals} suffix={f.suffix} /></dd>
            </Reveal>
          ))}
        </dl>
        <p className="facts-note muted">Established {company.established}. Figures as published by The Avenue Builders &amp; Developers.</p>
      </div>
    </section>
  );
}
