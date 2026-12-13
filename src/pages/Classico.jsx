import usePage from '../hooks/usePage';
import useBrochure from '../hooks/useBrochure';
import { Link } from 'react-router-dom';
import css from '../styles/brochure-classico.css?inline';

export default function Classico() {
  usePage({ title: "The Avenue Classico | Digital Brochure | The Avenue Builders & Developers Nashik", description: "Explore The Avenue Classico: Premium 4 BHK Smart Homes featuring 1 Floor 1 Royal Family living inspired by Roman architecture at Karmayogi Nagar, R.D. Circle, Nashik. Interactive digital brochure with floor plans, smart amenities, and specifications.", bodyClass: "classico-digital-brochure-page" });
  const b = useBrochure({"initialSection":"home","defaultTitle":"The Avenue Classico Architectural Layout","message":"","p":"classico","sectionSelector":"section[id]","offset":220,"smoothNav":true,"lockBodyOnMenu":true,"spyOnMount":false,"planModal":false,"formKind":null});
  const { openModal, closeModal } = b;

  return (
    <>
      <style>{css}</style>
      <aside className={`classico-sidebar ${b.menuOpen ? 'open' : ''}`} id="classicoSidebar">
        <div className="classico-sidebar-brand">
          <div className="classico-emblem-wrap">
            <img src="/assets/logo-avenue-classico.png" alt="The Avenue Classico" className="classico-emblem-img" />
          </div>
          <span className="classico-brand-title">
            The Avenue Classico
          </span>
          {" "}
          <span className="classico-brand-sub">
            1 Floor 1 Royal Family
          </span>
        </div>
        <ul className="classico-nav-list" id="classicoNavList">
          <li className="classico-nav-item">
            <a href="#home" className={`classico-nav-link ${b.activeSection === "home" ? 'active' : ''}`} onClick={b.onNavClick}>
              Home
            </a>
          </li>
          <li className="classico-nav-item">
            <a href="#about" className={`classico-nav-link ${b.activeSection === "about" ? 'active' : ''}`} onClick={b.onNavClick}>
              About Project
            </a>
          </li>
          <li className="classico-nav-item">
            <a href="#smart-living" className={`classico-nav-link ${b.activeSection === "smart-living" ? 'active' : ''}`} onClick={b.onNavClick}>
              Smart Amenities
            </a>
          </li>
          <li className="classico-nav-item">
            <a href="#floor-plans" className={`classico-nav-link ${b.activeSection === "floor-plans" ? 'active' : ''}`} onClick={b.onNavClick}>
              Floor Plans
            </a>
          </li>
          <li className="classico-nav-item">
            <a href="#specifications" className={`classico-nav-link ${b.activeSection === "specifications" ? 'active' : ''}`} onClick={b.onNavClick}>
              Specifications
            </a>
          </li>
          <li className="classico-nav-item">
            <a href="#location" className={`classico-nav-link ${b.activeSection === "location" ? 'active' : ''}`} onClick={b.onNavClick}>
              {"Location & Map"}
            </a>
          </li>
          <li className="classico-nav-item">
            <a href="#contact" className={`classico-nav-link ${b.activeSection === "contact" ? 'active' : ''}`} onClick={b.onNavClick}>
              {"Download & Contact"}
            </a>
          </li>
        </ul>
        <div className="classico-sidebar-footer">
          <Link to="/projects#classico" className="classico-return-btn" title="Back to All Projects">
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
      <div className="classico-mobile-bar" id="classicoMobileBar">
        <a href="#home" className="classico-mobile-logo">
          <img src="/assets/logo-avenue-classico.png" alt="The Avenue Classico" />
          {" "}
          <span className="classico-mobile-logo-text">
            The Avenue Classico
          </span>
        </a>
        {" "}
        <button className={`classico-menu-toggle ${b.menuOpen ? 'open' : ''}`} id="classicoMenuToggle" aria-label="Toggle Navigation Menu" onClick={b.toggleMenu}>
          <span></span>
          {" "}
          <span></span>
          {" "}
          <span></span>
        </button>
      </div>
      <div className={`classico-overlay ${b.menuOpen ? 'open' : ''}`} id="classicoOverlay" onClick={b.closeMenu}></div>
      <main className="classico-content-wrapper" id="pageContent">
        <section className="classico-hero-section" id="home">
          <div className="classico-hero-bg"></div>
          <div className="classico-hero-overlay"></div>
          <div className="classico-hero-content">
            <div className="classico-badge-top">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                <circle cx="12" cy="12" r="10"></circle>
              </svg>
              {" "}
              <span>
                Where Elegance Meets Intelligence
              </span>
            </div>
            <h1 className="classico-hero-title">
              The Avenue Classico{" "}
              <span>
                Premium 4 BHK Smart Homes
              </span>
            </h1>
            <p className="classico-hero-lead">
              A timeless residence inspired by the grandeur of Roman architecture. Designed with the royal exclusivity of{" "}
              <strong>
                One Floor, One Royal Family
              </strong>
              , blending classical columns and symmetries with future-ready smart automation.
            </p>
            <div className="classico-categories-bar">
              <span className="classico-cat-pill">
                1 Floor 1 Royal Family
              </span>
              {" "}
              <span className="classico-cat-pill">
                Roman Classical Architecture
              </span>
              {" "}
              <span className="classico-cat-pill">
                Smart Home Automation
              </span>
              {" "}
              <span className="classico-cat-pill">
                Dual Elevators
              </span>
              {" "}
              <span className="classico-cat-pill">
                Karmayogi Nagar, R.D. Circle
              </span>
            </div>
            <div className="classico-hero-actions">
              <a href="#floor-plans" className="classico-cta-btn classico-cta-primary">
                <span>
                  Explore Royal Floor Plans
                </span>
                {" "}
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14M12 5l7 7-7 7"></path>
                </svg>
              </a>
              {" "}
              <a href="/assets/Avenue Classico Brochure L.pdf" download="Avenue Classico Brochure L.pdf" className="classico-cta-btn classico-cta-outline">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"></path>
                </svg>
                {" "}
                <span>
                  Download Brochure
                </span>
              </a>
            </div>
            <div className="classico-hero-stats">
              <div className="classico-stat-card">
                <span className="classico-stat-val">
                  1 Per Floor
                </span>
                {" "}
                <span className="classico-stat-label">
                  {"Absolute Privacy & Luxury"}
                </span>
              </div>
              <div className="classico-stat-card">
                <span className="classico-stat-val">
                  4 BHK Royal
                </span>
                {" "}
                <span className="classico-stat-label">
                  Full-Floor Smart Residence
                </span>
              </div>
              <div className="classico-stat-card">
                <span className="classico-stat-val">
                  {"18M & 9M"}
                </span>
                {" "}
                <span className="classico-stat-label">
                  Corner Wide Road Frontage
                </span>
              </div>
              <div className="classico-stat-card">
                <span className="classico-stat-val">
                  Dual Lifts
                </span>
                {" "}
                <span className="classico-stat-label">
                  {"Controlled Passenger & Service"}
                </span>
              </div>
            </div>
          </div>
        </section>
        <section className="classico-section" id="about">
          <div className="classico-section-header">
            <span className="classico-eyebrow">
              Timeless Roman Grandeur
            </span>
            <h2 className="classico-title">
              {"Roman Architecture & Modern Intelligence"}
            </h2>
            <div className="classico-divider"></div>
          </div>
          <div className="classico-about-grid">
            <div className="classico-about-text">
              <p>
                {"The Avenue Builders & Developers proudly presents"}{" "}
                <strong>
                  THE CLASSICO – Premium 4 BHK Living
                </strong>
                , a timeless residence inspired by the grandeur of Roman architecture. Elegant facades, graceful columns, refined symmetry, and superior craftsmanship come together to create an address of unmatched prestige.
              </p>
              <p>
                Designed with the singular exclusivity of{" "}
                <strong>
                  One Floor, One Royal Family
                </strong>
                , THE CLASSICO blends classical elegance with modern comforts, smart security, and future-ready amenities for a truly elevated lifestyle.
              </p>
              <div className="classico-about-highlight-box">
                <p>
                  {"More than a home, THE CLASSICO is a statement of sophistication, heritage & innovation — where the glory of the past meets the brilliance of tomorrow."}
                </p>
              </div>
              <p>
                {"Since 2007, we have been shaping exceptional residential and commercial destinations with visionary planning, superior craftsmanship & enduring value across Nashik."}
              </p>
            </div>
            <div className="classico-elevation-card" onClick={(event) => { openModal('/assets/classico-brochure/page_3.png', 'The Avenue Classico Architectural Elevation'); }}>
              <img src="/assets/classico-brochure/classico-tower-render.jpg" alt="The Avenue Classico Tower Render" />
              <div className="classico-elevation-badge">
                Click to Inspect Tower
              </div>
            </div>
          </div>
          <div className="classico-pillars-grid">
            <div className="classico-pillar-card">
              <span className="classico-pillar-icon">
                👑
              </span>
              <h3 className="classico-pillar-title">
                1 Floor 1 Royal Family
              </h3>
              <p className="classico-pillar-desc">
                Only a single residence per floor ensuring absolute privacy, zero shared walls, four-sided cross ventilation, and personalized controlled elevator access.
              </p>
            </div>
            <div className="classico-pillar-card">
              <span className="classico-pillar-icon">
                🏛️
              </span>
              <h3 className="classico-pillar-title">
                Roman Architectural Heritage
              </h3>
              <p className="classico-pillar-desc">
                Majestic classical exterior with fluted columns, ornate arched motifs, balanced cornices, and artistic balustrades inspired by classical Roman palaces.
              </p>
            </div>
            <div className="classico-pillar-card">
              <span className="classico-pillar-icon">
                💡
              </span>
              <h3 className="classico-pillar-title">
                Intelligent Home Systems
              </h3>
              <p className="classico-pillar-desc">
                Smart digital touchscreen control panels, automated motorized curtains, motion-sensor illumination in common areas, and biometric multi-tier security.
              </p>
            </div>
          </div>
        </section>
        <section className="classico-smart-section" id="smart-living">
          <div className="classico-section-header">
            <span className="classico-eyebrow">
              Intelligent Living Systems
            </span>
            <h2 className="classico-title">
              Future-Ready Smart Amenities
            </h2>
            <div className="classico-divider"></div>
            <p style={{ maxWidth: "750px", color: "rgba(255, 255, 255, 0.85)", fontSize: "1rem", lineHeight: "1.75" }}>
              Seamless integration of technology for comfort, safety and modern living. Every aspect of The Avenue Classico is augmented with intelligent home automation.
            </p>
          </div>
          <div className="classico-amenities-gallery">
            <div className="classico-amenity-card">
              <div className="classico-amenity-icon">
                📱
              </div>
              <h3 className="classico-amenity-title">
                Smart Home Control Panel
              </h3>
              <p className="classico-amenity-desc">
                Centralized in-wall touchscreen panel with mobile app integration to manage lighting scenes, mood control, and climate from anywhere.
              </p>
            </div>
            <div className="classico-amenity-card">
              <div className="classico-amenity-icon">
                💡
              </div>
              <h3 className="classico-amenity-title">
                Motion-Based Lighting
              </h3>
              <p className="classico-amenity-desc">
                Intelligent sensor-activated illumination across common lobbies, staircases, and bathrooms for supreme efficiency and elegance.
              </p>
            </div>
            <div className="classico-amenity-card">
              <div className="classico-amenity-icon">
                🌐
              </div>
              <h3 className="classico-amenity-title">
                High-Speed Compatible Network
              </h3>
              <p className="classico-amenity-desc">
                Pre-wired gigabit internet compatibility with concealed data pipelines for seamless smart home device synchronization.
              </p>
            </div>
            <div className="classico-amenity-card">
              <div className="classico-amenity-icon">
                🪟
              </div>
              <h3 className="classico-amenity-title">
                Smart Motorized Curtains
              </h3>
              <p className="classico-amenity-desc">
                App and remote-controlled curtain tracks allowing effortless daylight management across the grand 32-foot living hall.
              </p>
            </div>
            <div className="classico-amenity-card">
              <div className="classico-amenity-icon">
                🚨
              </div>
              <h3 className="classico-amenity-title">
                Emergency Panic Button
              </h3>
              <p className="classico-amenity-desc">
                Dedicated bedside panic buttons linked to the main security post and mobile alerts for immediate domestic assistance.
              </p>
            </div>
            <div className="classico-amenity-card">
              <div className="classico-amenity-icon">
                📞
              </div>
              <h3 className="classico-amenity-title">
                App-Based Digital Intercom
              </h3>
              <p className="classico-amenity-desc">
                Direct smartphone video communication with building security desk, visitor authorization, and package delivery notifications.
              </p>
            </div>
            <div className="classico-amenity-card">
              <div className="classico-amenity-icon">
                📹
              </div>
              <h3 className="classico-amenity-title">
                24x7 Multi-Zone CCTV
              </h3>
              <p className="classico-amenity-desc">
                High-definition round-the-clock surveillance across entry gates, stilt parking, elevator lobbies, and landscaped terrace.
              </p>
            </div>
            <div className="classico-amenity-card">
              <div className="classico-amenity-icon">
                🛗
              </div>
              <h3 className="classico-amenity-title">
                Personalized Lift Access
              </h3>
              <p className="classico-amenity-desc">
                Keycard and passcode controlled elevator operation opening directly into your exclusive private floor reception foyer.
              </p>
            </div>
            <div className="classico-amenity-card">
              <div className="classico-amenity-icon">
                🔐
              </div>
              <h3 className="classico-amenity-title">
                {"Biometric Face & Digital Lock"}
              </h3>
              <p className="classico-amenity-desc">
                Advanced biometric fingerprint, 3D facial recognition, RFID card, and PIN code security lock on main veneer entrance door.
              </p>
            </div>
            <div className="classico-amenity-card">
              <div className="classico-amenity-icon">
                ⚡
              </div>
              <h3 className="classico-amenity-title">
                Individual EV Charging Points
              </h3>
              <p className="classico-amenity-desc">
                Dedicated electric vehicle charging power infrastructure provided for each royal family's covered parking bay.
              </p>
            </div>
            <div className="classico-amenity-card">
              <div className="classico-amenity-icon">
                🚗
              </div>
              <h3 className="classico-amenity-title">
                Elevated Stack Parking
              </h3>
              <p className="classico-amenity-desc">
                High-efficiency mechanical hydraulic stack car parking systems maximizing safety, convenience, and vehicle protection.
              </p>
            </div>
            <div className="classico-amenity-card">
              <div className="classico-amenity-icon">
                ☀️
              </div>
              <h3 className="classico-amenity-title">
                Captive Solar Generation
              </h3>
              <p className="classico-amenity-desc">
                Rooftop solar photovoltaic panels generating green electricity to power all common utilities, lighting, and water pumps.
              </p>
            </div>
          </div>
          <div className="classico-visual-strip">
            <div className="classico-strip-item" onClick={(event) => { openModal('/assets/classico-brochure/page_7.png', 'Classico Landscaped Terrace & Yoga Desk'); }}>
              <img src="/assets/classico-brochure/page_7.png" alt="Landscaped Rooftop Terrace" />
              <div className="classico-strip-label">
                {"Landscaped Terrace & Atop Yoga Deck"}
              </div>
            </div>
            <div className="classico-strip-item" onClick={(event) => { openModal('/assets/classico-brochure/classico-gate-render.jpg', 'Classico Grand Entrance Gate Monument'); }}>
              <img src="/assets/classico-brochure/classico-gate-render.jpg" alt="Avenue Classico Monument Gate" />
              <div className="classico-strip-label">
                Grand Monumental Entrance Gate
              </div>
            </div>
            <div className="classico-strip-item" onClick={(event) => { openModal('/assets/classico-brochure/page_10.png', 'Italian Marble Common Lobbies'); }}>
              <img src="/assets/classico-brochure/page_10.png" alt="Italian Marble Lobby" />
              <div className="classico-strip-label">
                Luxurious Italian Marble Lobbies
              </div>
            </div>
          </div>
        </section>
        <section className="classico-plans-section" id="floor-plans">
          <div className="classico-section-header">
            <span className="classico-eyebrow">
              Royal Architectural Layouts
            </span>
            <h2 className="classico-title">
              Official Master Floor Plans
            </h2>
            <div className="classico-divider"></div>
            <p style={{ maxWidth: "720px", color: "#64748b", fontSize: "1rem", lineHeight: "1.7" }}>
              Inspect the generous proportions of The Avenue Classico. Click any floor plan card below to open the architectural layout in our full-screen high-resolution lightbox modal.
            </p>
          </div>
          <div className="classico-plans-grid">
            <article className="classico-plan-card" onClick={(event) => { openModal('/assets/classico-brochure/page_9.png', 'The Avenue Classico - Typical 1st to 9th Floor Plan (1 Floor 1 Royal Family)'); }} style={{ ...(b.planFilter === 'all' || b.planFilter === undefined ? {} : { display: 'none' }) }}>
              <div className="classico-plan-img-wrap" style={{ ...({ cursor: 'pointer' }) }} onClick={b.onPlanImageClick}>
                <img src="/assets/classico-brochure/page_9.png" alt="Typical 1st to 9th Floor Plan" />
                <div className="classico-plan-zoom-hint">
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
              <div className="classico-plan-body">
                <span className="classico-plan-tag">
                  1 Floor 1 Royal Family
                </span>
                <h3 className="classico-plan-title">
                  Typical 1st to 9th Floor Plan
                </h3>
                <p className="classico-plan-desc">
                  Expansive 4 BHK Full-Floor Royal Residence: 32'5" x 13' living/dining hall, 24'3" sit-out promenade balcony, 4 lavish bedrooms with attached toilets, walk-in wardrobe, dedicated pooja mandir, store room, kitchen with utility, and private lift foyer.
                </p>
                <button className="classico-plan-btn" type="button">
                  Inspect High-Res Plan
                </button>
              </div>
            </article>
            <article className="classico-plan-card" onClick={(event) => { openModal('/assets/classico-brochure/page_8.png', 'The Avenue Classico - Ground Floor Plan & Parking Layout'); }} style={{ ...(b.planFilter === 'all' || b.planFilter === undefined ? {} : { display: 'none' }) }}>
              <div className="classico-plan-img-wrap" style={{ ...({ cursor: 'pointer' }) }} onClick={b.onPlanImageClick}>
                <img src="/assets/classico-brochure/page_8.png" alt="Ground Floor Plan" />
                <div className="classico-plan-zoom-hint">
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
              <div className="classico-plan-body">
                <span className="classico-plan-tag">
                  {"Corner Road Frontage & Stilt"}
                </span>
                <h3 className="classico-plan-title">
                  Ground Floor Stilt Plan
                </h3>
                <p className="classico-plan-desc">
                  Highlights 18.00M Wide Road frontage and 9.00M proposed road widening, covered vehicle parking bays, 8'4" x 11'10" marble stilt reception lobby, dual high-speed elevators (6' x 6'), security cabin, and wide vehicular ingress driveway.
                </p>
                <button className="classico-plan-btn" type="button">
                  Inspect High-Res Plan
                </button>
              </div>
            </article>
          </div>
        </section>
        <section className="classico-specs-section" id="specifications">
          <div className="classico-section-header">
            <span className="classico-eyebrow">
              Engineering Excellence
            </span>
            <h2 className="classico-title">
              Crafted With Expertise
            </h2>
            <div className="classico-divider"></div>
            <p style={{ maxWidth: "720px", color: "#64748b", fontSize: "1rem", lineHeight: "1.7" }}>
              Uncompromising quality in every detail. Built with premium materials, branded fittings, and advanced structural standards.
            </p>
          </div>
          <div className="classico-specs-grid">
            <div className="classico-spec-item">
              <span className="classico-spec-k">
                RCC Structure
              </span>
              <p className="classico-spec-v">
                Earthquake-resistant reinforced cement concrete frame structure designed to withstand seismic forces.
              </p>
            </div>
            <div className="classico-spec-item">
              <span className="classico-spec-k">
                {"Masonry & Plaster"}
              </span>
              <p className="classico-spec-v">
                High-insulation AAC block work with smooth interior gypsum plaster finish for immaculate wall surfaces.
              </p>
            </div>
            <div className="classico-spec-item">
              <span className="classico-spec-k">
                Flooring
              </span>
              <p className="classico-spec-v">
                Premium Large Format Polished Glazed Vitrified Tiles (PGVT) in living, dining, kitchen, and all bedrooms.
              </p>
            </div>
            <div className="classico-spec-item">
              <span className="classico-spec-k">
                {"Doors & Smart Locks"}
              </span>
              <p className="classico-spec-v">
                Decorative main door with both-side natural wood veneer. Laminated internal doors and door frames. Smart digital door locks.
              </p>
            </div>
            <div className="classico-spec-item">
              <span className="classico-spec-k">
                Windows
              </span>
              <p className="classico-spec-v">
                High quality sound-insulating UPVC / anodised aluminium sliding windows with clear glass panels.
              </p>
            </div>
            <div className="classico-spec-item">
              <span className="classico-spec-k">
                {"Bathrooms & Lighting"}
              </span>
              <p className="classico-spec-v">
                Proximity sensor-based smart lighting with designer false ceiling in all bathrooms. Premium designer wall tiles upto lintel level.
              </p>
            </div>
            <div className="classico-spec-item">
              <span className="classico-spec-k">
                {"Kitchen & Store"}
              </span>
              <p className="classico-spec-v">
                Granite / composite marble kitchen platform with stainless steel sink, ceramic dado tiles, and dedicated utility wash yard.
              </p>
            </div>
            <div className="classico-spec-item">
              <span className="classico-spec-k">
                Electrification
              </span>
              <p className="classico-spec-v">
                Smart light control system in flat areas. 3-phase power connection with concealed ISI copper wiring, modular switches, and MCB panel.
              </p>
            </div>
            <div className="classico-spec-item">
              <span className="classico-spec-k">
                {"Sanitary & CP Fittings"}
              </span>
              <p className="classico-spec-v">
                Wall-hung EWCs with concealed flush valves from Hindware / Kohler / Grohe or equivalent with composite marble counter basins.
              </p>
            </div>
            <div className="classico-spec-item">
              <span className="classico-spec-k">
                {"Balconies & Railings"}
              </span>
              <p className="classico-spec-v">
                Anti-skid rustic ceramic tiles on balconies paired with MS / aluminium / toughened safety glass railings.
              </p>
            </div>
            <div className="classico-spec-item">
              <span className="classico-spec-k">
                {"Lobby & Common Areas"}
              </span>
              <p className="classico-spec-v">
                Designer entrance lobby with luxury seating arrangements and imported Italian marble finishes in all common elevator lobbies.
              </p>
            </div>
            <div className="classico-spec-item">
              <span className="classico-spec-k">
                {"Eco & Water Systems"}
              </span>
              <p className="classico-spec-v">
                Integrated rainwater harvesting system, automated water level sensors for overhead tank, and running hot water provisions.
              </p>
            </div>
          </div>
        </section>
        <section className="classico-location-section" id="location">
          <div className="classico-section-header">
            <span className="classico-eyebrow">
              Prime Nashik Prestige
            </span>
            <h2 className="classico-title">
              {"Karmayogi Nagar & R.D. Circle Connectivity"}
            </h2>
            <div className="classico-divider"></div>
          </div>
          <div className="classico-location-grid">
            <div className="classico-map-card" onClick={(event) => { openModal('/assets/classico-brochure/page_11.png', 'The Avenue Classico Location Map'); }}>
              <img src="/assets/classico-brochure/page_11.png" alt="The Avenue Classico Location Map" />
            </div>
            <div className="classico-location-details">
              <h3 style={{ fontFamily: "'Cinzel', serif", fontSize: "1.45rem", color: "var(--classico-brand)", marginBottom: "14px" }}>
                Karmayogi Nagar, Near R.D. Circle, Nashik
              </h3>
              <p style={{ color: "#64748b", fontSize: "0.96rem", lineHeight: "1.7", marginBottom: "20px" }}>
                Set in one of Nashik's most coveted residential neighborhoods, The Avenue Classico offers effortless convenience to City Centre Mall, leading restaurants, schools, and the Mumbai-Agra Highway.
              </p>
              <ul className="classico-location-info-list">
                <li className="classico-loc-item">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--classico-gold)" strokeWidth="2">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"></path>
                    <circle cx="12" cy="9" r="2.5"></circle>
                  </svg>
                  <div>
                    <div className="classico-loc-item-title">
                      {"R.D. Circle & Govind Nagar Road"}
                    </div>
                    <div className="classico-loc-item-desc">
                      Prime arterial junction just 2 minutes away with high-end boutiques and conveniences.
                    </div>
                  </div>
                </li>
                <li className="classico-loc-item">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--classico-gold)" strokeWidth="2">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"></path>
                    <circle cx="12" cy="9" r="2.5"></circle>
                  </svg>
                  <div>
                    <div className="classico-loc-item-title">
                      {"City Centre Mall & Starbucks"}
                    </div>
                    <div className="classico-loc-item-desc">
                      Quick 5-minute drive to premier lifestyle shopping, cinema, and dining hubs.
                    </div>
                  </div>
                </li>
                <li className="classico-loc-item">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--classico-gold)" strokeWidth="2">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"></path>
                    <circle cx="12" cy="9" r="2.5"></circle>
                  </svg>
                  <div>
                    <div className="classico-loc-item-title">
                      {"Mumbai-Agra Highway & Flyover"}
                    </div>
                    <div className="classico-loc-item-desc">
                      Uncongested connectivity to Mumbai Naka, industrial corridors, and interstate highways.
                    </div>
                  </div>
                </li>
                <li className="classico-loc-item">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--classico-gold)" strokeWidth="2">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"></path>
                    <circle cx="12" cy="9" r="2.5"></circle>
                  </svg>
                  <div>
                    <div className="classico-loc-item-title">
                      {"Renowned Schools & Healthcare"}
                    </div>
                    <div className="classico-loc-item-desc">
                      Surrounded by premier educational academies, multi-specialty hospitals, and banks.
                    </div>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </section>
        <section className="classico-contact-section" id="contact">
          <div className="classico-section-header">
            <span className="classico-eyebrow">
              {"Project Partners & Brochure"}
            </span>
            <h2 className="classico-title">
              {"Official Documentation & Download"}
            </h2>
            <div className="classico-divider"></div>
          </div>
          <div className="classico-contact-grid">
            <div className="classico-jv-box">
              <h3 className="classico-jv-title">
                {"A Project by The Avenue Builders & Developers"}
              </h3>
              <div className="classico-consultants-grid">
                <div className="classico-consultant-col">
                  <div className="classico-consultant-role">
                    {"Architecture & Landscape"}
                  </div>
                  <div className="classico-consultant-name">
                    PDP Architects
                  </div>
                </div>
                <div className="classico-consultant-col">
                  <div className="classico-consultant-role">
                    {"RCC & MEP Consultant"}
                  </div>
                  <div className="classico-consultant-name">
                    STS Consultants LLP
                  </div>
                </div>
                <div className="classico-consultant-col">
                  <div className="classico-consultant-role">
                    Legal Advisor
                  </div>
                  <div className="classico-consultant-name">
                    Adv. Swapnil Deshpande
                  </div>
                </div>
              </div>
              <div className="classico-office-details">
                <div>
                  <strong>
                    Site Address:
                  </strong>
                  {" "}The Avenue Classico, Karmayogi Nagar, Near R.D. Circle, Nashik.
                </div>
                <div>
                  <strong>
                    Corporate Office:
                  </strong>
                  {" "}Corporate Headquarters, The Avenue, Govind Nagar, Nashik.
                </div>
                <div>
                  <strong>
                    Enquiry Desk:
                  </strong>
                  <div style={{ marginTop: "6px", display: "flex", flexDirection: "column", gap: "4px" }}>
                    <a href="tel:9373632323" style={{ color: "var(--classico-gold-light)", textDecoration: "none", fontWeight: "700", display: "inline-flex", alignItems: "center", gap: "6px" }}>
                      <span>
                        📞 +91 93736 32323
                      </span>
                    </a>
                    {" "}
                    <a href="tel:7277995566" style={{ color: "var(--classico-gold-light)", textDecoration: "none", fontWeight: "700", display: "inline-flex", alignItems: "center", gap: "6px" }}>
                      <span>
                        📞 +91 72 77 99 55 66
                      </span>
                    </a>
                  </div>
                </div>
                <div style={{ marginTop: "10px", fontSize: "0.8rem", color: "rgba(255, 255, 255, 0.65)" }}>
                  * Member: CREDAI Nashik Metro • NAREDCO
                </div>
              </div>
            </div>
            <div className="classico-download-box">
              <div className="classico-download-icon">
                <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                  <polyline points="14 2 14 8 20 8"></polyline>
                  <line x1="12" y1="18" x2="12" y2="12"></line>
                  <line x1="9" y1="15" x2="15" y2="15"></line>
                </svg>
              </div>
              <h3 className="classico-download-title">
                Download Official PDF Brochure
              </h3>
              <p className="classico-download-desc">
                Download the complete 12-page The Avenue Classico official brochure in high-definition PDF format to inspect all layouts, smart features, and project elevations offline.
              </p>
              <a href="/assets/Avenue Classico Brochure L.pdf" download="Avenue Classico Brochure L.pdf" className="classico-download-btn-main">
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
      <div className={`classico-modal ${b.modal.open ? 'open' : ''}`} id="classicoModal" role="dialog" aria-modal="true" aria-labelledby="classicoModalTitle" onClick={b.onModalBackdropClick}>
        <div className="classico-modal-content">
          <div className="classico-modal-header">
            <h3 className="classico-modal-title" id="classicoModalTitle">{b.modal.title}</h3>
            <button className="classico-modal-close" onClick={(event) => { closeModal() }} aria-label="Close modal">
              ×
            </button>
          </div>
          <div className="classico-modal-body">
            <img id="classicoModalImg" alt="The Avenue Classico Architectural Blueprint" src={b.modal.src || undefined} />
          </div>
          <div className="classico-modal-footer">
            <span>
              Click outside or press Esc to close
            </span>
            {" "}
            <a id="classicoModalDownload" download="" className="classico-modal-download-btn" href={b.modal.src || undefined}>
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
      <a href="#home" className={`classico-back-to-top ${b.backVisible ? 'visible' : ''}`} id="classicoBackToTop" aria-label="Back to top">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <path d="M18 15l-6-6-6 6"></path>
        </svg>
      </a>
    </>
  );
}
