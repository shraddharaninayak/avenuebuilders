import usePage from '../hooks/usePage';
import useBrochure from '../hooks/useBrochure';
import { Link } from 'react-router-dom';
import css from '../styles/brochure-aura.css?inline';

export default function Aura() {
  usePage({ title: "The Avenue Aura | Digital Brochure | The Avenue Builders & Developers Nashik", description: "Explore The Avenue Aura: Limited Edition 3 & 4 BHK Luxury Residences at Govind Nagar, Nashik. Interactive digital brochure featuring authentic floor plans, rooftop infinity pool, 45+ amenities, and specifications.", bodyClass: "aura-digital-brochure-page" });
  const b = useBrochure({"initialSection":"home","defaultTitle":"","message":"Your inquiry for The Avenue Aura has been received. Our sales team will contact you shortly.","p":"aura","sectionSelector":"#auraMain section","offset":200,"smoothNav":true,"lockBodyOnMenu":false,"spyOnMount":false,"planModal":false,"formKind":"B"});
  const { openModal, closeModal } = b;

  return (
    <>
      <style>{css}</style>
      <aside className={`aura-sidebar ${b.menuOpen ? 'open' : ''}`} id="auraSidebar">
        <div className="aura-sidebar-brand">
          <div className="aura-emblem-wrap" title="The Avenue Aura">
            <img src="/assets/logo-avenue-aura.png" alt="The Avenue Aura Logo" className="aura-emblem-img" />
          </div>
          <h2 className="aura-brand-title">
            The Avenue Aura
          </h2>
          <p className="aura-brand-sub">
            Govind Nagar, Nashik
          </p>
        </div>
        <ul className="aura-nav-list" id="auraNavList">
          <li className="aura-nav-item">
            <a href="#home" className={`aura-nav-link ${b.activeSection === "home" ? 'active' : ''}`} data-section="home" onClick={b.onNavClick}>
              Home
            </a>
          </li>
          <li className="aura-nav-item">
            <a href="#about" className={`aura-nav-link ${b.activeSection === "about" ? 'active' : ''}`} data-section="about" onClick={b.onNavClick}>
              About
            </a>
          </li>
          <li className="aura-nav-item">
            <a href="#ground-amenities" className={`aura-nav-link ${b.activeSection === "ground-amenities" ? 'active' : ''}`} data-section="ground-amenities" onClick={b.onNavClick}>
              Ground Amenities
            </a>
          </li>
          <li className="aura-nav-item">
            <a href="#rooftop-amenities" className={`aura-nav-link ${b.activeSection === "rooftop-amenities" ? 'active' : ''}`} data-section="rooftop-amenities" onClick={b.onNavClick}>
              Rooftop Living
            </a>
          </li>
          <li className="aura-nav-item">
            <a href="#floor-plans" className={`aura-nav-link ${b.activeSection === "floor-plans" ? 'active' : ''}`} data-section="floor-plans" onClick={b.onNavClick}>
              Floor Plans
            </a>
          </li>
          <li className="aura-nav-item">
            <a href="#contact" className={`aura-nav-link ${b.activeSection === "contact" ? 'active' : ''}`} data-section="contact" onClick={b.onNavClick}>
              {"Location & Contact"}
            </a>
          </li>
        </ul>
        <div className="aura-sidebar-footer">
          <Link to="/projects#aura" className="aura-return-btn">
            <span>
              ← Return to Website
            </span>
          </Link>
        </div>
      </aside>
      <header className="aura-mobile-bar" id="auraMobileBar">
        <a href="#home" className="aura-mobile-brand">
          <div className="aura-mobile-brand-emblem">
            <img src="/assets/logo-avenue-aura.png" alt="Aura Logo" />
          </div>
          <span className="aura-mobile-brand-text">
            The Avenue Aura
          </span>
        </a>
        {" "}
        <button type="button" className="aura-mobile-toggle" id="auraMobileToggle" aria-label="Toggle Navigation Menu" onClick={b.toggleMenu}>
          <span></span>
          {" "}
          <span></span>
          {" "}
          <span></span>
        </button>
      </header>
      <div className={`aura-sidebar-backdrop ${b.menuOpen ? 'active' : ''}`} id="auraBackdrop" onClick={b.closeMenu}></div>
      <div className="aura-main-wrapper" id="auraMain">
        <section className="aura-hero-section" id="home">
          <div className="aura-hero-overlay"></div>
          <div className="aura-hero-card">
            <p className="aura-hero-tagline">
              Elevate your life...
            </p>
            <h1 className="aura-hero-title">
              The Avenue Aura
            </h1>
            <p className="aura-hero-subtitle">
              {"Limited Edition 3 & 4 BHK Luxury Homes"}
            </p>
            <div className="aura-hero-meta-badges">
              <span className="aura-meta-badge highlight">
                ✓ Ready Possession
              </span>
              {" "}
              <span className="aura-meta-badge">
                Govind Nagar • Nashik
              </span>
              {" "}
              <span className="aura-meta-badge">
                45+ Curated Amenities
              </span>
              {" "}
              <span className="aura-meta-badge">
                MahaRERA: P51600031033
              </span>
            </div>
          </div>
        </section>
        <section className="aura-about-section" id="about">
          <div className="aura-about-grid">
            <div className="aura-about-media">
              <img src="/assets/aura-brochure/page_17.png" alt="The Avenue Aura Architectural Tower Elevation" />
            </div>
            <div className="aura-about-content">
              <span className="aura-section-eyebrow">
                Residential Distinction
              </span>
              <h2 className="aura-about-heading">
                Step into a World of Elegance
              </h2>
              <p className="aura-about-subheading">
                {"Limited Edition 3 & 4 BHK Luxury Residences"}
              </p>
              <p className="aura-lead-text">
                Elevate your lifestyle with{" "}
                <strong>
                  The Avenue Aura
                </strong>
                {" "}— an exclusive sanctuary designed for those who appreciate understated luxury, expansive living spaces, and world-class amenities in prime{" "}
                <strong>
                  Govind Nagar, Nashik
                </strong>
                .
              </p>
              <p className="aura-body-text">
                The outside ambience is as important as the one inside, so at The Aura the external amenities do reflect a well-planned layout and much more. Set amidst manicured landscaped promenades, each residence is crafted with uninhibited natural cross-ventilation, expansive balconies, private master suites, and seamless road connectivity.
              </p>
              <ul className="aura-feature-bullets">
                <li className="aura-bullet-item">
                  <span className="aura-bullet-icon">
                    ✓
                  </span>
                  {" "}
                  <span>
                    {"Ready Possession 3 & 4 BHK Homes"}
                  </span>
                </li>
                <li className="aura-bullet-item">
                  <span className="aura-bullet-icon">
                    ✓
                  </span>
                  {" "}
                  <span>
                    {"45+ Curated Ground & Rooftop Amenities"}
                  </span>
                </li>
                <li className="aura-bullet-item">
                  <span className="aura-bullet-icon">
                    ✓
                  </span>
                  {" "}
                  <span>
                    {"Rooftop Infinity Swimming Pool & Deck"}
                  </span>
                </li>
                <li className="aura-bullet-item">
                  <span className="aura-bullet-icon">
                    ✓
                  </span>
                  {" "}
                  <span>
                    {"Open-Air Sky Amphitheatre & Stargazing"}
                  </span>
                </li>
                <li className="aura-bullet-item">
                  <span className="aura-bullet-icon">
                    ✓
                  </span>
                  {" "}
                  <span>
                    {"Lord Ganesh Community Temple & Lawns"}
                  </span>
                </li>
                <li className="aura-bullet-item">
                  <span className="aura-bullet-icon">
                    ✓
                  </span>
                  {" "}
                  <span>
                    {"Dedicated Box Cricket Turf & Play Arena"}
                  </span>
                </li>
                <li className="aura-bullet-item">
                  <span className="aura-bullet-icon">
                    ✓
                  </span>
                  {" "}
                  <span>
                    {"Well-Equipped Gymnasium & Aerobics Desk"}
                  </span>
                </li>
                <li className="aura-bullet-item">
                  <span className="aura-bullet-icon">
                    ✓
                  </span>
                  {" "}
                  <span>
                    Behind Prakash Petrol Pump, Govind Nagar
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </section>
        <section className="aura-ground-section" id="ground-amenities">
          <div className="aura-amenities-container">
            <div className="aura-amenities-hero-text">
              <span className="aura-section-eyebrow">
                Ground Level Living
              </span>
              <h2 className="aura-amenities-quote">
                Step Into a World of Elegance
              </h2>
              <p className="aura-amenities-quote-sub">
                The outside ambience is as important as the one inside. The Aura's external amenities reflect a meticulously planned sanctuary for wellness, recreation, and spiritual peace.
              </p>
            </div>
            <div className="aura-amenity-master-showcase">
              <img src="/assets/aura-amenities/ground-play-area.jpg" alt="The Avenue Aura Ground Level Amenities Showcase" />
              <div className="aura-amenity-master-caption">
                <h4>
                  {"Ground Level Landscaped Promenade • Play & Sports Enclave"}
                </h4>
                <span style={{ fontSize: "0.85rem", color: "#888", fontWeight: "600" }}>
                  12 Ground Realm Amenities
                </span>
              </div>
            </div>
            <div className="aura-amenities-tiles-grid">
              <div className="aura-amenity-tile">
                <div className="aura-amenity-tile-media">
                  <img src="/assets/aura-amenities/ground-play-area.jpg" alt="Children's Play Area" />
                </div>
                <div className="aura-amenity-tile-body">
                  <h3 className="aura-amenity-name">
                    Children's Play Area
                  </h3>
                  <p className="aura-amenity-desc">
                    Custom designed rubberized safe play equipment, vibrant slides, and interactive swings for children.
                  </p>
                </div>
              </div>
              <div className="aura-amenity-tile">
                <div className="aura-amenity-tile-media">
                  <img src="/assets/aura-amenities/ganesh-temple.jpg" alt="Lord Ganesh Temple" />
                </div>
                <div className="aura-amenity-tile-body">
                  <h3 className="aura-amenity-name">
                    Lord Ganesh Temple
                  </h3>
                  <p className="aura-amenity-desc">
                    A sacred, serene community temple embedded within landscaped greens for daily peaceful contemplation.
                  </p>
                </div>
              </div>
              <div className="aura-amenity-tile">
                <div className="aura-amenity-tile-media">
                  <img src="/assets/aura-amenities/box-cricket.jpg" alt="Box Cricket Turf" />
                </div>
                <div className="aura-amenity-tile-body">
                  <h3 className="aura-amenity-name">
                    Box Cricket Turf
                  </h3>
                  <p className="aura-amenity-desc">
                    Dedicated floodlit box cricket arena with perimeter safety nets for weekend tournaments and sports enthusiasts.
                  </p>
                </div>
              </div>
              <div className="aura-amenity-tile">
                <div className="aura-amenity-tile-media">
                  <img src="/assets/aura-brochure/page_4.png" alt="Gymnasium & Health Club" />
                </div>
                <div className="aura-amenity-tile-body">
                  <h3 className="aura-amenity-name">
                    Well Equipped Gym
                  </h3>
                  <p className="aura-amenity-desc">
                    Air-conditioned modern fitness club outfitted with cardio machinery, free weights, and cross-training stations.
                  </p>
                </div>
              </div>
              <div className="aura-amenity-tile">
                <div className="aura-amenity-tile-media">
                  <img src="/assets/aura-amenities/rooftop-lawn.jpg" alt="Yoga & Aerobics Arena" />
                </div>
                <div className="aura-amenity-tile-body">
                  <h3 className="aura-amenity-name">
                    {"Yoga & Aerobics Desk"}
                  </h3>
                  <p className="aura-amenity-desc">
                    Spacious tranquil arena designed for morning yoga, meditation, pilates, and rhythmic aerobics sessions.
                  </p>
                </div>
              </div>
              <div className="aura-amenity-tile">
                <div className="aura-amenity-tile-media">
                  <img src="/assets/aura-amenities/rooftop-seating-alcove.jpg" alt="Indoor Games Hub" />
                </div>
                <div className="aura-amenity-tile-body">
                  <h3 className="aura-amenity-name">
                    Indoor Games Room
                  </h3>
                  <p className="aura-amenity-desc">
                    Dedicated recreational zone equipped with table tennis, carrom boards, chess tables, and social seating.
                  </p>
                </div>
              </div>
              <div className="aura-amenity-tile">
                <div className="aura-amenity-tile-media">
                  <img src="/assets/aura-amenities/rooftop-jogging-track.jpg" alt="Senior Citizens Seating" />
                </div>
                <div className="aura-amenity-tile-body">
                  <h3 className="aura-amenity-name">
                    Senior Citizens Seating
                  </h3>
                  <p className="aura-amenity-desc">
                    Shaded garden pavilions and ergonomic benches offering peaceful conversation corners away from vehicular movement.
                  </p>
                </div>
              </div>
              <div className="aura-amenity-tile">
                <div className="aura-amenity-tile-media">
                  <img src="/assets/aura-brochure/page_3.png" alt="Sand Pit & Community Amenities" />
                </div>
                <div className="aura-amenity-tile-body">
                  <h3 className="aura-amenity-name">
                    {"Sand Pit & Hall"}
                  </h3>
                  <p className="aura-amenity-desc">
                    Dedicated hygienic sand pit for toddlers, multipurpose community hall, EV charging station, and reticulated gas pipeline.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="aura-rooftop-section" id="rooftop-amenities">
          <div className="aura-rooftop-container">
            <div className="aura-rooftop-hero-text">
              <span className="aura-section-eyebrow">
                Sky Sanctuary
              </span>
              <h2 className="aura-rooftop-quote">
                Terrace Level Premium Amenities
              </h2>
              <p className="aura-rooftop-quote-sub">
                A private resort atop the city lights. Curated exclusively for rejuvenation, fitness, and memorable evenings with family and friends.
              </p>
            </div>
            <div className="aura-amenity-master-showcase" style={{ borderColor: "rgba(255,255,255,0.15)" }}>
              <img src="/assets/aura-amenities/rooftop-amphitheatre.jpg" alt="The Avenue Aura Rooftop Amphitheatre" />
              <div className="aura-amenity-master-caption" style={{ background: "rgba(30, 20, 14, 0.95)", borderColor: "rgba(255,255,255,0.1)" }}>
                <h4 style={{ color: "var(--aura-gold)" }}>
                  Open-Air Rooftop Amphitheatre • Terrace Recreation Realm
                </h4>
                <span style={{ fontSize: "0.85rem", color: "rgba(255,255,255,0.7)", fontWeight: "600" }}>
                  Panoramic City Views
                </span>
              </div>
            </div>
            <div className="aura-rooftop-tiles-grid">
              <div className="aura-rooftop-tile" onClick={(event) => { openModal('/assets/aura-amenities/rooftop-infinity-pool.jpg', 'Rooftop Infinity Swimming Pool') }}>
                <img src="/assets/aura-amenities/rooftop-infinity-pool.jpg" alt="Rooftop Infinity Pool" />
                <div className="aura-rooftop-overlay">
                  <h3 className="aura-rooftop-name">
                    Rooftop Infinity Pool
                  </h3>
                  <p className="aura-rooftop-desc">
                    Crystal clear waters blending seamlessly into the horizon with adjacent kids' splash pool and sun loungers.
                  </p>
                </div>
              </div>
              <div className="aura-rooftop-tile" onClick={(event) => { openModal('/assets/aura-amenities/rooftop-amphitheatre.jpg', 'Open-Air Rooftop Amphitheatre') }}>
                <img src="/assets/aura-amenities/rooftop-amphitheatre.jpg" alt="Rooftop Amphitheatre" />
                <div className="aura-rooftop-overlay">
                  <h3 className="aura-rooftop-name">
                    Sky Amphitheatre
                  </h3>
                  <p className="aura-rooftop-desc">
                    Stepped illuminated grass amphitheatre for acoustic musical evenings, movie screenings, and society gatherings.
                  </p>
                </div>
              </div>
              <div className="aura-rooftop-tile" onClick={(event) => { openModal('/assets/aura-amenities/rooftop-jogging-track.jpg', 'Rooftop Jogging / Walking Track') }}>
                <img src="/assets/aura-amenities/rooftop-jogging-track.jpg" alt="Rooftop Jogging Track" />
                <div className="aura-rooftop-overlay">
                  <h3 className="aura-rooftop-name">
                    {"Jogging & Walking Track"}
                  </h3>
                  <p className="aura-rooftop-desc">
                    Elevated perimeter jogging promenade offering fresh morning breezes and unobstructed mountain vistas.
                  </p>
                </div>
              </div>
              <div className="aura-rooftop-tile" onClick={(event) => { openModal('/assets/aura-amenities/rooftop-green-gym.jpg', 'Rooftop Outdoor Green Gym') }}>
                <img src="/assets/aura-amenities/rooftop-green-gym.jpg" alt="Rooftop Green Gym" />
                <div className="aura-rooftop-overlay">
                  <h3 className="aura-rooftop-name">
                    Outdoor Green Gym
                  </h3>
                  <p className="aura-rooftop-desc">
                    Open-air calisthenics stations and bodyweight workout equipment overlooking the Nashik city skyline.
                  </p>
                </div>
              </div>
              <div className="aura-rooftop-tile" onClick={(event) => { openModal('/assets/aura-amenities/rooftop-seating-alcove.jpg', 'Rooftop Seating Alcove & Deck') }}>
                <img src="/assets/aura-amenities/rooftop-seating-alcove.jpg" alt="Rooftop Seating Alcove" />
                <div className="aura-rooftop-overlay">
                  <h3 className="aura-rooftop-name">
                    Seating Alcove
                  </h3>
                  <p className="aura-rooftop-desc">
                    Private plush outdoor lounge suites tucked under pergolas for intimate conversations and reading.
                  </p>
                </div>
              </div>
              <div className="aura-rooftop-tile" onClick={(event) => { openModal('/assets/aura-amenities/rooftop-reflexology-path.jpg', 'Rooftop Reflexology Stone Path') }}>
                <img src="/assets/aura-amenities/rooftop-reflexology-path.jpg" alt="Rooftop Reflexology Path" />
                <div className="aura-rooftop-overlay">
                  <h3 className="aura-rooftop-name">
                    Reflexology Path
                  </h3>
                  <p className="aura-rooftop-desc">
                    Curated river pebble acupressure path designed to stimulate energy points and boost holistic wellness.
                  </p>
                </div>
              </div>
              <div className="aura-rooftop-tile" onClick={(event) => { openModal('/assets/aura-amenities/rooftop-lawn.jpg', 'Rooftop Artificial Turf Lawn') }}>
                <img src="/assets/aura-amenities/rooftop-lawn.jpg" alt="Rooftop Artificial Lawn" />
                <div className="aura-rooftop-overlay">
                  <h3 className="aura-rooftop-name">
                    Terrace Turf Lawn
                  </h3>
                  <p className="aura-rooftop-desc">
                    Lush, manicured all-weather artificial turf perfect for barefoot morning meditation and yoga.
                  </p>
                </div>
              </div>
              <div className="aura-rooftop-tile" onClick={(event) => { openModal('/assets/aura-amenities/rooftop-bbq.jpg', 'Rooftop Pantry & Barbeque Deck') }}>
                <img src="/assets/aura-amenities/rooftop-bbq.jpg" alt="Rooftop Pantry & BBQ" />
                <div className="aura-rooftop-overlay">
                  <h3 className="aura-rooftop-name">
                    Pantry / Barbeque
                  </h3>
                  <p className="aura-rooftop-desc">
                    Fully equipped open-air grill counter and preparation station for weekend cookouts and private parties.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="aura-plans-section" id="floor-plans">
          <div className="aura-plans-container">
            <div className="aura-plans-header">
              <span className="aura-section-eyebrow">
                Architectural Excellence
              </span>
              <h2 className="aura-plans-title">
                {"Master Layouts & Floor Plans"}
              </h2>
              <p className="aura-plans-subtitle">
                Inspect the official authentic floor plans from The Avenue Aura brochure. Click any plan to open full-resolution inspection mode.
              </p>
            </div>
            <div className="aura-plans-three-cards">
              <div className="aura-plan-glass-card" onClick={(event) => { openModal('/assets/aura-brochure/page_3.png', 'Ground Floor Plan • Entrance & 12 Amenities') }}>
                <div className="aura-plan-img-holder">
                  <img src="/assets/aura-brochure/page_3.png" alt="The Avenue Aura Ground Floor Plan" />
                </div>
                <h3 className="aura-plan-card-title">
                  Ground Floor Plan
                </h3>
                <p className="aura-plan-card-specs">
                  9.00 M Road Frontage • In/Out Ramps • 12 Ground Realm Amenities • EV Point
                </p>
                <span className="aura-plan-zoom-indicator">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="11" cy="11" r="8"></circle>
                    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                    <line x1="11" y1="8" x2="11" y2="14"></line>
                    <line x1="8" y1="11" x2="14" y2="11"></line>
                  </svg>
                  {" "}
                  <span>
                    Inspect Full Plan
                  </span>
                </span>
              </div>
              <div className="aura-plan-glass-card" onClick={(event) => { openModal('/assets/aura-brochure/page_5.png', 'Typical First to Sixth Floor Plan • 3 & 4 BHK Homes') }}>
                <div className="aura-plan-img-holder">
                  <img src="/assets/aura-brochure/page_5.png" alt="The Avenue Aura Typical Floor Plan" />
                </div>
                <h3 className="aura-plan-card-title">
                  Typical Floor Plan (1st-6th)
                </h3>
                <p className="aura-plan-card-specs">
                  {"Limited Edition 3 & 4 BHK Homes • Wing A & Wing B • Dual Elevators • Balconies"}
                </p>
                <span className="aura-plan-zoom-indicator">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="11" cy="11" r="8"></circle>
                    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                    <line x1="11" y1="8" x2="11" y2="14"></line>
                    <line x1="8" y1="11" x2="14" y2="11"></line>
                  </svg>
                  {" "}
                  <span>
                    Inspect Full Plan
                  </span>
                </span>
              </div>
              <div className="aura-plan-glass-card" onClick={(event) => { openModal('/assets/aura-brochure/page_15.png', 'Terrace Amenities Layout • Infinity Pool & Amphitheatre') }}>
                <div className="aura-plan-img-holder">
                  <img src="/assets/aura-brochure/page_15.png" alt="The Avenue Aura Terrace Layout Plan" />
                </div>
                <h3 className="aura-plan-card-title">
                  Terrace Amenities Layout
                </h3>
                <p className="aura-plan-card-specs">
                  Rooftop Pool • Sky Amphitheatre • Jogging Promenade • Reflexology • BBQ
                </p>
                <span className="aura-plan-zoom-indicator">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="11" cy="11" r="8"></circle>
                    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                    <line x1="11" y1="8" x2="11" y2="14"></line>
                    <line x1="8" y1="11" x2="14" y2="11"></line>
                  </svg>
                  {" "}
                  <span>
                    Inspect Full Plan
                  </span>
                </span>
              </div>
            </div>
            <div className="aura-unit-showcase-grid">
              <div className="aura-unit-card" onClick={(event) => { openModal('/assets/aura-brochure/page_10.png', '3 BHK Residence • 3D Isometric Cut-Section & Layout Plan') }}>
                <div className="aura-unit-media">
                  <img src="/assets/aura-brochure/page_10.png" alt="3 BHK Residence 3D Isometric View" />
                </div>
                <h3 className="aura-unit-card-title">
                  3 BHK Luxury Residence
                </h3>
                <p className="aura-unit-card-sub">
                  Flat 102 - 702 (B Wing) • Living 17'9" x 16'3" • Master Bedroom with Balcony
                </p>
                <span className="aura-plan-zoom-indicator">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="11" cy="11" r="8"></circle>
                    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                    <line x1="11" y1="8" x2="11" y2="14"></line>
                    <line x1="8" y1="11" x2="14" y2="11"></line>
                  </svg>
                  {" "}
                  <span>
                    Inspect 3D Isometric Plan
                  </span>
                </span>
              </div>
              <div className="aura-unit-card" onClick={(event) => { openModal('/assets/aura-brochure/page_11.png', '4 BHK Luxury Residence • 3D Isometric Cut-Section & Layout Plan') }}>
                <div className="aura-unit-media">
                  <img src="/assets/aura-brochure/page_11.png" alt="4 BHK Residence 3D Isometric View" />
                </div>
                <h3 className="aura-unit-card-title">
                  4 BHK Master Residence
                </h3>
                <p className="aura-unit-card-sub">
                  {"Flat 103 - 603 (B Wing) • Living 12' x 20'2\" • Dining & Mandir • Walk-in Dresser"}
                </p>
                <span className="aura-plan-zoom-indicator">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="11" cy="11" r="8"></circle>
                    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                    <line x1="11" y1="8" x2="11" y2="14"></line>
                    <line x1="8" y1="11" x2="14" y2="11"></line>
                  </svg>
                  {" "}
                  <span>
                    Inspect 3D Isometric Plan
                  </span>
                </span>
              </div>
            </div>
            <div className="aura-download-row">
              <a href="/assets/avenue-aura-brochure.pdf" download="The-Avenue-Aura-Brochure.pdf" className="aura-download-btn" id="auraDownloadBtn" title="Download Official Aura Brochure PDF">
                <svg viewBox="0 0 24 24">
                  <path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96zM17 13l-5 5-5-5h3V9h4v4h3z"></path>
                </svg>
                {" "}
                <span>
                  Download Brochure
                </span>
              </a>
            </div>
          </div>
        </section>
        <section className="aura-contact-section" id="contact">
          <div className="aura-contact-container">
            <div className="aura-contact-grid">
              <div className="aura-contact-info-col">
                <h3>
                  Address
                </h3>
                <div className="aura-contact-block">
                  <p>
                    <strong>
                      Site Address:
                    </strong>
                  </p>
                  <p>
                    S. No. 803, Plot No. 25/26, Chowk No. 1, Behind Prakash Petrol Pump, Govind Nagar, Nashik - 422009.
                  </p>
                  <p style={{ marginTop: "14px" }}>
                    <strong>
                      Registered Office:
                    </strong>
                  </p>
                  <p>
                    Shop No 1, The Avenue, Chowk No 1, Behind Prakash Petrol Pump, Govind Nagar, Nashik.
                  </p>
                </div>
                <h3>
                  Contact
                </h3>
                <div className="aura-contact-block">
                  <p>
                    <a href="tel:9373632323" className="aura-contact-link">
                      <span>
                        📞 +91 93736 32323
                      </span>
                    </a>
                  </p>
                  <p>
                    <a href="tel:7277995566" className="aura-contact-link">
                      <span>
                        📞 +91 72 77 99 55 66
                      </span>
                    </a>
                  </p>
                  <p>
                    <a href="mailto:theavenuensk@gmail.com" className="aura-contact-link">
                      <span>
                        ✉️ theavenuensk@gmail.com
                      </span>
                    </a>
                  </p>
                </div>
                <div className="aura-rera-badge">
                  MahaRERA Reg. No: P51600031033
                </div>
              </div>
              <div className="aura-map-col">
                <div className="aura-map-col-header">
                  <span>
                    Site Location • Govind Nagar
                  </span>
                </div>
                <div className="aura-map-thumb-wrap" onClick={(event) => { openModal('/assets/aura-brochure/page_19.png', 'The Avenue Aura • Location Landmark Map & Aerial View') }} title="Click to view full Route Map">
                  <img src="/assets/aura-amenities/aura-route-map.jpg" alt="The Avenue Aura Location Map" />
                  {" "}
                  <span className="aura-map-thumb-badge">
                    Click to Enlarge Map
                  </span>
                </div>
                <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3749.620251785549!2d73.76632487595772!3d19.982998623249058!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bddeb1e13e0c0a7%3A0x67396a603ad6929f!2sGovind%20Nagar%2C%20Nashik%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="The Avenue Aura Site Location Map"></iframe>
              </div>
              <div className="aura-form-col">
                <h3>
                  Schedule Site Visit
                </h3>
                <form id="auraInquiryForm" onSubmit={b.onSubmit}>
                  <input type="text" id="auraName" className="aura-form-input" placeholder="Your Name" required />
                  {" "}
                  <input type="email" id="auraEmail" className="aura-form-input" placeholder="Your Email" required />
                  {" "}
                  <input type="tel" id="auraPhone" className="aura-form-input" placeholder="Contact Number" required />
                  <textarea id="auraMessage" className="aura-form-textarea" placeholder="Configuration Preference (3 BHK / 4 BHK) or Questions" rows="4"></textarea>
                  <button type="submit" className="aura-form-submit-btn">
                    Send Inquiry
                  </button>
                  <div id="auraFormFeedback" className={`aura-form-feedback ${b.feedback.text ? 'success' : ''}`}>{b.feedback.text}</div>
                </form>
              </div>
            </div>
          </div>
        </section>
      </div>
      <a href="#home" className={`aura-back-to-top ${b.backVisible ? 'visible' : ''}`} id="auraBackTop" aria-label="Back to Top">
        <svg viewBox="0 0 24 24">
          <path d="M7.41 15.41L12 10.83l4.59 4.58L18 14l-6-6-6 6z"></path>
        </svg>
      </a>
      <div className={`aura-modal ${b.modal.open ? 'open' : ''}`} id="auraModal" onClick={b.onModalBackdropClick}>
        <div className="aura-modal-content">
          <button type="button" className="aura-modal-close" onClick={(event) => { closeModal() }}>
            ×
          </button>
          {" "}
          <img id="auraModalImg" alt="Full-Screen Floor Plan" className="aura-modal-img" src={b.modal.src || undefined} />
          <h3 id="auraModalTitle" className="aura-modal-title">{b.modal.title}</h3>
          <div style={{ marginTop: "14px" }}>
            <a id="auraModalDownload" download="" className="aura-download-btn" style={{ padding: "10px 22px", fontSize: "0.8rem" }} href={b.modal.src || undefined}>
              Download This Plan
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
