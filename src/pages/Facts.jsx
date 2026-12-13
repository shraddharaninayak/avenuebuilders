import usePage from '../hooks/usePage';
import PageHero from '../components/PageHero.jsx';
import FactsFigures from '../components/FactsFigures.jsx';
import { facts, company } from '../data/company.js';
import { projects } from '../data/projects.js';

export default function Facts() {
  usePage({ title: 'Facts & Figures | The Avenue Builders & Developers', description: 'Key figures for The Avenue Builders & Developers: area delivered, landmark projects, happy families and years of experience.' });
  const ongoing = projects.filter((p) => p.status === 'ongoing').length;
  return (
    <>
      <PageHero eyebrow="Facts & figures" title="The Avenue in numbers." lead={`Established ${company.established}. Figures below are as published by the company.`} crumbs={[{ label: 'Facts & Figures' }]} />
      <FactsFigures showLink={false} />
      <section className="section">
        <div className="container">
          <h2 style={{ fontSize: 'var(--fs-h3)', marginBottom: '1.5rem' }}>Sources &amp; notes</h2>
          <dl className="dl">
            {facts.map((f) => <div key={f.key}><dt>{f.label}</dt><dd className="muted">{f.source}</dd></div>)}
            <div><dt>Current portfolio</dt><dd className="muted">{projects.length} projects listed on this site, of which {ongoing} ongoing.</dd></div>
          </dl>
          <p className="note">Additional figures such as customer satisfaction or total development area are not shown until the company supplies verified data.</p>
        </div>
      </section>
    </>
  );
}
