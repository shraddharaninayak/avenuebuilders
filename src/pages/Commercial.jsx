import usePage from '../hooks/usePage';
import useBrochure from '../hooks/useBrochure';
import { Link } from 'react-router-dom';
import css from '../styles/brochure-commercial.css?inline';

export default function Commercial() {
  usePage({ title: "The Avenue Commercial | Digital Brochure | The Avenue Builders & Developers Nashik", description: "Explore The Avenue Commercial: Double-Height Showrooms & Premium Corporate Offices at Chowk No. 1, Govind Nagar, Nashik. Interactive digital brochure featuring authentic floor plans, specifications, grand lobby, and amenities.", bodyClass: "commercial-digital-brochure-page" });
  const b = useBrochure({"initialSection":"home","defaultTitle":"The Avenue Commercial Floor Plan","message":"Your inquiry has been submitted. Our commercial leasing team will contact you shortly.","p":"commercial","sectionSelector":"#commercialMain section","offset":200,"smoothNav":true,"lockBodyOnMenu":false,"spyOnMount":false,"planModal":false,"formKind":"A"});
  const { openModal, closeModal } = b;

  return (
    <>
      <style>{css}</style>
      <aside className={`commercial-sidebar ${b.menuOpen ? 'open' : ''}`} id="commercialSidebar">
        <div className="commercial-sidebar-brand">
          <div className="commercial-emblem-wrap">
            <img src="/assets/logo-avenue-commercial.png" alt="The Avenue Commercial Logo" className="commercial-emblem-img" />
          </div>
          <div className="commercial-brand-title">
            THE AVENUE
          </div>
          <div className="commercial-brand-sub">
            COMMERCIAL • NASHIK
          </div>
        </div>
        <ul className="commercial-nav-list" id="commercialNavList">
          <li className="commercial-nav-item">
            <a href="#home" className={`commercial-nav-link ${b.activeSection === "home" ? 'active' : ''}`} data-section="home" onClick={b.onNavClick}>
              Home
            </a>
          </li>
          <li className="commercial-nav-item">
            <a href="#about" className={`commercial-nav-link ${b.activeSection === "about" ? 'active' : ''}`} data-section="about" onClick={b.onNavClick}>
              About Project
            </a>
          </li>
          <li className="commercial-nav-item">
            <a href="#features" className={`commercial-nav-link ${b.activeSection === "features" ? 'active' : ''}`} data-section="features" onClick={b.onNavClick}>
              Special Features
            </a>
          </li>
          <li className="commercial-nav-item">
            <a href="#lobby" className={`commercial-nav-link ${b.activeSection === "lobby" ? 'active' : ''}`} data-section="lobby" onClick={b.onNavClick}>
              Entrance Lobby
            </a>
          </li>
          <li className="commercial-nav-item">
            <a href="#floor-plans" className={`commercial-nav-link ${b.activeSection === "floor-plans" ? 'active' : ''}`} data-section="floor-plans" onClick={b.onNavClick}>
              Floor Plans
            </a>
          </li>
          <li className="commercial-nav-item">
            <a href="#contact" className={`commercial-nav-link ${b.activeSection === "contact" ? 'active' : ''}`} data-section="contact" onClick={b.onNavClick}>
              {"Location & Contact"}
            </a>
          </li>
        </ul>
        <div className="commercial-sidebar-footer">
          <Link to="/projects#commercial" className="commercial-return-btn">
            <span>
              ← Return to Website
            </span>
          </Link>
        </div>
      </aside>
      <header className="commercial-mobile-bar" id="commercialMobileBar">
        <a href="#home" className="commercial-mobile-brand">
          <div className="commercial-mobile-brand-emblem">
            <img src="/assets/logo-avenue-commercial.png" alt="Commercial Logo" />
          </div>
          <span className="commercial-mobile-brand-text">
            The Avenue Commercial
          </span>
        </a>
        {" "}
        <button type="button" className="commercial-mobile-toggle" id="commercialMobileToggle" aria-label="Toggle Navigation Menu" onClick={b.toggleMenu}>
          <span></span>
          {" "}
          <span></span>
          {" "}
          <span></span>
        </button>
      </header>
      <div className={`commercial-sidebar-backdrop ${b.menuOpen ? 'active' : ''}`} id="commercialBackdrop" onClick={b.closeMenu}></div>
      <div className="commercial-main-wrapper" id="commercialMain">
        <section className="commercial-hero-section" id="home">
          <div className="commercial-hero-overlay"></div>
          <div className="commercial-hero-card">
            <p className="commercial-hero-tagline">
              Prime Commercial Destination
            </p>
            <h1 className="commercial-hero-title">
              The Avenue Commercial
            </h1>
            <p className="commercial-hero-subtitle">
              {"Double-Height Showrooms & Premium Business Spaces"}
            </p>
            <div className="commercial-hero-meta-badges">
              <span className="commercial-meta-badge highlight">
                ✓ Ready Possession
              </span>
              {" "}
              <span className="commercial-meta-badge">
                Govind Nagar • Nashik
              </span>
              {" "}
              <span className="commercial-meta-badge">
                {"Corner Plot: 12M & 9M Roads"}
              </span>
              {" "}
              <span className="commercial-meta-badge">
                MahaRERA: P51600022704
              </span>
            </div>
          </div>
        </section>
        <section className="commercial-about-section" id="about">
          <div className="commercial-about-grid">
            <div className="commercial-about-media">
              <img src="/assets/commercial-brochure/page_2.png" alt="The Avenue Commercial Architectural Elevation" />
            </div>
            <div className="commercial-about-content">
              <span className="commercial-section-eyebrow">
                Corporate Eminence
              </span>
              <h2 className="commercial-about-heading">
                The Benchmark of Business Success
              </h2>
              <p className="commercial-about-subheading">
                {"Showrooms & Premium Corporate Workspaces"}
              </p>
              <p className="commercial-lead-text">
                Step into{" "}
                <strong>
                  The Avenue Commercial
                </strong>
                {" "}— a signature corporate destination engineered to grant your enterprise premier prominence and footfall in{" "}
                <strong>
                  Govind Nagar, Nashik
                </strong>
                .
              </p>
              <p className="commercial-body-text">
                Occupying an enviable corner plot with 12.0-meter and proposed 9.0-meter road frontages, this architectural marvel integrates expansive ground-to-first floor double-height showrooms, five upper tiers of column-less corporate offices, multi-level basement parking, and a grand arrival lobby. Every facet is aligned with Vastu principles to foster enterprise growth and prestige.
              </p>
              <ul className="commercial-feature-bullets">
                <li className="commercial-bullet-item">
                  <span className="commercial-bullet-icon">
                    ✓
                  </span>
                  {" "}
                  <span>
                    {"Ground & 1st Floor Showrooms"}
                  </span>
                </li>
                <li className="commercial-bullet-item">
                  <span className="commercial-bullet-icon">
                    ✓
                  </span>
                  {" "}
                  <span>
                    2nd to 6th Floor Offices
                  </span>
                </li>
                <li className="commercial-bullet-item">
                  <span className="commercial-bullet-icon">
                    ✓
                  </span>
                  {" "}
                  <span>
                    Showroom Clear Height: 21 Ft
                  </span>
                </li>
                <li className="commercial-bullet-item">
                  <span className="commercial-bullet-icon">
                    ✓
                  </span>
                  {" "}
                  <span>
                    Office Floor Clear Height: 10 Ft
                  </span>
                </li>
                <li className="commercial-bullet-item">
                  <span className="commercial-bullet-icon">
                    ✓
                  </span>
                  {" "}
                  <span>
                    North-Facing Shops (Vastu Compliant)
                  </span>
                </li>
                <li className="commercial-bullet-item">
                  <span className="commercial-bullet-icon">
                    ✓
                  </span>
                  {" "}
                  <span>
                    {"2 Mins from Mumbai Naka & Highway"}
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </section>
        <section className="commercial-features-section" id="features">
          <div className="commercial-features-container">
            <div className="commercial-section-header">
              <span className="commercial-section-eyebrow">
                Distinction By Design
              </span>
              <h2 className="commercial-section-title">
                {"Special Features & Infrastructure"}
              </h2>
              <p className="commercial-section-subtitle">
                Engineered with high-specification materials, seismic structural integrity, and thoughtful urban conveniences for retail brands and multinational corporations.
              </p>
            </div>
            <div className="commercial-features-grid">
              <div className="commercial-feat-card">
                <div className="commercial-feat-icon-wrap">
                  🏢
                </div>
                <h3 className="commercial-feat-title">
                  21 Ft Showroom Height
                </h3>
                <p className="commercial-feat-desc">
                  Ground-to-first floor double-height showrooms offering panoramic street visibility and high-impact retail branding.
                </p>
              </div>
              <div className="commercial-feat-card">
                <div className="commercial-feat-icon-wrap">
                  📐
                </div>
                <h3 className="commercial-feat-title">
                  Column-Less P.T. Slabs
                </h3>
                <p className="commercial-feat-desc">
                  Each corporate floor features advanced Post-Tensioned slab engineering with zero interior columns for custom office layouts.
                </p>
              </div>
              <div className="commercial-feat-card">
                <div className="commercial-feat-icon-wrap">
                  ⚡
                </div>
                <h3 className="commercial-feat-title">
                  Dual High-Speed Lifts
                </h3>
                <p className="commercial-feat-desc">
                  Two automatic 8-passenger elevators with 24x7 battery backup ensuring prompt, smooth transit between all commercial tiers.
                </p>
              </div>
              <div className="commercial-feat-card">
                <div className="commercial-feat-icon-wrap">
                  🚗
                </div>
                <h3 className="commercial-feat-title">
                  Column-Less Parking
                </h3>
                <p className="commercial-feat-desc">
                  Spacious basement vehicular parking for cars, two-wheelers, and cycles, along with dedicated visitor parking bays.
                </p>
              </div>
              <div className="commercial-feat-card">
                <div className="commercial-feat-icon-wrap">
                  🧭
                </div>
                <h3 className="commercial-feat-title">
                  Vastu-Conceived Layout
                </h3>
                <p className="commercial-feat-desc">
                  North-facing showrooms and East-West oriented offices maximizing positive spatial energy, natural illumination, and airflow.
                </p>
              </div>
              <div className="commercial-feat-card">
                <div className="commercial-feat-icon-wrap">
                  🛡️
                </div>
                <h3 className="commercial-feat-title">
                  {"24x7 Security & CCTV"}
                </h3>
                <p className="commercial-feat-desc">
                  Comprehensive closed-circuit surveillance covering all entrance lobbies, common corridors, and parking ramps.
                </p>
              </div>
              <div className="commercial-feat-card">
                <div className="commercial-feat-icon-wrap">
                  🚪
                </div>
                <h3 className="commercial-feat-title">
                  2.4M Grand Passages
                </h3>
                <p className="commercial-feat-desc">
                  Wide, uninhibited central corridors on each corporate level providing executive ambiance and effortless accessibility.
                </p>
              </div>
              <div className="commercial-feat-card">
                <div className="commercial-feat-icon-wrap">
                  📍
                </div>
                <h3 className="commercial-feat-title">
                  Prime Highway Ingress
                </h3>
                <p className="commercial-feat-desc">
                  Steps from Mumbai-Agra Highway and Prakash Petrol Pump, and only 2 minutes drive from the Mumbai Naka transit hub.
                </p>
              </div>
            </div>
            <div className="commercial-list-banner">
              <div className="commercial-list-banner-header">
                <span>
                  {"Complete Architectural & Operational Features"}
                </span>
                {" "}
                <span style={{ fontSize: "0.82rem", color: "var(--commercial-gold-dark)", textTransform: "uppercase" }}>
                  Official Specifications
                </span>
              </div>
              <ul className="commercial-all-features-columns">
                <li className="commercial-all-feat-item">
                  <span className="bullet">
                    •
                  </span>
                  {" "}
                  <span>
                    Project Designed as per Vastu Shastra
                  </span>
                </li>
                <li className="commercial-all-feat-item">
                  <span className="bullet">
                    •
                  </span>
                  {" "}
                  <span>
                    {"North Facing Ground & Upper Shops"}
                  </span>
                </li>
                <li className="commercial-all-feat-item">
                  <span className="bullet">
                    •
                  </span>
                  {" "}
                  <span>
                    Showroom Clear Height: 21 Ft
                  </span>
                </li>
                <li className="commercial-all-feat-item">
                  <span className="bullet">
                    •
                  </span>
                  {" "}
                  <span>
                    East-West Office Directions for Optimum Light
                  </span>
                </li>
                <li className="commercial-all-feat-item">
                  <span className="bullet">
                    •
                  </span>
                  {" "}
                  <span>
                    Office Floor Clear Height: 10 Ft
                  </span>
                </li>
                <li className="commercial-all-feat-item">
                  <span className="bullet">
                    •
                  </span>
                  {" "}
                  <span>
                    Ground to First Floor Retail Showrooms
                  </span>
                </li>
                <li className="commercial-all-feat-item">
                  <span className="bullet">
                    •
                  </span>
                  {" "}
                  <span>
                    Second to Sixth Floor Corporate Offices
                  </span>
                </li>
                <li className="commercial-all-feat-item">
                  <span className="bullet">
                    •
                  </span>
                  {" "}
                  <span>
                    Each Floor Configured with 8 Independent Offices
                  </span>
                </li>
                <li className="commercial-all-feat-item">
                  <span className="bullet">
                    •
                  </span>
                  {" "}
                  <span>
                    Each Floor Column-Less Post-Tensioned (P.T.) Slab
                  </span>
                </li>
                <li className="commercial-all-feat-item">
                  <span className="bullet">
                    •
                  </span>
                  {" "}
                  <span>
                    Column-Less Multi-Vehicle Basement Parking
                  </span>
                </li>
                <li className="commercial-all-feat-item">
                  <span className="bullet">
                    •
                  </span>
                  {" "}
                  <span>
                    {"Dedicated Parking for Cars, Two-Wheelers & Cycles"}
                  </span>
                </li>
                <li className="commercial-all-feat-item">
                  <span className="bullet">
                    •
                  </span>
                  {" "}
                  <span>
                    Grand Designer Arrival Entrance Lobby
                  </span>
                </li>
                <li className="commercial-all-feat-item">
                  <span className="bullet">
                    •
                  </span>
                  {" "}
                  <span>
                    Round-the-Clock (24x7) Manned Security
                  </span>
                </li>
                <li className="commercial-all-feat-item">
                  <span className="bullet">
                    •
                  </span>
                  {" "}
                  <span>
                    High-Definition CCTV Surveillance to All Common Areas
                  </span>
                </li>
                <li className="commercial-all-feat-item">
                  <span className="bullet">
                    •
                  </span>
                  {" "}
                  <span>
                    Two 8-Passenger Automatic Lifts with 24x7 Battery Backup
                  </span>
                </li>
                <li className="commercial-all-feat-item">
                  <span className="bullet">
                    •
                  </span>
                  {" "}
                  <span>
                    {"Two Common Washrooms (Male & Female) on Each Floor"}
                  </span>
                </li>
                <li className="commercial-all-feat-item">
                  <span className="bullet">
                    •
                  </span>
                  {" "}
                  <span>
                    2.4 Meter Grand Executive Passage on Each Floor
                  </span>
                </li>
                <li className="commercial-all-feat-item">
                  <span className="bullet">
                    •
                  </span>
                  {" "}
                  <span>
                    Dedicated On-Site Visitors' Parking Bays
                  </span>
                </li>
                <li className="commercial-all-feat-item">
                  <span className="bullet">
                    •
                  </span>
                  {" "}
                  <span>
                    Just 2 Minutes Drive from Mumbai Naka Junction
                  </span>
                </li>
                <li className="commercial-all-feat-item">
                  <span className="bullet">
                    •
                  </span>
                  {" "}
                  <span>
                    A Few Steps from Highway Prakash Petrol Pump
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </section>
        <section className="commercial-lobby-section" id="lobby">
          <div className="commercial-lobby-container">
            <div className="commercial-lobby-showcase">
              <div className="commercial-lobby-media" onClick={(event) => { openModal('/assets/commercial-brochure/page_6.png', 'The Avenue Commercial • Grand Entrance Lobby') }} title="Click to view Full-Screen Grand Entrance Lobby">
                <img src="/assets/commercial-brochure/page_6.png" alt="The Avenue Commercial Grand Entrance Lobby" />
                <div className="commercial-lobby-badge">
                  Click to Enlarge Interior Render
                </div>
              </div>
              <div className="commercial-lobby-info">
                <span className="commercial-section-eyebrow">
                  First Impressions
                </span>
                <h2>
                  Grand Entrance Lobby
                </h2>
                <p>
                  Welcome clients, corporate leaders, and visitors into an ambiance of refined sophistication. The Avenue Commercial boasts a soaring double-height reception lobby styled with Italian marble clad accents, an avant-garde geometric chandelier, executive waiting lounge, and dedicated reception desk.
                </p>
                <p>
                  Directly connecting the dual high-speed elevators, staircase core, and ground showroom promenades, this grand foyer immediately establishes your company's corporate standing.
                </p>
                <div className="commercial-lobby-stats">
                  <div className="commercial-stat-box">
                    <div className="commercial-stat-num">
                      Double-Height
                    </div>
                    <div className="commercial-stat-label">
                      Grand Ceiling Volume
                    </div>
                  </div>
                  <div className="commercial-stat-box">
                    <div className="commercial-stat-num">
                      Italian Marble
                    </div>
                    <div className="commercial-stat-label">
                      Architectural Cladding
                    </div>
                  </div>
                  <div className="commercial-stat-box">
                    <div className="commercial-stat-num">
                      2 High-Speed Lifts
                    </div>
                    <div className="commercial-stat-label">
                      24x7 Power Backed
                    </div>
                  </div>
                  <div className="commercial-stat-box">
                    <div className="commercial-stat-num">
                      24x7 Manned
                    </div>
                    <div className="commercial-stat-label">
                      Front Desk Reception
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="commercial-plans-section" id="floor-plans">
          <div className="commercial-plans-container">
            <div className="commercial-section-header">
              <span className="commercial-section-eyebrow">
                Architectural Blueprints
              </span>
              <h2 className="commercial-section-title">
                {"Floor Plans & Space Dimensions"}
              </h2>
              <p className="commercial-section-subtitle">
                Inspect authentic brochure floor layouts for Ground Floor Showrooms, First Floor Retail Suites, and Typical 2nd to 6th Floor Corporate Offices.
              </p>
            </div>
            <div className="commercial-plans-three-cards">
              <div className="commercial-plan-card" onClick={(event) => { openModal('/assets/commercial-brochure/page_3.png', 'The Avenue Commercial • Ground Floor Plan') }} style={{ ...(b.planFilter === 'all' || b.planFilter === undefined ? {} : { display: 'none' }) }}>
                <div className="commercial-plan-media">
                  <img src="/assets/commercial-brochure/page_3.png" alt="The Avenue Commercial Ground Floor Plan" />
                  {" "}
                  <span className="commercial-plan-tag">
                    Ground Tier
                  </span>
                </div>
                <div className="commercial-plan-content">
                  <h3 className="commercial-plan-title">
                    Ground Floor Plan
                  </h3>
                  <p className="commercial-plan-sub">
                    Showrooms 01 to 05 • 21 Ft Double Height • Dual Lifts • 12M Frontage • Ramp 1:8
                  </p>
                  <span className="commercial-plan-zoom-indicator">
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
              <div className="commercial-plan-card" onClick={(event) => { openModal('/assets/commercial-brochure/page_4.png', 'The Avenue Commercial • First Floor Plan') }} style={{ ...(b.planFilter === 'all' || b.planFilter === undefined ? {} : { display: 'none' }) }}>
                <div className="commercial-plan-media">
                  <img src="/assets/commercial-brochure/page_4.png" alt="The Avenue Commercial First Floor Plan" />
                  {" "}
                  <span className="commercial-plan-tag">
                    First Tier
                  </span>
                </div>
                <div className="commercial-plan-content">
                  <h3 className="commercial-plan-title">
                    First Floor Plan
                  </h3>
                  <p className="commercial-plan-sub">
                    {"Showrooms 01 to 07 • Showrooms 06 & 07 with Balconies • Common Washrooms M/F"}
                  </p>
                  <span className="commercial-plan-zoom-indicator">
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
              <div className="commercial-plan-card" onClick={(event) => { openModal('/assets/commercial-brochure/page_5.png', 'The Avenue Commercial • 2nd to 6th Typical Office Floor Plan') }} style={{ ...(b.planFilter === 'all' || b.planFilter === undefined ? {} : { display: 'none' }) }}>
                <div className="commercial-plan-media">
                  <img src="/assets/commercial-brochure/page_5.png" alt="The Avenue Commercial 2nd to 6th Floor Plan" />
                  {" "}
                  <span className="commercial-plan-tag">
                    Office Tiers (2nd-6th)
                  </span>
                </div>
                <div className="commercial-plan-content">
                  <h3 className="commercial-plan-title">
                    2nd to 6th Floor Plan
                  </h3>
                  <p className="commercial-plan-sub">
                    Offices 01 to 08 per Floor • Column-Less P.T. Slabs • Private Balconies • 2.4M Corridors
                  </p>
                  <span className="commercial-plan-zoom-indicator">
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
            <div className="commercial-table-wrap">
              <div className="commercial-table-title">
                {"Area Statements • Showrooms & Corporate Offices"}
              </div>
              <table className="commercial-data-table">
                <thead>
                  <tr>
                    <th>
                      Unit / Office No.
                    </th>
                    <th>
                      Floor Configuration
                    </th>
                    <th>
                      Carpet Area (Sq. Ft.)
                    </th>
                    <th>
                      Salable Area (Sq. Ft.)
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <strong>
                        Showroom 01
                      </strong>
                    </td>
                    <td>
                      {"Ground & 1st Floor (Double Height)"}
                    </td>
                    <td>
                      753.91 Sq. Ft.
                    </td>
                    <td>
                      1257.82 Sq. Ft.
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>
                        Showroom 02
                      </strong>
                    </td>
                    <td>
                      {"Ground & 1st Floor (Double Height)"}
                    </td>
                    <td>
                      701.60 Sq. Ft.
                    </td>
                    <td>
                      1179.35 Sq. Ft.
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>
                        Showroom 03
                      </strong>
                    </td>
                    <td>
                      {"Ground & 1st Floor (Double Height)"}
                    </td>
                    <td>
                      823.12 Sq. Ft.
                    </td>
                    <td>
                      1379.50 Sq. Ft.
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>
                        Showroom 04
                      </strong>
                    </td>
                    <td>
                      {"Ground & 1st Floor (Double Height)"}
                    </td>
                    <td>
                      701.60 Sq. Ft.
                    </td>
                    <td>
                      1179.35 Sq. Ft.
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>
                        Showroom 05
                      </strong>
                    </td>
                    <td>
                      {"Ground & 1st Floor (Double Height)"}
                    </td>
                    <td>
                      701.60 Sq. Ft.
                    </td>
                    <td>
                      1179.35 Sq. Ft.
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>
                        {"Showroom 06 & 07"}
                      </strong>
                    </td>
                    <td>
                      First Floor Level
                    </td>
                    <td>
                      876.51 - 876.62 Sq. Ft.
                    </td>
                    <td>
                      1317.98 - 1318.13 Sq. Ft.
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>
                        {"Offices 1 & 8"}
                      </strong>
                    </td>
                    <td>
                      2nd to 6th Floor Level
                    </td>
                    <td>
                      876.51 - 876.62 Sq. Ft.
                    </td>
                    <td>
                      1317.98 - 1318.13 Sq. Ft.
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>
                        Offices 2, 3, 6, 7
                      </strong>
                    </td>
                    <td>
                      2nd to 6th Floor Level
                    </td>
                    <td>
                      559.18 Sq. Ft.
                    </td>
                    <td>
                      873.73 Sq. Ft.
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>
                        {"Offices 4 & 5"}
                      </strong>
                    </td>
                    <td>
                      2nd to 6th Floor Level
                    </td>
                    <td>
                      542.50 Sq. Ft.
                    </td>
                    <td>
                      850.37 Sq. Ft.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="commercial-download-row">
              <a href="/assets/The Avenue Commercial.pdf" download="The-Avenue-Commercial-Brochure.pdf" className="commercial-download-btn" id="commercialDownloadBtn" title="Download Official Avenue Commercial Brochure PDF">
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
        <section className="commercial-contact-section" id="contact">
          <div className="commercial-contact-container">
            <div className="commercial-contact-grid">
              <div className="commercial-contact-info-col">
                <h3>
                  Address
                </h3>
                <div className="commercial-contact-block">
                  <p>
                    <strong>
                      Site Address:
                    </strong>
                  </p>
                  <p>
                    Chowk No. 1, Besides Vishwas Co. Op. Bank, Behind Prakash Petrol Pump, Govind Nagar, Nashik - 422009.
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
                <div className="commercial-contact-block">
                  <p>
                    <a href="tel:9373632323" className="commercial-contact-link">
                      <span>
                        📞 +91 93736 32323
                      </span>
                    </a>
                  </p>
                  <p>
                    <a href="tel:7277995566" className="commercial-contact-link">
                      <span>
                        📞 +91 72 77 99 55 66
                      </span>
                    </a>
                  </p>
                  <p>
                    <a href="mailto:theavenuensk@gmail.com" className="commercial-contact-link">
                      <span>
                        ✉️ theavenuensk@gmail.com
                      </span>
                    </a>
                  </p>
                </div>
                <div className="commercial-rera-badge">
                  MahaRERA Reg. No: P51600022704
                </div>
              </div>
              <div className="commercial-map-col">
                <div className="commercial-map-col-header">
                  <span>
                    Site Location • Govind Nagar
                  </span>
                </div>
                <div className="commercial-map-thumb-wrap" onClick={(event) => { openModal('/assets/commercial-brochure/page_9.png', 'The Avenue Commercial • Route Map & Landmark Access') }} title="Click to view full Route Map">
                  <img src="/assets/commercial-brochure/page_9.png" alt="The Avenue Commercial Location Map" />
                  {" "}
                  <span className="commercial-map-thumb-badge">
                    Click to Enlarge Map
                  </span>
                </div>
                <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3749.620251785549!2d73.76632487595772!3d19.982998623249058!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bddeb1e13e0c0a7%3A0x67396a603ad6929f!2sGovind%20Nagar%2C%20Nashik%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="The Avenue Commercial Site Location Map"></iframe>
              </div>
              <div className="commercial-form-col">
                <h3>
                  Schedule Commercial Visit
                </h3>
                <form id="commercialInquiryForm" onSubmit={b.onSubmit}>
                  <input type="text" id="commercialName" className="commercial-form-input" placeholder="Your Name or Enterprise" required />
                  {" "}
                  <input type="email" id="commercialEmail" className="commercial-form-input" placeholder="Corporate Email" required />
                  {" "}
                  <input type="tel" id="commercialPhone" className="commercial-form-input" placeholder="Contact Number" required />
                  <textarea id="commercialMessage" className="commercial-form-textarea" placeholder="Space Requirement (Double-Height Showroom / Corporate Office) & Preferred Sq. Ft." rows="4"></textarea>
                  <button type="submit" className="commercial-form-submit-btn">
                    Send Inquiry
                  </button>
                  <div id="commercialFormFeedback" className="commercial-form-feedback" style={{ ...(b.feedback.text ? { color: '#4ade80' } : {}) }}>{b.feedback.text}</div>
                </form>
              </div>
            </div>
          </div>
        </section>
      </div>
      <a href="#home" className={`commercial-back-to-top ${b.backVisible ? 'visible' : ''}`} id="commercialBackTop" aria-label="Back to Top">
        <svg viewBox="0 0 24 24">
          <path d="M7.41 15.41L12 10.83l4.59 4.58L18 14l-6-6-6 6z"></path>
        </svg>
      </a>
      <div className={`commercial-modal ${b.modal.open ? 'open' : ''}`} id="commercialModal" onClick={b.onModalBackdropClick}>
        <div className="commercial-modal-content">
          <button type="button" className="commercial-modal-close" onClick={(event) => { closeModal() }}>
            ×
          </button>
          {" "}
          <img id="commercialModalImg" alt="Full-Screen Plan" className="commercial-modal-img" src={b.modal.src || undefined} />
          <h3 id="commercialModalTitle" className="commercial-modal-title">{b.modal.title}</h3>
          <div style={{ marginTop: "14px" }}>
            <a id="commercialModalDownload" download="" className="commercial-download-btn" style={{ padding: "10px 22px", fontSize: "0.8rem" }} href={b.modal.src || undefined}>
              Download This Plan
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
