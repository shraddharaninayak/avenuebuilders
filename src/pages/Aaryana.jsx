import usePage from '../hooks/usePage';
import useBrochure from '../hooks/useBrochure';
import { Link } from 'react-router-dom';
import css from '../styles/brochure-aaryana.css?inline';

export default function Aaryana() {
  usePage({ title: "The Avenue Aaryana | Digital Brochure | The Avenue Builders & Developers Nashik", description: "Explore The Avenue Aaryana: Exclusive 3 BHK Luxury Apartments at Karmayogi Nagar, Near R.D. Circle, Nashik. Interactive digital brochure featuring authentic floor plans, specifications, rooftop terrace, and amenities.", bodyClass: "aaryana-digital-brochure-page" });
  const b = useBrochure({"initialSection":"home","defaultTitle":"The Avenue Aaryana Floor Plan","message":"Your inquiry has been submitted. Our sales team will contact you shortly.","p":"aaryana","sectionSelector":"#aaryanaMain section","offset":200,"smoothNav":true,"lockBodyOnMenu":false,"spyOnMount":false,"planModal":false,"formKind":"A"});
  const { openModal, closeModal } = b;

  return (
    <>
      <style>{css}</style>
      <aside className={`aaryana-sidebar ${b.menuOpen ? 'open' : ''}`} id="aaryanaSidebar">
        <div className="aaryana-sidebar-brand">
          <div className="aaryana-emblem-wrap">
            <img src="/assets/logo-avenue-aaryana.png" alt="The Avenue Aaryana Logo" className="aaryana-emblem-img" />
          </div>
          <div className="aaryana-brand-title">
            THE AVENUE
          </div>
          <div className="aaryana-brand-sub">
            AARYANA • NASHIK
          </div>
        </div>
        <ul className="aaryana-nav-list" id="aaryanaNavList">
          <li className="aaryana-nav-item">
            <a href="#home" className={`aaryana-nav-link ${b.activeSection === "home" ? 'active' : ''}`} data-section="home" onClick={b.onNavClick}>
              Home
            </a>
          </li>
          <li className="aaryana-nav-item">
            <a href="#about" className={`aaryana-nav-link ${b.activeSection === "about" ? 'active' : ''}`} data-section="about" onClick={b.onNavClick}>
              About Project
            </a>
          </li>
          <li className="aaryana-nav-item">
            <a href="#specifications" className={`aaryana-nav-link ${b.activeSection === "specifications" ? 'active' : ''}`} data-section="specifications" onClick={b.onNavClick}>
              Specifications
            </a>
          </li>
          <li className="aaryana-nav-item">
            <a href="#terrace" className={`aaryana-nav-link ${b.activeSection === "terrace" ? 'active' : ''}`} data-section="terrace" onClick={b.onNavClick}>
              {"Terrace & Penthouse"}
            </a>
          </li>
          <li className="aaryana-nav-item">
            <a href="#floor-plans" className={`aaryana-nav-link ${b.activeSection === "floor-plans" ? 'active' : ''}`} data-section="floor-plans" onClick={b.onNavClick}>
              Floor Plans
            </a>
          </li>
          <li className="aaryana-nav-item">
            <a href="#contact" className={`aaryana-nav-link ${b.activeSection === "contact" ? 'active' : ''}`} data-section="contact" onClick={b.onNavClick}>
              {"Location & Contact"}
            </a>
          </li>
        </ul>
        <div className="aaryana-sidebar-footer">
          <Link to="/projects#aaryana" className="aaryana-return-btn">
            <span>
              ← Return to Website
            </span>
          </Link>
        </div>
      </aside>
      <header className="aaryana-mobile-bar" id="aaryanaMobileBar">
        <a href="#home" className="aaryana-mobile-brand">
          <div className="aaryana-mobile-brand-emblem">
            <img src="/assets/logo-avenue-aaryana.png" alt="Aaryana Logo" />
          </div>
          <span className="aaryana-mobile-brand-text">
            The Avenue Aaryana
          </span>
        </a>
        {" "}
        <button type="button" className="aaryana-mobile-toggle" id="aaryanaMobileToggle" aria-label="Toggle Navigation Menu" onClick={b.toggleMenu}>
          <span></span>
          {" "}
          <span></span>
          {" "}
          <span></span>
        </button>
      </header>
      <div className={`aaryana-sidebar-backdrop ${b.menuOpen ? 'active' : ''}`} id="aaryanaBackdrop" onClick={b.closeMenu}></div>
      <div className="aaryana-main-wrapper" id="aaryanaMain">
        <section className="aaryana-hero-section" id="home">
          <div className="aaryana-hero-overlay"></div>
          <div className="aaryana-hero-card">
            <p className="aaryana-hero-tagline">
              Modern Luxury... Presenting Another Prestigious Venture
            </p>
            <h1 className="aaryana-hero-title">
              The Avenue Aaryana
            </h1>
            <p className="aaryana-hero-subtitle">
              Exclusive 3 BHK Luxury Apartments
            </p>
            <div className="aaryana-hero-meta-badges">
              <span className="aaryana-meta-badge highlight">
                ✓ 3 BHK Exclusive Flats
              </span>
              {" "}
              <span className="aaryana-meta-badge">
                Karmayogi Nagar • Nashik
              </span>
              {" "}
              <span className="aaryana-meta-badge">
                Near R.D. Circle • Highway
              </span>
              {" "}
              <span className="aaryana-meta-badge">
                MahaRERA: P51600053718
              </span>
            </div>
          </div>
        </section>
        <section className="aaryana-about-section" id="about">
          <div className="aaryana-about-grid">
            <div className="aaryana-about-media">
              <img src="/assets/aaryana-brochure/page_2.png" alt="The Avenue Aaryana Architectural Elevation" />
            </div>
            <div className="aaryana-about-content">
              <span className="aaryana-section-eyebrow">
                Residential Prestige
              </span>
              <h2 className="aaryana-about-heading">
                {"An Epitome of Opulence & Modern Living"}
              </h2>
              <p className="aaryana-about-subheading">
                Premium Edition 3 BHK Class Homes at Karmayogi Nagar
              </p>
              <p className="aaryana-lead-text">
                A residence serves as the canvas for life's most cherished moments, a sanctuary where memories blossom and endure. It evolves into a haven where you nurture invaluable recollections, cultivating a tapestry of experiences to be treasured for a lifetime.
              </p>
              <p className="aaryana-body-text">
                Introducing{" "}
                <strong>
                  The Avenue AARYANA
                </strong>
                , an epitome of opulence — meticulously crafted with precision, employing cutting-edge technology, and featuring intelligently designed spaces. Nestled conveniently along the Mumbai-Agra Highway near R.D. Circle, it offers seamless connectivity and proximity to the city's premier shopping and leisure destinations.
              </p>
              <ul className="aaryana-feature-bullets">
                <li className="aaryana-bullet-item">
                  <span className="aaryana-bullet-icon">
                    ✓
                  </span>
                  {" "}
                  <span>
                    Exclusive 3 BHK Luxury Residences
                  </span>
                </li>
                <li className="aaryana-bullet-item">
                  <span className="aaryana-bullet-icon">
                    ✓
                  </span>
                  {" "}
                  <span>
                    Just 2 Flats Per Floor for Total Privacy
                  </span>
                </li>
                <li className="aaryana-bullet-item">
                  <span className="aaryana-bullet-icon">
                    ✓
                  </span>
                  {" "}
                  <span>
                    {"Dedicated Pooja & Store Rooms in Every Unit"}
                  </span>
                </li>
                <li className="aaryana-bullet-item">
                  <span className="aaryana-bullet-icon">
                    ✓
                  </span>
                  {" "}
                  <span>
                    Expansive Living Room with Sit-out Balcony
                  </span>
                </li>
                <li className="aaryana-bullet-item">
                  <span className="aaryana-bullet-icon">
                    ✓
                  </span>
                  {" "}
                  <span>
                    Master Suites with Private Sun-Decks
                  </span>
                </li>
                <li className="aaryana-bullet-item">
                  <span className="aaryana-bullet-icon">
                    ✓
                  </span>
                  {" "}
                  <span>
                    {"Near R.D. Circle, Highway & City Centre Mall"}
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </section>
        <section className="aaryana-specs-section" id="specifications">
          <div className="aaryana-specs-container">
            <div className="aaryana-section-header">
              <span className="aaryana-section-eyebrow">
                Uncompromising Quality
              </span>
              <h2 className="aaryana-section-title">
                {"Master Specifications & Features"}
              </h2>
              <p className="aaryana-section-subtitle">
                Crafted with high-specification materials, seismic structural integrity, and brand-name fixtures ensuring lasting comfort and luxury.
              </p>
            </div>
            <div className="aaryana-specs-grid">
              <div className="aaryana-spec-card">
                <div className="aaryana-spec-icon-wrap">
                  🏛️
                </div>
                <h3 className="aaryana-spec-title">
                  {"Features & Arrival"}
                </h3>
                <ul className="aaryana-spec-list">
                  <li>
                    {"Well designed luxurious entrance lobby & waiting area"}
                  </li>
                  <li>
                    {"High-speed branded elevator with auto door & S.S. Cabin"}
                  </li>
                  <li>
                    {"Allotted parking with chequered tiles/trimix & paver blocks"}
                  </li>
                  <li>
                    Post box facility in entrance lobby for each apartment
                  </li>
                  <li>
                    Designer name plate on main door
                  </li>
                </ul>
              </div>
              <div className="aaryana-spec-card">
                <div className="aaryana-spec-icon-wrap">
                  🏗️
                </div>
                <h3 className="aaryana-spec-title">
                  {"Structure & Masonry"}
                </h3>
                <ul className="aaryana-spec-list">
                  <li>
                    Seismic resistant RCC frame structure
                  </li>
                  <li>
                    Red bricks masonry (6" outer walls, 4" inner walls)
                  </li>
                  <li>
                    Double coat sand face plaster for external walls
                  </li>
                  <li>
                    Gypsum with baking coat for internal surfaces
                  </li>
                  <li>
                    {"Asian Apex external & Tractor Emulsion internal paints"}
                  </li>
                  <li>
                    {"Municipal water facility & lightning arrester"}
                  </li>
                </ul>
              </div>
              <div className="aaryana-spec-card">
                <div className="aaryana-spec-icon-wrap">
                  ✨
                </div>
                <h3 className="aaryana-spec-title">
                  {"Flooring & Finishes"}
                </h3>
                <ul className="aaryana-spec-list">
                  <li>
                    Large format 800mm x 800mm vitrified tiles with skirting
                  </li>
                  <li>
                    {"Ceramic anti-skid wooden flooring for terraces & sun-decks"}
                  </li>
                  <li>
                    Ceramic glazed tiles for cladding (300mm x 600mm)
                  </li>
                  <li>
                    {"Anti-skid designer tiles for bathrooms & utility areas"}
                  </li>
                </ul>
              </div>
              <div className="aaryana-spec-card">
                <div className="aaryana-spec-icon-wrap">
                  🍳
                </div>
                <h3 className="aaryana-spec-title">
                  {"Kitchen & Utility"}
                </h3>
                <ul className="aaryana-spec-list">
                  <li>
                    Granite top kitchen platform with S.S. Sink
                  </li>
                  <li>
                    Ceramic tile dado up to lintel level above platform
                  </li>
                  <li>
                    Provision for fixing modern water purifier
                  </li>
                  <li>
                    {"Separate utility area with water inlet & drainage"}
                  </li>
                </ul>
              </div>
              <div className="aaryana-spec-card">
                <div className="aaryana-spec-icon-wrap">
                  🚿
                </div>
                <h3 className="aaryana-spec-title">
                  {"Bathrooms & CP Fittings"}
                </h3>
                <ul className="aaryana-spec-list">
                  <li>
                    Ceramic tile dado up to lintel level in all bathrooms
                  </li>
                  <li>
                    Marble / Granite stone fascia for door openings
                  </li>
                  <li>
                    Wash basins with marble / granite counter or pedestal
                  </li>
                  <li>
                    Grohe / Jaquar / Kohler or equivalent CP fittings
                  </li>
                  <li>
                    Concealed flush tank with wall hung W.C.'s
                  </li>
                </ul>
              </div>
              <div className="aaryana-spec-card">
                <div className="aaryana-spec-icon-wrap">
                  ⚡
                </div>
                <h3 className="aaryana-spec-title">
                  Electrification
                </h3>
                <ul className="aaryana-spec-list">
                  <li>
                    Concealed fire resistant Polycab / Finolex copper wiring
                  </li>
                  <li>
                    Ample light points with Legrand or equivalent modular switches
                  </li>
                  <li>
                    {"TV & telephone points in living and master bedroom"}
                  </li>
                  <li>
                    Geyser points provided in all bathrooms
                  </li>
                  <li>
                    Power backup for elevator and common campus lighting
                  </li>
                </ul>
              </div>
              <div className="aaryana-spec-card">
                <div className="aaryana-spec-icon-wrap">
                  🚪
                </div>
                <h3 className="aaryana-spec-title">
                  {"Doors & Windows"}
                </h3>
                <ul className="aaryana-spec-list">
                  <li>
                    Designer main door with Europa safety lock
                  </li>
                  <li>
                    {"Bedroom door frames & shutters in plywood with laminate"}
                  </li>
                  <li>
                    All bedrooms with premium quality cylindrical locks
                  </li>
                  <li>
                    Three-track anodized aluminium sliding windows
                  </li>
                  <li>
                    Fitted with insect net and architectural safety grill
                  </li>
                </ul>
              </div>
              <div className="aaryana-spec-card">
                <div className="aaryana-spec-icon-wrap">
                  🛡️
                </div>
                <h3 className="aaryana-spec-title">
                  {"3-Tier Security & Safety"}
                </h3>
                <ul className="aaryana-spec-list">
                  <li>
                    {"Round-the-clock 24x7 security personnel & cabin"}
                  </li>
                  <li>
                    {"CCTV surveillance to common areas & entry gate"}
                  </li>
                  <li>
                    Video door phone installed in every residence
                  </li>
                  <li>
                    Robust compound wall with secured entry/exit gates
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
        <section className="aaryana-terrace-section" id="terrace">
          <div className="aaryana-terrace-container">
            <div className="aaryana-terrace-showcase">
              <div className="aaryana-terrace-media" onClick={(event) => { openModal('/assets/aaryana-brochure/page_7.png', 'The Avenue Aaryana • Rooftop Terrace & Penthouse Plan') }} title="Click to view Full-Screen Terrace Plan">
                <img src="/assets/aaryana-brochure/page_7.png" alt="The Avenue Aaryana Terrace Plan" />
                <div className="aaryana-terrace-badge">
                  Click to Enlarge Terrace Plan
                </div>
              </div>
              <div className="aaryana-terrace-info">
                <span className="aaryana-section-eyebrow">
                  Elevated Living
                </span>
                <h2>
                  {"Sky-Deck Terrace & Penthouse Lounge"}
                </h2>
                <p>
                  Experience high-altitude tranquility right above your home. The Avenue Aaryana features an expansive common terrace for stargazing and community gatherings, alongside an exclusive private penthouse terrace for Flat 601 with curved amphitheater seating, lush architectural planters, and landscape courts.
                </p>
                <p>
                  Direct elevator connectivity brings you smoothly to the rooftop floor, offering majestic views over Karmayogi Nagar and Nashik's verdant surroundings.
                </p>
                <div className="aaryana-terrace-stats">
                  <div className="aaryana-stat-box">
                    <div className="aaryana-stat-num">
                      Landscape Court
                    </div>
                    <div className="aaryana-stat-label">
                      5'2" x 10'7" Green Zone
                    </div>
                  </div>
                  <div className="aaryana-stat-box">
                    <div className="aaryana-stat-num">
                      Penthouse Room
                    </div>
                    <div className="aaryana-stat-label">
                      12'3" x 19'2" Sky Lounge
                    </div>
                  </div>
                  <div className="aaryana-stat-box">
                    <div className="aaryana-stat-num">
                      Flat 601 Deck
                    </div>
                    <div className="aaryana-stat-label">
                      Exclusive Private Terrace
                    </div>
                  </div>
                  <div className="aaryana-stat-box">
                    <div className="aaryana-stat-num">
                      Common Terrace
                    </div>
                    <div className="aaryana-stat-label">
                      Panoramic Horizon Views
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="aaryana-plans-section" id="floor-plans">
          <div className="aaryana-plans-container">
            <div className="aaryana-section-header">
              <span className="aaryana-section-eyebrow">
                Architectural Blueprints
              </span>
              <h2 className="aaryana-section-title">
                {"Floor Plans & 3D Isometric Layouts"}
              </h2>
              <p className="aaryana-section-subtitle">
                Inspect authentic brochure floor layouts for Ground Floor Parking, 1st to 6th Floor 3 BHK Residences, and the 3D Isometric spatial model.
              </p>
            </div>
            <div className="aaryana-plans-grid">
              <div className="aaryana-plan-card" onClick={(event) => { openModal('/assets/aaryana-brochure/page_4.png', 'The Avenue Aaryana • Ground Floor & Parking Plan') }} style={{ ...(b.planFilter === 'all' || b.planFilter === undefined ? {} : { display: 'none' }) }}>
                <div className="aaryana-plan-media">
                  <img src="/assets/aaryana-brochure/page_4.png" alt="The Avenue Aaryana Ground Floor Plan" />
                  {" "}
                  <span className="aaryana-plan-tag">
                    Ground Level
                  </span>
                </div>
                <div className="aaryana-plan-content">
                  <h3 className="aaryana-plan-title">
                    Ground Floor Plan
                  </h3>
                  <p className="aaryana-plan-sub">
                    09.00M Wide Road • 3.30M Wide Driveway • Covered Parking • 1.40M Lobby • High-Speed Lift
                  </p>
                  <span className="aaryana-plan-zoom-indicator">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="11" cy="11" r="8"></circle>
                      <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                      <line x1="11" y1="8" x2="11" y2="14"></line>
                      <line x1="8" y1="11" x2="14" y2="11"></line>
                    </svg>
                    {" "}
                    <span>
                      Inspect Full-Screen Plan
                    </span>
                  </span>
                </div>
              </div>
              <div className="aaryana-plan-card" onClick={(event) => { openModal('/assets/aaryana-brochure/page_5.png', 'The Avenue Aaryana • 1st, 2nd, 4th, 5th Floor Plan (Flats 101/601 & 102/602)') }} style={{ ...(b.planFilter === 'all' || b.planFilter === undefined ? {} : { display: 'none' }) }}>
                <div className="aaryana-plan-media">
                  <img src="/assets/aaryana-brochure/page_5.png" alt="The Avenue Aaryana 1st, 2nd, 4th, 5th Floor Plan" />
                  {" "}
                  <span className="aaryana-plan-tag">
                    1st, 2nd, 4th, 5th Tiers
                  </span>
                </div>
                <div className="aaryana-plan-content">
                  <h3 className="aaryana-plan-title">
                    Typical 3 BHK Floor Plan
                  </h3>
                  <p className="aaryana-plan-sub">
                    {"2 Units/Floor • Living 14'3\"x15'6\" • Dining & Kitchen 25'11\"x9'6\" • Pooja • Store • Balconies"}
                  </p>
                  <span className="aaryana-plan-zoom-indicator">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="11" cy="11" r="8"></circle>
                      <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                      <line x1="11" y1="8" x2="11" y2="14"></line>
                      <line x1="8" y1="11" x2="14" y2="11"></line>
                    </svg>
                    {" "}
                    <span>
                      Inspect Full-Screen Plan
                    </span>
                  </span>
                </div>
              </div>
              <div className="aaryana-plan-card" onClick={(event) => { openModal('/assets/aaryana-brochure/page_6.png', 'The Avenue Aaryana • 3rd & 6th Floor Plan') }} style={{ ...(b.planFilter === 'all' || b.planFilter === undefined ? {} : { display: 'none' }) }}>
                <div className="aaryana-plan-media">
                  <img src="/assets/aaryana-brochure/page_6.png" alt="The Avenue Aaryana 3rd & 6th Floor Plan" />
                  {" "}
                  <span className="aaryana-plan-tag">
                    {"3rd & 6th Tiers"}
                  </span>
                </div>
                <div className="aaryana-plan-content">
                  <h3 className="aaryana-plan-title">
                    {"3rd & 6th Floor Plan"}
                  </h3>
                  <p className="aaryana-plan-sub">
                    Alternate Balcony Styling • Master Bedroom 13'4"x13'9" • Extended Sun-Decks • 3 En-Suite Baths
                  </p>
                  <span className="aaryana-plan-zoom-indicator">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="11" cy="11" r="8"></circle>
                      <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                      <line x1="11" y1="8" x2="11" y2="14"></line>
                      <line x1="8" y1="11" x2="14" y2="11"></line>
                    </svg>
                    {" "}
                    <span>
                      Inspect Full-Screen Plan
                    </span>
                  </span>
                </div>
              </div>
              <div className="aaryana-plan-card" onClick={(event) => { openModal('/assets/aaryana-brochure/page_8.png', 'The Avenue Aaryana • 3D Isometric Cut-Section View') }} style={{ ...(b.planFilter === 'all' || b.planFilter === undefined ? {} : { display: 'none' }) }}>
                <div className="aaryana-plan-media">
                  <img src="/assets/aaryana-brochure/page_8.png" alt="The Avenue Aaryana 3D Isometric View" />
                  {" "}
                  <span className="aaryana-plan-tag">
                    3D Isometric Model
                  </span>
                </div>
                <div className="aaryana-plan-content">
                  <h3 className="aaryana-plan-title">
                    3D Isometric Residence View
                  </h3>
                  <p className="aaryana-plan-sub">
                    Complete 3D Spatial Visual • Foyer Entry • Living • Dining • Master Suites • Modern Utility
                  </p>
                  <span className="aaryana-plan-zoom-indicator">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="11" cy="11" r="8"></circle>
                      <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                      <line x1="11" y1="8" x2="11" y2="14"></line>
                      <line x1="8" y1="11" x2="14" y2="11"></line>
                    </svg>
                    {" "}
                    <span>
                      Inspect Full-Screen Plan
                    </span>
                  </span>
                </div>
              </div>
            </div>
            <div className="aaryana-download-row">
              <a href="/assets/The Avenue - Aaryana Brochure.pdf" download="The-Avenue-Aaryana-Brochure.pdf" className="aaryana-download-btn" id="aaryanaDownloadBtn" title="Download Official Aaryana Brochure PDF">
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
        <section className="aaryana-contact-section" id="contact">
          <div className="aaryana-contact-container">
            <div className="aaryana-contact-grid">
              <div className="aaryana-contact-info-col">
                <h3>
                  Address
                </h3>
                <div className="aaryana-contact-block">
                  <p>
                    <strong>
                      Site Address:
                    </strong>
                  </p>
                  <p>
                    Karmayogi Nagar, Near R.D. Circle, Nashik.
                  </p>
                  <p style={{ marginTop: "14px" }}>
                    <strong>
                      Registered Office:
                    </strong>
                  </p>
                  <p>
                    Shop No 1, The Avenue, Chowk No 1, Behind Prakash Petrol Pump, Govind Nagar, Nashik.
                  </p>
                  <p style={{ marginTop: "14px" }}>
                    <strong>
                      JV Partner:
                    </strong>
                  </p>
                  <p>
                    {"Kunal P. Amrutkar Builders & Developers"}
                  </p>
                </div>
                <h3>
                  Contact
                </h3>
                <div className="aaryana-contact-block">
                  <p>
                    <a href="tel:9373632323" className="aaryana-contact-link">
                      <span>
                        📞 +91 93736 32323
                      </span>
                    </a>
                  </p>
                  <p>
                    <a href="tel:7277995566" className="aaryana-contact-link">
                      <span>
                        📞 +91 72 77 99 55 66
                      </span>
                    </a>
                  </p>
                  <p>
                    <a href="mailto:theavenuensk@gmail.com" className="aaryana-contact-link">
                      <span>
                        ✉️ theavenuensk@gmail.com
                      </span>
                    </a>
                  </p>
                </div>
                <div className="aaryana-rera-badge">
                  MahaRERA Reg. No: P51600053718
                </div>
              </div>
              <div className="aaryana-map-col">
                <div className="aaryana-map-col-header">
                  <span>
                    Site Location • Karmayogi Nagar
                  </span>
                </div>
                <div className="aaryana-map-thumb-wrap" onClick={(event) => { openModal('/assets/aaryana-brochure/page_11.png', 'The Avenue Aaryana • Route Map & Landmark Access') }} title="Click to view full Route Map">
                  <img src="/assets/aaryana-brochure/page_11.png" alt="The Avenue Aaryana Location Map" />
                  {" "}
                  <span className="aaryana-map-thumb-badge">
                    Click to Enlarge Map
                  </span>
                </div>
                <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3749.620251785549!2d73.76632487595772!3d19.982998623249058!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bddeb1e13e0c0a7%3A0x67396a603ad6929f!2sGovind%20Nagar%2C%20Nashik%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="The Avenue Aaryana Site Location Map"></iframe>
              </div>
              <div className="aaryana-form-col">
                <h3>
                  Schedule Site Visit
                </h3>
                <form id="aaryanaInquiryForm" onSubmit={b.onSubmit}>
                  <input type="text" id="aaryanaName" className="aaryana-form-input" placeholder="Your Name" required />
                  {" "}
                  <input type="email" id="aaryanaEmail" className="aaryana-form-input" placeholder="Your Email" required />
                  {" "}
                  <input type="tel" id="aaryanaPhone" className="aaryana-form-input" placeholder="Contact Number" required />
                  <textarea id="aaryanaMessage" className="aaryana-form-textarea" placeholder="Configuration Preference (3 BHK Residence) or Questions" rows="4"></textarea>
                  <button type="submit" className="aaryana-form-submit-btn">
                    Send Inquiry
                  </button>
                  <div id="aaryanaFormFeedback" className="aaryana-form-feedback" style={{ ...(b.feedback.text ? { color: '#4ade80' } : {}) }}>{b.feedback.text}</div>
                </form>
              </div>
            </div>
          </div>
        </section>
      </div>
      <a href="#home" className={`aaryana-back-to-top ${b.backVisible ? 'visible' : ''}`} id="aaryanaBackTop" aria-label="Back to Top">
        <svg viewBox="0 0 24 24">
          <path d="M7.41 15.41L12 10.83l4.59 4.58L18 14l-6-6-6 6z"></path>
        </svg>
      </a>
      <div className={`aaryana-modal ${b.modal.open ? 'open' : ''}`} id="aaryanaModal" onClick={b.onModalBackdropClick}>
        <div className="aaryana-modal-content">
          <button type="button" className="aaryana-modal-close" onClick={(event) => { closeModal() }}>
            ×
          </button>
          {" "}
          <img id="aaryanaModalImg" alt="Full-Screen Plan" className="aaryana-modal-img" src={b.modal.src || undefined} />
          <h3 id="aaryanaModalTitle" className="aaryana-modal-title">{b.modal.title}</h3>
          <div style={{ marginTop: "14px" }}>
            <a id="aaryanaModalDownload" download="" className="aaryana-download-btn" style={{ padding: "10px 22px", fontSize: "0.8rem" }} href={b.modal.src || undefined}>
              Download This Plan
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
