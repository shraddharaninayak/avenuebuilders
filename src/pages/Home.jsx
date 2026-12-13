import { Link } from 'react-router-dom';
import usePage from '../hooks/usePage';
import Hero from '../components/Hero.jsx';
import Intro from '../components/Intro.jsx';
import FeaturedProjects from '../components/FeaturedProjects.jsx';
import FactsFigures from '../components/FactsFigures.jsx';
import AwardsSection from '../components/AwardsSection.jsx';
import ArticleList from '../components/ArticleList.jsx';
import EnquiryForm from '../components/EnquiryForm.jsx';
import Reveal from '../components/Reveal.jsx';
import { projects } from '../data/projects.js';
import { company } from '../data/company.js';

const showcase = projects.filter((p) => p.type !== 'Plotted Layout').slice(0, 8);

export default function Home() {
  usePage({ title: 'The Avenue Builders & Developers | Premium Real Estate in Nashik', description: 'Residential and commercial developments in Nashik by The Avenue Builders & Developers: MahaRERA registered projects, thoughtful architecture and lasting quality.' });
  return (
    <>
      <Intro />
      <Hero />

      <section className="section" aria-labelledby="intro-h">
        <div className="container split split--wide-media">
          <Reveal>
            <span className="eyebrow">Welcome</span>
            <h2 id="intro-h">Spaces people are proud to call theirs.</h2>
            <hr className="rule" />
            <p className="lead">We deliver beyond residential properties. We deliver to our customers the joy of living, the serenity of space, and the place to interact with family.</p>
            <p className="muted">The Avenue is a property development and construction company in North Maharashtra. Its portfolio spans residential, commercial, industrial and agriculture developments, delivered with an emphasis on quality, customer satisfaction and trust.</p>
            <Link className="link-arrow" to="/about">Our story</Link>
          </Reveal>
          <Reveal delay={0.1} className="split__media"><img src="/assets/about-hero-building.jpg" alt="An Avenue development in Nashik" loading="lazy" decoding="async" /></Reveal>
        </div>
      </section>

      <FeaturedProjects />

      <section className="section section--surface" aria-labelledby="about-h">
        <div className="container split">
          <Reveal className="split__media"><img src={company.directors[0].image} alt={company.directors[0].name} loading="lazy" decoding="async" style={{ objectPosition: 'top' }} /></Reveal>
          <Reveal delay={0.1}>
            <span className="eyebrow">About Avenue Builders</span>
            <h2 id="about-h">Led by people who build, and stand behind it.</h2>
            <hr className="rule" />
            <p className="lead">Established in {company.established}, with more than a decade&apos;s combined team experience, and more than 1.2 million sq. ft. delivered to date.</p>
            <p className="muted">Directors {company.directors[0].name} and {company.directors[1].name} bring 16+ and 23+ years of experience in real estate and finance respectively.</p>
            <Link className="link-arrow" to="/about">Meet the team</Link>
          </Reveal>
        </div>
      </section>

      <FactsFigures />
      <AwardsSection compact />

      <section className="section section--surface" aria-labelledby="show-h">
        <div className="container">
          <div className="section-head section-head--row">
            <div><span className="eyebrow">Project showcase</span><h2 id="show-h">Residences and workplaces, delivered and underway.</h2></div>
            <Link className="link-arrow" to="/projects">View all projects</Link>
          </div>
          <div className="pgrid">
            {showcase.map((p, i) => <Reveal key={p.slug} delay={(i % 3) * 0.08}><ProjectTile p={p} /></Reveal>)}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="art-h">
        <div className="container">
          <div className="section-head section-head--row">
            <div><span className="eyebrow">Articles &amp; PR</span><h2 id="art-h">In the news.</h2></div>
            <Link className="link-arrow" to="/articles">All articles</Link>
          </div>
          <ArticleList limit={3} />
        </div>
      </section>

      <section className="section on-dark" id="enquire" aria-labelledby="enq-h">
        <div className="container enquiry">
          <Reveal>
            <span className="eyebrow">Enquire</span>
            <h2 id="enq-h">Begin a conversation about your next address.</h2>
            <p className="lead" style={{ marginTop: '1.5rem' }}>Share your details and verify your mobile number. Our relationship managers will respond promptly.</p>
            <p className="muted" style={{ marginTop: '2rem' }}>Prefer to call? <a href={`tel:${company.phones[0].replace(/\s/g, '')}`}>{company.phones[0]}</a></p>
          </Reveal>
          <Reveal delay={0.1}><EnquiryForm /></Reveal>
        </div>
      </section>
    </>
  );
}

function ProjectTile({ p }) {
  return (
    <Link to={p.href} className="pcard" style={{ textDecoration: 'none' }}>
      <span className="pcard__media"><img src={p.image} alt="" loading="lazy" decoding="async" /><span className={`badge badge--${p.status} pcard__badge`}>{p.statusLabel}</span></span>
      <span className="pcard__body"><span className="pcard__type">{p.type}</span><h3 style={{ margin: '0.4rem 0 0.2rem' }}>{p.name}</h3><span className="pcard__loc">{p.location}</span></span>
    </Link>
  );
}
