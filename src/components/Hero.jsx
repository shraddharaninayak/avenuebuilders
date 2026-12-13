import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { company } from '../data/company.js';

const VIDEO = encodeURI('/assets/hero section change vedio.mp4'); // existing 29 MB hero video
const POSTER = '/assets/25-scaled.jpg';

export default function Hero() {
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  // The still image paints first (LCP). The large video is only attached once the page is idle, and not at all
  // when the visitor asked to save data or reduce motion.
  useEffect(() => {
    const video = videoRef.current;
    const saveData = navigator.connection?.saveData;
    if (!video || saveData || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const start = () => {
      video.src = VIDEO;
      video.muted = true;
      video.play().catch(() => {}); // autoplay can be refused; the still image simply stays
    };
    const h = 'requestIdleCallback' in window ? window.requestIdleCallback(start, { timeout: 3000 }) : setTimeout(start, 1500);
    return () => { ('cancelIdleCallback' in window ? window.cancelIdleCallback : clearTimeout)(h); video.removeAttribute('src'); video.load(); };
  }, []);

  return (
    <section className="hero on-dark" aria-labelledby="hero-h">
      <link rel="preload" as="image" href={POSTER} fetchPriority="high" />
      <div className="hero__media">
        <img src={POSTER} alt="The Avenue Urbania, Parijat Nagar, Nashik" width="1600" height="1750" fetchpriority="high" decoding="async" />
        <video ref={videoRef} className={playing ? 'is-playing' : ''} muted loop playsInline preload="none" poster={POSTER} aria-hidden="true" tabIndex={-1} onPlaying={() => setPlaying(true)} />
      </div>
      <div className="container hero__inner">
        <span className="eyebrow">{company.name}</span>
        <h1 id="hero-h">Distinctive developments. <em>Lasting impressions.</em></h1>
        <p className="hero__lead">Thoughtfully designed spaces that bring together architecture, location and a better way of living, across Nashik.</p>
        <div className="hero__actions">
          <Link to="/projects" className="btn">Explore projects</Link>
          <Link to="/contact" className="btn btn--outline">Schedule a site visit</Link>
        </div>
        <div className="hero__meta"><span>Est. {company.established}</span><span>Residential &amp; Commercial</span><span>MahaRERA registered projects</span></div>
      </div>
    </section>
  );
}
