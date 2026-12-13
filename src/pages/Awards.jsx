import usePage from '../hooks/usePage';
import PageHero from '../components/PageHero.jsx';
import AwardsSection from '../components/AwardsSection.jsx';

export default function Awards() {
  usePage({ title: 'Awards & Certifications | The Avenue Builders & Developers', description: 'Awards, certifications and MahaRERA registrations of The Avenue Builders & Developers.' });
  return (<><PageHero eyebrow="Recognition" title="Awards & certifications." crumbs={[{ label: 'Awards' }]} /><AwardsSection /></>);
}
