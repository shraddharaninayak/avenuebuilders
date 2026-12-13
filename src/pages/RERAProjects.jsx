import { Link } from 'react-router-dom';
import usePage from '../hooks/usePage';
import PageHero from '../components/PageHero.jsx';
import ReraProjects from '../components/ReraProjects.jsx';

export default function RERAProjects() {
  usePage({ title: 'RERA Registered Projects | The Avenue Builders & Developers', description: 'MahaRERA registration numbers for The Avenue projects in Nashik, with status and project details.' });
  return (
    <>
      <PageHero eyebrow="Transparency" title="RERA registered projects." lead="Registration numbers are shown only where printed in the project's official brochure." crumbs={[{ label: 'Projects', to: '/projects' }, { label: 'RERA' }]} />
      <section className="section"><div className="container">
        <ReraProjects />
        <p className="note">Always verify a registration on the official <a href="https://maharera.maharashtra.gov.in" target="_blank" rel="noopener noreferrer">MahaRERA portal</a>. Missing numbers will be added once supplied. Enquiries: <Link to="/contact">Contact us</Link>.</p>
      </div></section>
    </>
  );
}
