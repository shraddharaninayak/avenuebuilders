import usePage from '../hooks/usePage';
import useBrochure from '../hooks/useBrochure';
import { Link } from 'react-router-dom';
import css from '../styles/brochure-viraj.css?inline';

export default function Viraj() {
  usePage({ title: "Viraj Avenue | Digital Brochure | The Avenue Builders & Developers Nashik", description: "Explore Viraj Avenue: Premier Commercial Landmark featuring Modern Office Spaces, Showrooms, Shops, Banquet Hall, and Hospital opposite Bali Mandir, Panchavati Annex, Nashik. Interactive digital brochure with authentic floor plans and specifications.", bodyClass: "viraj-digital-brochure-page" });
  const b = useBrochure({"initialSection":"home","defaultTitle":"Viraj Avenue Architectural Blueprint","message":"","p":"viraj","sectionSelector":"section[id]","offset":220,"smoothNav":true,"lockBodyOnMenu":true,"spyOnMount":false,"planModal":false,"formKind":null});
  const { openModal, closeModal } = b;

  return (
    <>
      <style>{css}</style>
      <aside className={`viraj-sidebar ${b.menuOpen ? 'open' : ''}`} id="virajSidebar">
        <div className="viraj-sidebar-brand">
          <div className="viraj-emblem-wrap">
            <img src="/assets/logo-viraj-avenue.png" alt="Viraj Avenue" className="viraj-emblem-img" />
          </div>
          <span className="viraj-brand-title">
            Viraj Avenue
          </span>
          {" "}
          <span className="viraj-brand-sub">
            Commercial Hub
          </span>
        </div>
        <ul className="viraj-nav-list" id="virajNavList">
          <li className="viraj-nav-item">
            <a href="#home" className={`viraj-nav-link ${b.activeSection === "home" ? 'active' : ''}`} onClick={b.onNavClick}>
              Home
            </a>
          </li>
          <li className="viraj-nav-item">
            <a href="#about" className={`viraj-nav-link ${b.activeSection === "about" ? 'active' : ''}`} onClick={b.onNavClick}>
              About Project
            </a>
          </li>
          <li className="viraj-nav-item">
            <a href="#amenities" className={`viraj-nav-link ${b.activeSection === "amenities" ? 'active' : ''}`} onClick={b.onNavClick}>
              Amenities
            </a>
          </li>
          <li className="viraj-nav-item">
            <a href="#floor-plans" className={`viraj-nav-link ${b.activeSection === "floor-plans" ? 'active' : ''}`} onClick={b.onNavClick}>
              Floor Plans
            </a>
          </li>
          <li className="viraj-nav-item">
            <a href="#location" className={`viraj-nav-link ${b.activeSection === "location" ? 'active' : ''}`} onClick={b.onNavClick}>
              {"Location & Map"}
            </a>
          </li>
          <li className="viraj-nav-item">
            <a href="#contact" className={`viraj-nav-link ${b.activeSection === "contact" ? 'active' : ''}`} onClick={b.onNavClick}>
              {"Download & Contact"}
            </a>
          </li>
        </ul>
        <div className="viraj-sidebar-footer">
          <Link to="/projects#viraj" className="viraj-return-btn" title="Back to All Projects">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M19 12H5M12 19l-7-7 7-7"></path>
            </svg>
            {" "}
            <span>
              Back to Projects
            </span>
          </Link>
        </div>
      </aside>
      <div className="viraj-mobile-bar" id="virajMobileBar">
        <a href="#home" className="viraj-mobile-logo">
          <img src="/assets/logo-viraj-avenue.png" alt="Viraj Avenue" />
          {" "}
          <span className="viraj-mobile-logo-text">
            Viraj Avenue
          </span>
        </a>
        {" "}
        <button className={`viraj-menu-toggle ${b.menuOpen ? 'open' : ''}`} id="virajMenuToggle" aria-label="Toggle Navigation Menu" onClick={b.toggleMenu}>
          <span></span>
          {" "}
          <span></span>
          {" "}
          <span></span>
        </button>
      </div>
      <div className={`viraj-overlay ${b.menuOpen ? 'open' : ''}`} id="virajOverlay" onClick={b.closeMenu}></div>
      <main className="viraj-content-wrapper" id="pageContent">
        <section className="viraj-hero-section" id="home">
          <div className="viraj-hero-bg"></div>
          <div className="viraj-hero-overlay"></div>
          <div className="viraj-hero-content">
            <div className="viraj-badge-top">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                <circle cx="12" cy="12" r="10"></circle>
              </svg>
              {" "}
              <span>
                {"Prime Commercial & Healthcare Landmark"}
              </span>
            </div>
            <h1 className="viraj-hero-title">
              Viraj Avenue{" "}
              <span>
                Discover a World of Opportunities
              </span>
            </h1>
            <p className="viraj-hero-lead">
              An upcoming landmark in Nashik offering a premier blend of Modern Office Spaces, Showrooms, Shops, Banquet Hall, and Advanced Hospital Facilities. Strategically located opposite Bali Mandir, Panchavati Annex.
            </p>
            <div className="viraj-categories-bar">
              <span className="viraj-cat-pill">
                Office Spaces
              </span>
              {" "}
              <span className="viraj-cat-pill">
                Showrooms
              </span>
              {" "}
              <span className="viraj-cat-pill">
                Shops
              </span>
              {" "}
              <span className="viraj-cat-pill">
                Banquette Hall
              </span>
              {" "}
              <span className="viraj-cat-pill">
                Hospital
              </span>
            </div>
            <div className="viraj-hero-actions">
              <a href="#floor-plans" className="viraj-cta-btn viraj-cta-primary">
                <span>
                  Explore Floor Plans
                </span>
                {" "}
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14M12 5l7 7-7 7"></path>
                </svg>
              </a>
              {" "}
              <a href="/assets/Viraj Avenue Brochure.pdf" download="Viraj Avenue Brochure.pdf" className="viraj-cta-btn viraj-cta-outline">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"></path>
                </svg>
                {" "}
                <span>
                  Download Brochure
                </span>
              </a>
            </div>
            <div className="viraj-hero-stats">
              <div className="viraj-stat-card">
                <span className="viraj-stat-val">
                  60.00 M
                </span>
                {" "}
                <span className="viraj-stat-label">
                  Wide D.P. Road Frontage
                </span>
              </div>
              <div className="viraj-stat-card">
                <span className="viraj-stat-val">
                  3 Wings
                </span>
                {" "}
                <span className="viraj-stat-label">
                  {"Integrated Wing A, B & C"}
                </span>
              </div>
              <div className="viraj-stat-card">
                <span className="viraj-stat-val">
                  Double Stack
                </span>
                {" "}
                <span className="viraj-stat-label">
                  {"Rear Parking & Front Bays"}
                </span>
              </div>
              <div className="viraj-stat-card">
                <span className="viraj-stat-val">
                  342.56 Sq.M
                </span>
                {" "}
                <span className="viraj-stat-label">
                  {"Open Space & Club House"}
                </span>
              </div>
            </div>
          </div>
        </section>
        <section className="viraj-section" id="about">
          <div className="viraj-section-header">
            <span className="viraj-eyebrow">
              Visionary Commercial Architecture
            </span>
            <h2 className="viraj-title">
              Welcome to Viraj Avenue
            </h2>
            <div className="viraj-divider"></div>
          </div>
          <div className="viraj-about-grid">
            <div className="viraj-about-text">
              <p>
                <strong>
                  Viraj Avenue
                </strong>
                {" "}is an upcoming commercial landmark in Nashik, thoughtfully engineered to offer an exceptional blend of Modern Office Spaces, Showrooms, Shops, a Banquet Hall, and a Hospital.
              </p>
              <p>
                Strategically located opposite Bali Mandir, Panchavati Annex, this multi-tier development caters to a complete spectrum of business, corporate, and healthcare needs with state-of-the-art infrastructure and elevated facilities.
              </p>
              <div className="viraj-about-highlight-box">
                <p>
                  Fronting a massive{" "}
                  <strong>
                    60.00 Meter Wide D.P. Road
                  </strong>
                  {" "}with seamless access to Mumbai-Agra Highway, Viraj Avenue commands supreme visibility and effortless customer ingress.
                </p>
              </div>
              <p>
                Featuring dedicated passenger lifts for each wing, double-height shop mezzanines, a grand 342.56 Sq.M landscaped open court, and a clubhouse, Viraj Avenue sets a new benchmark in commercial excellence.
              </p>
            </div>
            <div className="viraj-elevation-card" onClick={(event) => { openModal('/assets/viraj-brochure/page_2.png', 'Viraj Avenue Architectural Perspective View'); }}>
              <img src="/assets/viraj-brochure/viraj-elevation.jpg" alt="Viraj Avenue Architectural Elevation" />
              <div className="viraj-elevation-badge">
                Click to Inspect Perspective
              </div>
            </div>
          </div>
          <div className="viraj-commercial-types">
            <div className="viraj-type-card">
              <div className="viraj-type-icon">
                🏢
              </div>
              <h3 className="viraj-type-title">
                Modern Office Spaces
              </h3>
              <p className="viraj-type-desc">
                Flexible corporate office suites on upper levels featuring wide 2.45M central corridors, private attached restrooms, high natural illumination, and high-speed elevator connectivity.
              </p>
            </div>
            <div className="viraj-type-card">
              <div className="viraj-type-icon">
                🛍️
              </div>
              <h3 className="viraj-type-title">
                Spacious Showrooms
              </h3>
              <p className="viraj-type-desc">
                Expansive ground-level retail showpieces fronting the 60.00M D.P. road with panoramic floor-to-ceiling glass facades engineered for flagship corporate and luxury brands.
              </p>
            </div>
            <div className="viraj-type-card">
              <div className="viraj-type-icon">
                🏪
              </div>
              <h3 className="viraj-type-title">
                Versatile Shops
              </h3>
              <p className="viraj-type-desc">
                Ground-floor and mezzanine shops with internal private staircases, individual restrooms, and ample parking bays designed for high daily commercial footfall.
              </p>
            </div>
            <div className="viraj-type-card">
              <div className="viraj-type-icon">
                🎉
              </div>
              <h3 className="viraj-type-title">
                Elegant Banquet Hall
              </h3>
              <p className="viraj-type-desc">
                A dedicated banquet venue tailored for corporate conferences, exhibitions, seminars, banqueting celebrations, and community gatherings.
              </p>
            </div>
            <div className="viraj-type-card">
              <div className="viraj-type-icon">
                🏥
              </div>
              <h3 className="viraj-type-title">
                Advanced Hospital Facilities
              </h3>
              <p className="viraj-type-desc">
                Purpose-built healthcare infrastructure accommodating multi-specialty medical wings, diagnostic centres, pathology clinics, and consulting rooms.
              </p>
            </div>
            <div className="viraj-type-card">
              <div className="viraj-type-icon">
                🌳
              </div>
              <h3 className="viraj-type-title">
                {"Clubhouse & Open Space"}
              </h3>
              <p className="viraj-type-desc">
                342.56 Sq.M dedicated rear recreation court with an 18'10" x 17'7" clubhouse offering a serene environment for business networking and relaxation.
              </p>
            </div>
          </div>
        </section>
        <section className="viraj-amenities-section" id="amenities">
          <div className="viraj-section-header">
            <span className="viraj-eyebrow">
              Enterprise Infrastructure
            </span>
            <h2 className="viraj-title">
              {"Commercial Amenities & Facilities"}
            </h2>
            <div className="viraj-divider"></div>
          </div>
          <div className="viraj-amenities-spread-wrapper">
            <img src="/assets/viraj-brochure/page_6.png" alt="Viraj Avenue Corporate Amenities" />
          </div>
          <div className="viraj-amenities-grid">
            <div className="viraj-amenity-card">
              <span className="viraj-amenity-num">
                01
              </span>
              <h3 className="viraj-amenity-title">
                Modern Office Spaces
              </h3>
              <p className="viraj-amenity-desc">
                State-of-the-art office layouts designed for productivity with optimal natural ventilation and dedicated high-speed utility shafts.
              </p>
            </div>
            <div className="viraj-amenity-card">
              <span className="viraj-amenity-num">
                02
              </span>
              <h3 className="viraj-amenity-title">
                Spacious Showrooms
              </h3>
              <p className="viraj-amenity-desc">
                Prime roadside retail spaces with wide frontage on 60M D.P. Road for maximum brand visibility and exposure.
              </p>
            </div>
            <div className="viraj-amenity-card">
              <span className="viraj-amenity-num">
                03
              </span>
              <h3 className="viraj-amenity-title">
                Versatile Shops
              </h3>
              <p className="viraj-amenity-desc">
                Customizable retail configurations with mezzanine floors, dedicated customer entrances, and separate staff facilities.
              </p>
            </div>
            <div className="viraj-amenity-card">
              <span className="viraj-amenity-num">
                04
              </span>
              <h3 className="viraj-amenity-title">
                Elegant Banquet Hall
              </h3>
              <p className="viraj-amenity-desc">
                Sophisticated banqueting venue with catering provisions, acoustic insulation, and convenient access lobbies.
              </p>
            </div>
            <div className="viraj-amenity-card">
              <span className="viraj-amenity-num">
                05
              </span>
              <h3 className="viraj-amenity-title">
                Advanced Hospital Facilities
              </h3>
              <p className="viraj-amenity-desc">
                Custom-engineered healthcare zones ready for medical equipment, patient lifts, ambulance bays, and clinics.
              </p>
            </div>
            <div className="viraj-amenity-card">
              <span className="viraj-amenity-num">
                06
              </span>
              <h3 className="viraj-amenity-title">
                Ample Parking Space
              </h3>
              <p className="viraj-amenity-desc">
                Dedicated front visitor parking bays alongside a multi-tier stack parking system at the rear 12.00M road.
              </p>
            </div>
            <div className="viraj-amenity-card">
              <span className="viraj-amenity-num">
                07
              </span>
              <h3 className="viraj-amenity-title">
                24/7 Security
              </h3>
              <p className="viraj-amenity-desc">
                Round-the-clock trained security personnel, centralized CCTV surveillance, and secure controlled entry/exit points.
              </p>
            </div>
            <div className="viraj-amenity-card">
              <span className="viraj-amenity-num">
                08
              </span>
              <h3 className="viraj-amenity-title">
                {"High-Speed Lifts & Lobbies"}
              </h3>
              <p className="viraj-amenity-desc">
                Independent high-speed elevators in each wing (8'2" x 6'3") and expansive designer lobbies up to 24'3" x 23'2".
              </p>
            </div>
          </div>
        </section>
        <section className="viraj-plans-section" id="floor-plans">
          <div className="viraj-section-header">
            <span className="viraj-eyebrow">
              Architectural Layouts
            </span>
            <h2 className="viraj-title">
              Official Floor Plans
            </h2>
            <div className="viraj-divider"></div>
            <p style={{ maxWidth: "720px", color: "#64748b", fontSize: "1rem", lineHeight: "1.7" }}>
              Explore the master commercial layouts for Viraj Avenue. Click any floor plan card below to inspect the high-resolution architectural blueprint in full-screen lightbox view.
            </p>
          </div>
          <div className="viraj-plans-grid">
            <article className="viraj-plan-card" onClick={(event) => { openModal('/assets/viraj-brochure/page_3.png', 'Viraj Avenue - Ground Floor Plan'); }} style={{ ...(b.planFilter === 'all' || b.planFilter === undefined ? {} : { display: 'none' }) }}>
              <div className="viraj-plan-img-wrap" style={{ ...({ cursor: 'pointer' }) }} onClick={b.onPlanImageClick}>
                <img src="/assets/viraj-brochure/page_3.png" alt="Viraj Avenue Ground Floor Plan" />
                <div className="viraj-plan-zoom-hint">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <circle cx="11" cy="11" r="8"></circle>
                    <path d="m21 21-4.35-4.35M11 8v6M8 11h6"></path>
                  </svg>
                  {" "}
                  <span>
                    {"Click to Zoom & Inspect"}
                  </span>
                </div>
              </div>
              <div className="viraj-plan-body">
                <span className="viraj-plan-tag">
                  {"Road Frontage & Retail"}
                </span>
                <h3 className="viraj-plan-title">
                  Ground Floor Plan
                </h3>
                <p className="viraj-plan-desc">
                  Showcases 60.00M D.P. Road frontage, Shops A-01 to A-05 (16'1"x50'0"), B-01 to B-04, C-01 to C-05, Lobbies, 342.56 Sq.M Open Space, Club House, and rear stack parking.
                </p>
                <button className="viraj-plan-btn" type="button">
                  Inspect High-Res Plan
                </button>
              </div>
            </article>
            <article className="viraj-plan-card" onClick={(event) => { openModal('/assets/viraj-brochure/page_4.png', 'Viraj Avenue - First Floor Plan (Mezzanines)'); }} style={{ ...(b.planFilter === 'all' || b.planFilter === undefined ? {} : { display: 'none' }) }}>
              <div className="viraj-plan-img-wrap" style={{ ...({ cursor: 'pointer' }) }} onClick={b.onPlanImageClick}>
                <img src="/assets/viraj-brochure/page_4.png" alt="Viraj Avenue First Floor Plan" />
                <div className="viraj-plan-zoom-hint">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <circle cx="11" cy="11" r="8"></circle>
                    <path d="m21 21-4.35-4.35M11 8v6M8 11h6"></path>
                  </svg>
                  {" "}
                  <span>
                    {"Click to Zoom & Inspect"}
                  </span>
                </div>
              </div>
              <div className="viraj-plan-body">
                <span className="viraj-plan-tag">
                  Mezzanine Level
                </span>
                <h3 className="viraj-plan-title">
                  First Floor Plan
                </h3>
                <p className="viraj-plan-desc">
                  Features upper mezzanine levels for double-height shops across Wing A, B, and C with attached private toilets, internal stairways, and lift lobbies.
                </p>
                <button className="viraj-plan-btn" type="button">
                  Inspect High-Res Plan
                </button>
              </div>
            </article>
            <article className="viraj-plan-card" onClick={(event) => { openModal('/assets/viraj-brochure/page_5.png', 'Viraj Avenue - Typical 2nd to 3rd Floor Plan'); }} style={{ ...(b.planFilter === 'all' || b.planFilter === undefined ? {} : { display: 'none' }) }}>
              <div className="viraj-plan-img-wrap" style={{ ...({ cursor: 'pointer' }) }} onClick={b.onPlanImageClick}>
                <img src="/assets/viraj-brochure/page_5.png" alt="Viraj Avenue Typical 2nd to 3rd Floor Plan" />
                <div className="viraj-plan-zoom-hint">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <circle cx="11" cy="11" r="8"></circle>
                    <path d="m21 21-4.35-4.35M11 8v6M8 11h6"></path>
                  </svg>
                  {" "}
                  <span>
                    {"Click to Zoom & Inspect"}
                  </span>
                </div>
              </div>
              <div className="viraj-plan-body">
                <span className="viraj-plan-tag">
                  Corporate Suites
                </span>
                <h3 className="viraj-plan-title">
                  {"Typical 2nd & 3rd Floor"}
                </h3>
                <p className="viraj-plan-desc">
                  Details the upper corporate suites with wide 2.45M central passages, individual attached toilets for every unit, passenger elevators, and emergency fire stairs.
                </p>
                <button className="viraj-plan-btn" type="button">
                  Inspect High-Res Plan
                </button>
              </div>
            </article>
          </div>
        </section>
        <section className="viraj-location-section" id="location">
          <div className="viraj-section-header">
            <span className="viraj-eyebrow">
              Strategic Landmark Advantage
            </span>
            <h2 className="viraj-title">
              {"Location & Route Connectivity"}
            </h2>
            <div className="viraj-divider"></div>
          </div>
          <div className="viraj-location-grid">
            <div className="viraj-map-card" onClick={(event) => { openModal('/assets/viraj-brochure/page_7.png', 'Viraj Avenue Strategic Location & Route Map'); }}>
              <img src="/assets/viraj-brochure/viraj-map-crop.png" alt="Viraj Avenue Route Map" />
            </div>
            <div className="viraj-location-details">
              <h3 style={{ fontFamily: "'Philosopher', serif", fontSize: "1.5rem", color: "var(--viraj-brand-dark)", marginBottom: "14px" }}>
                Opp. Bali Mandir, Panchavati Annex
              </h3>
              <p style={{ color: "#64748b", fontSize: "0.96rem", lineHeight: "1.7", marginBottom: "20px" }}>
                Positioned along the vibrant Mumbai-Agra Highway corridor in Panchavati Annex, Viraj Avenue provides unmatched arterial connectivity across Nashik's residential, commercial, and transit hubs.
              </p>
              <ul className="viraj-location-info-list">
                <li className="viraj-loc-item">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--viraj-brand)" strokeWidth="2">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"></path>
                    <circle cx="12" cy="9" r="2.5"></circle>
                  </svg>
                  <div>
                    <div className="viraj-loc-item-title">
                      Bali Maharaj Mandir
                    </div>
                    <div className="viraj-loc-item-desc">
                      Directly opposite the project site for instant civic recognition.
                    </div>
                  </div>
                </li>
                <li className="viraj-loc-item">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--viraj-brand)" strokeWidth="2">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"></path>
                    <circle cx="12" cy="9" r="2.5"></circle>
                  </svg>
                  <div>
                    <div className="viraj-loc-item-title">
                      Mumbai-Agra National Highway
                    </div>
                    <div className="viraj-loc-item-desc">
                      Seamless vehicular transit toward Mumbai, Dhule, and Nashik city centre.
                    </div>
                  </div>
                </li>
                <li className="viraj-loc-item">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--viraj-brand)" strokeWidth="2">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"></path>
                    <circle cx="12" cy="9" r="2.5"></circle>
                  </svg>
                  <div>
                    <div className="viraj-loc-item-title">
                      {"Apollo Hospital & KK Wagh College"}
                    </div>
                    <div className="viraj-loc-item-desc">
                      Major healthcare and premier educational institutions within quick reach.
                    </div>
                  </div>
                </li>
                <li className="viraj-loc-item">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--viraj-brand)" strokeWidth="2">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"></path>
                    <circle cx="12" cy="9" r="2.5"></circle>
                  </svg>
                  <div>
                    <div className="viraj-loc-item-title">
                      {"DMart, Dhatrak Phata & Amrutdham"}
                    </div>
                    <div className="viraj-loc-item-desc">
                      High-density retail markets and prominent transit intersections nearby.
                    </div>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </section>
        <section className="viraj-contact-section" id="contact">
          <div className="viraj-section-header">
            <span className="viraj-eyebrow">
              Official Project Documentation
            </span>
            <h2 className="viraj-title">
              {"Joint Venture & Brochure Download"}
            </h2>
            <div className="viraj-divider"></div>
          </div>
          <div className="viraj-contact-grid">
            <div className="viraj-jv-box">
              <h3 className="viraj-jv-title">
                {"A Joint Venture of Trust & Excellence"}
              </h3>
              <div className="viraj-partners-row">
                <div className="viraj-partner-col">
                  <div className="viraj-partner-name">
                    Viraj Estates
                  </div>
                  <div className="viraj-partner-tag">
                    Beyond Trust
                  </div>
                </div>
                <div className="viraj-partner-col">
                  <div className="viraj-partner-name">
                    The Avenue
                  </div>
                  <div className="viraj-partner-tag">
                    {"Builders & Developers"}
                  </div>
                </div>
              </div>
              <div className="viraj-office-details">
                <div>
                  <strong>
                    Site Address:
                  </strong>
                  {" "}Viraj Avenue, Opp. Bali Mandir, Panchavati Annex, Nashik.
                </div>
                <div>
                  <strong>
                    Corporate Office:
                  </strong>
                  {" "}Shop No 8, Chandrawel Apartment, Behind Prakash Petrol Pump, Govind Nagar, Nashik.
                </div>
                <div>
                  <strong>
                    Enquiry Desk:
                  </strong>
                  <div style={{ marginTop: "6px", display: "flex", flexDirection: "column", gap: "4px" }}>
                    <a href="tel:9373632323" style={{ color: "var(--viraj-accent-light)", textDecoration: "none", fontWeight: "700", display: "inline-flex", alignItems: "center", gap: "6px" }}>
                      <span>
                        📞 +91 93736 32323
                      </span>
                    </a>
                    {" "}
                    <a href="tel:7277995566" style={{ color: "var(--viraj-accent-light)", textDecoration: "none", fontWeight: "700", display: "inline-flex", alignItems: "center", gap: "6px" }}>
                      <span>
                        📞 +91 72 77 99 55 66
                      </span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className="viraj-download-box">
              <div className="viraj-download-icon">
                <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                  <polyline points="14 2 14 8 20 8"></polyline>
                  <line x1="12" y1="18" x2="12" y2="12"></line>
                  <line x1="9" y1="15" x2="15" y2="15"></line>
                </svg>
              </div>
              <h3 className="viraj-download-title">
                Download Official PDF Brochure
              </h3>
              <p className="viraj-download-desc">
                Download the complete, authentic Viraj Avenue commercial brochure in high-definition PDF format to your device for offline inspection and detailed review.
              </p>
              <a href="/assets/Viraj Avenue Brochure.pdf" download="Viraj Avenue Brochure.pdf" className="viraj-download-btn-main">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"></path>
                </svg>
                {" "}
                <span>
                  DOWNLOAD BROCHURE (PDF)
                </span>
              </a>
            </div>
          </div>
        </section>
      </main>
      <div className={`viraj-modal ${b.modal.open ? 'open' : ''}`} id="virajModal" role="dialog" aria-modal="true" aria-labelledby="virajModalTitle" onClick={b.onModalBackdropClick}>
        <div className="viraj-modal-content">
          <div className="viraj-modal-header">
            <h3 className="viraj-modal-title" id="virajModalTitle">{b.modal.title}</h3>
            <button className="viraj-modal-close" onClick={(event) => { closeModal() }} aria-label="Close modal">
              ×
            </button>
          </div>
          <div className="viraj-modal-body">
            <img id="virajModalImg" alt="Viraj Avenue Architectural Detail" src={b.modal.src || undefined} />
          </div>
          <div className="viraj-modal-footer">
            <span>
              Click outside or press Esc to close
            </span>
            {" "}
            <a id="virajModalDownload" download="" className="viraj-modal-download-btn" href={b.modal.src || undefined}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"></path>
              </svg>
              {" "}
              <span>
                Save Image
              </span>
            </a>
          </div>
        </div>
      </div>
      <a href="#home" className={`viraj-back-to-top ${b.backVisible ? 'visible' : ''}`} id="virajBackToTop" aria-label="Back to top">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <path d="M18 15l-6-6-6 6"></path>
        </svg>
      </a>
    </>
  );
}
