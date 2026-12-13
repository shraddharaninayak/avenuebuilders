import { Link } from 'react-router-dom';
import usePage from '../hooks/usePage';
import PageHero from '../components/PageHero.jsx';
import Reveal from '../components/Reveal.jsx';

// Covers and PDFs exist in public/assets (taken from the original Portfolio page).
const BROCHURES = [
  { name: 'The Avenue Classico', tag: 'Residential', cover: '/assets/avenue-classico-cover.png', pdf: '/assets/Avenue Classico Brochure L.pdf' },
  { name: 'A Classico', tag: 'Residential', cover: '/assets/a-classico-cover.png', pdf: '/assets/AClassico.pdf' },
  { name: 'Milestone', tag: 'Landmark project', cover: '/assets/milestone-cover.png', pdf: '/assets/Milestone E-Brochure New.pdf' },
  { name: 'The Avenue Commercial', tag: 'Commercial & retail', cover: '/assets/avenue-commercial-cover.png', pdf: '/assets/The Avenue Commercial.pdf' },
  { name: 'Viraj Avenue', tag: 'Signature residences', cover: '/assets/viraj-avenue-cover.png', pdf: '/assets/Viraj Avenue Brochure.pdf' },
  { name: 'The Avenue Aaryana', tag: 'Luxury urban homes', cover: '/assets/avenue-aaryana-cover.png', pdf: '/assets/The Avenue - Aaryana Brochure.pdf' },
];

export default function Portfolio() {
  usePage({ title: 'Project Brochures | The Avenue Builders & Developers', description: 'View and download the official PDF brochures of The Avenue projects in Nashik.' });
  return (
    <>
      <PageHero eyebrow="Official architectural compendium" title="Project brochures." lead="View or download the original brochures for our residential and commercial developments." crumbs={[{ label: 'Projects', to: '/projects' }, { label: 'Brochures' }]} />
      <section className="section"><div className="container brochures">
        {BROCHURES.map((b, i) => (
          <Reveal key={b.name} delay={(i % 3) * 0.08} className="brochure">
            <img src={b.cover} alt={`${b.name} brochure cover`} loading="lazy" decoding="async" />
            <span className="pcard__type">{b.tag}</span><h3 style={{ margin: '0.4rem 0 1rem' }}>{b.name}</h3>
            <div className="brochure__links"><a className="link-arrow" href={b.pdf} target="_blank" rel="noopener noreferrer">View</a><a className="link-arrow" href={b.pdf} download>Download</a></div>
          </Reveal>
        ))}
      </div>
      <div className="container" style={{ marginTop: '4rem' }}><Link className="btn" to="/contact">Book a site visit</Link></div></section>
    </>
  );
}
