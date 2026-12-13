import usePage from '../hooks/usePage';
import useBrochure from '../hooks/useBrochure';
import { Link } from 'react-router-dom';
import css from '../styles/brochure-urbania.css?inline';

export default function Urbania() {
  usePage({ title: "The Avenue Urbania | Digital Brochure | The Avenue Builders & Developers Nashik", description: "Explore The Avenue Urbania: 3 & 4 BHK Luxury Sky Residences across two 20-storey towers featuring Four Tiers of Celebrity-Like Lifestyle, rooftop infinity pool, and open-air sky theatre at Parijat Nagar / Tidke Colony, Nashik. Interactive digital brochure.", bodyClass: "urbania-digital-brochure-page" });
  const b = useBrochure({"initialSection":"home","defaultTitle":"","message":"","p":"urbania","sectionSelector":"section[id]","offset":200,"smoothNav":false,"lockBodyOnMenu":false,"spyOnMount":true,"planModal":true,"formKind":null});
  const { openModal, closeModal } = b;

  return (
    <>
      <style>{css}</style>
      <aside className={`urbania-sidebar ${b.menuOpen ? 'open' : ''}`} id="urbaniaSidebar">
        <div className="urbania-sidebar-brand">
          <div className="urbania-emblem-wrap">
            <img src="/assets/logo-avenue-urbania.png" alt="The Avenue Urbania" className="urbania-emblem-img" />
          </div>
          <span className="urbania-brand-title">
            The Avenue Urbania
          </span>
          {" "}
          <span className="urbania-brand-sub">
            Nex Gen Livin' Experience
          </span>
        </div>
        <ul className="urbania-nav-list" id="urbaniaNavList">
          <li className="urbania-nav-item">
            <a href="#home" className={`urbania-nav-link ${b.activeSection === "home" ? 'active' : ''}`} onClick={b.onNavClick}>
              Home
            </a>
          </li>
          <li className="urbania-nav-item">
            <a href="#about" className={`urbania-nav-link ${b.activeSection === "about" ? 'active' : ''}`} onClick={b.onNavClick}>
              Four Tiers of Living
            </a>
          </li>
          <li className="urbania-nav-item">
            <a href="#amenities" className={`urbania-nav-link ${b.activeSection === "amenities" ? 'active' : ''}`} onClick={b.onNavClick}>
              {"Amenities & Sky Deck"}
            </a>
          </li>
          <li className="urbania-nav-item">
            <a href="#floor-plans" className={`urbania-nav-link ${b.activeSection === "floor-plans" ? 'active' : ''}`} onClick={b.onNavClick}>
              Floor Plans
            </a>
          </li>
          <li className="urbania-nav-item">
            <a href="#specifications" className={`urbania-nav-link ${b.activeSection === "specifications" ? 'active' : ''}`} onClick={b.onNavClick}>
              Specifications
            </a>
          </li>
          <li className="urbania-nav-item">
            <a href="#location" className={`urbania-nav-link ${b.activeSection === "location" ? 'active' : ''}`} onClick={b.onNavClick}>
              {"Location & Map"}
            </a>
          </li>
          <li className="urbania-nav-item">
            <a href="#contact" className={`urbania-nav-link ${b.activeSection === "contact" ? 'active' : ''}`} onClick={b.onNavClick}>
              {"Download & Contact"}
            </a>
          </li>
        </ul>
        <div className="urbania-sidebar-footer">
          <Link to="/projects#urbania" className="urbania-return-btn" title="Back to All Projects">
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
      <div className="urbania-mobile-bar" id="urbaniaMobileBar">
        <a href="#home" className="urbania-mobile-logo">
          <img src="/assets/logo-avenue-urbania.png" alt="The Avenue Urbania" />
          {" "}
          <span className="urbania-mobile-logo-text">
            The Avenue Urbania
          </span>
        </a>
        {" "}
        <button className="urbania-menu-toggle" id="urbaniaMenuToggle" aria-label="Toggle Navigation Menu" onClick={b.toggleMenu}>
          <span></span>
          {" "}
          <span></span>
          {" "}
          <span></span>
        </button>
      </div>
      <div className={`urbania-overlay ${b.menuOpen ? 'open' : ''}`} id="urbaniaOverlay" onClick={b.closeMenu}></div>
      <main className="urbania-content-wrapper">
        <section className="urbania-hero-section" id="home">
          <div className="urbania-hero-bg"></div>
          <div className="urbania-hero-overlay"></div>
          <div className="urbania-hero-content">
            <span className="urbania-eyebrow">
              {"JV Venture of Avenue & Fortune • Parijat Nagar"}
            </span>
            <h1 className="urbania-hero-title">
              The Avenue Urbania
            </h1>
            <p className="urbania-hero-tagline">
              {"3 & 4 BHK Nex Gen Urban Living"}
            </p>
            <p className="urbania-hero-desc">
              A revolution in high-end sky living engineered across{" "}
              <strong>
                Four Tiers of Celebrity-Like Lifestyle
              </strong>
              . Featuring two iconic 20-storey towers, only 72 exclusive residences, private elevator foyers, a rooftop infinity pool, and open-air sky theatre at prime Tidke Colony Rd, Parijat Nagar.
            </p>
            <div className="urbania-hero-badges">
              <span className="urbania-badge-pill">
                2 Sky Towers • 20 Storeys
              </span>
              {" "}
              <span className="urbania-badge-pill">
                72 Luxurious Residences
              </span>
              {" "}
              <span className="urbania-badge-pill">
                Only 2 Apts Per Floor
              </span>
              {" "}
              <span className="urbania-badge-pill">
                Four Tiers of Living
              </span>
              {" "}
              <span className="urbania-badge-pill">
                Rooftop Infinity Pool
              </span>
            </div>
            <div className="urbania-hero-actions">
              <a href="#floor-plans" className="urbania-cta-btn urbania-cta-primary">
                Explore Floor Plans{" "}
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14M12 5l7 7-7 7"></path>
                </svg>
              </a>
              {" "}
              <a href="#contact" className="urbania-cta-btn urbania-cta-secondary">
                Download Official Brochure{" "}
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3"></path>
                </svg>
              </a>
            </div>
          </div>
          <div className="urbania-hero-stats">
            <div className="urbania-stat-item">
              <span className="urbania-stat-num">
                20 STOREYS
              </span>
              {" "}
              <span className="urbania-stat-label">
                2 Sky-Scaling Towers
              </span>
            </div>
            <div className="urbania-stat-item">
              <span className="urbania-stat-num">
                72 HOMES
              </span>
              {" "}
              <span className="urbania-stat-label">
                2 Residences Per Floor
              </span>
            </div>
            <div className="urbania-stat-item">
              <span className="urbania-stat-num">
                4 TIERS
              </span>
              {" "}
              <span className="urbania-stat-label">
                Celebrity-Like Lifestyle
              </span>
            </div>
            <div className="urbania-stat-item">
              <span className="urbania-stat-num">
                10'6" FT.
              </span>
              {" "}
              <span className="urbania-stat-label">
                Floor-to-Floor Height
              </span>
            </div>
          </div>
        </section>
        <section className="urbania-section urbania-about-section" id="about">
          <div className="urbania-section-header">
            <span className="urbania-eyebrow">
              Architectural Vision
            </span>
            <h2 className="urbania-title">
              Four Tiers of Celebrity-Like Lifestyle
            </h2>
            <p className="urbania-subheading">
              {"Urbania 3 & 4 BHK residences are created for those who never compromise. A revolution in high-end living taking your 'joy of living' quotient to unprecedented heights."}
            </p>
          </div>
          <div className="urbania-about-grid">
            <div className="urbania-about-text">
              <p>
                A joint venture of{" "}
                <strong>
                  {"The Avenue Builders & Developers"}
                </strong>
                {" "}and{" "}
                <strong>
                  Fortune
                </strong>
                , Urbania introduces a distinctive multi-tiered lifestyle philosophy designed to offer dedicated spaces for private living, community wellness, social recreation, and rooftop relaxation.
              </p>
              <div className="urbania-about-quote-box">
                “An elite abode that reflects the best of you. Let the fortune smile where you reside.”
              </div>
              <p>
                Each tower rises 20 storeys into the Nashik skyline with expansive architectural balconies, sleek glass curtain elevator cores, and grand entrance monuments. Offering 3 and 4 BHK sky residences as well as palatial 5 and 6 BHK full-floor penthouses, Urbania provides complete acoustic privacy with just two apartments per floor.
              </p>
              <p>
                Residents enjoy private elevator foyers, dedicated stilt and podium car parking, automated video door phones, and 24x7 gated security across the entire landscaped campus.
              </p>
            </div>
            <div className="urbania-about-media-card">
              <img src="/assets/urbania-brochure/urbania-entrance-gate.jpg" alt="The Avenue Urbania Grand Entrance Gate" />
              <div className="urbania-media-caption">
                <h4>
                  Grand Entrance Monument
                </h4>
                <p>
                  Sculptural Urbania archway, palm avenue, security cabin, and gated driveway
                </p>
              </div>
            </div>
          </div>
          <div className="urbania-tiers-container">
            <div className="urbania-tiers-header">
              <span className="urbania-eyebrow" style={{ marginBottom: "8px" }}>
                Holistic Architecture
              </span>
              <h3 style={{ fontFamily: "'Cinzel', serif", fontSize: "1.8rem", color: "var(--urbania-brand)" }}>
                Engineered Across Four Distinguished Realms
              </h3>
            </div>
            <div className="urbania-tiers-grid">
              <div className="urbania-tier-card">
                <span className="urbania-tier-pill">
                  Tier I
                </span>
                <h4 className="urbania-tier-title">
                  Residences Realm
                </h4>
                <ul className="urbania-tier-list">
                  <li>
                    {"3 & 4 BHK sky lifestyle residences"}
                  </li>
                  <li>
                    72 exclusive luxury homes
                  </li>
                  <li>
                    Per floor only 2 apartments
                  </li>
                  <li>
                    2 sky-scaling towers of 20 storeys
                  </li>
                  <li>
                    Generous 10'6" floor-to-floor height
                  </li>
                  <li>
                    {"5 & 6 BHK full-floor combined options"}
                  </li>
                </ul>
              </div>
              <div className="urbania-tier-card">
                <span className="urbania-tier-pill">
                  Tier II
                </span>
                <h4 className="urbania-tier-title">
                  Ground Community
                </h4>
                <ul className="urbania-tier-list">
                  <li>
                    Designer landscaped garden
                  </li>
                  <li>
                    Children park with rubberised safety floor
                  </li>
                  <li>
                    {"Senior citizens court & benches"}
                  </li>
                  <li>
                    Aroma therapy pocket garden
                  </li>
                  <li>
                    Tranquil temple pavilion
                  </li>
                  <li>
                    Grand double-height entrance foyer
                  </li>
                </ul>
              </div>
              <div className="urbania-tier-card">
                <span className="urbania-tier-pill">
                  Tier III
                </span>
                <h4 className="urbania-tier-title">
                  {"Recreation & Sports"}
                </h4>
                <ul className="urbania-tier-list">
                  <li>
                    Fully-equipped indoor gym
                  </li>
                  <li>
                    {"Sky jogging & walking track"}
                  </li>
                  <li>
                    Multipurpose community banquet hall
                  </li>
                  <li>
                    Indoor games arena (Snooker, Dart)
                  </li>
                  <li>
                    Outdoor sports court (Basketball)
                  </li>
                  <li>
                    {"Lounge seating & viewing decks"}
                  </li>
                </ul>
              </div>
              <div className="urbania-tier-card">
                <span className="urbania-tier-pill">
                  Tier IV
                </span>
                <h4 className="urbania-tier-title">
                  Terrace Sky Realm
                </h4>
                <ul className="urbania-tier-list">
                  <li>
                    {"Spectacular infinity pool for adults & kids"}
                  </li>
                  <li>
                    Open-air theatre with sky projection
                  </li>
                  <li>
                    {"Spacious yoga & aerobics lawn"}
                  </li>
                  <li>
                    Green carpet sky walkway
                  </li>
                  <li>
                    Acupressure reflexology path
                  </li>
                  <li>
                    {"Sunken pool deck & star-gazing lounge"}
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
        <section className="urbania-section urbania-amenities-section" id="amenities">
          <div className="milestone-section-header">
            <span className="urbania-eyebrow">
              Curated Living
            </span>
            <h2 className="urbania-title">
              When the Sky is a Home to Amenities
            </h2>
            <p className="urbania-subheading">
              Life becomes an enchanting fairy tale as gorgeous podium and terrace amenities wrap you in world-class opulence. What an extraordinary way to live!
            </p>
          </div>
          <div className="urbania-gallery-grid">
            <div className="urbania-gallery-card">
              <img src="/assets/urbania-brochure/urbania-infinity-pool-theatre.jpg" alt="Rooftop Infinity Swimming Pool & Sky Theatre" />
              <div className="urbania-gallery-overlay">
                <span className="urbania-gallery-tag">
                  Tier IV • Sky Deck
                </span>
                <h4 className="urbania-gallery-title">
                  Rooftop Infinity Pool
                </h4>
              </div>
            </div>
            <div className="urbania-gallery-card">
              <img src="/assets/urbania-brochure/urbania-sky-carpet.jpg" alt="Sky Green Carpet Walkway" />
              <div className="urbania-gallery-overlay">
                <span className="urbania-gallery-tag">
                  Tier IV • Sky Promenade
                </span>
                <h4 className="urbania-gallery-title">
                  Sky Green Carpet
                </h4>
              </div>
            </div>
            <div className="urbania-gallery-card">
              <img src="/assets/urbania-brochure/urbania-gym-recreation.jpg" alt="Indoor Gym & Club" />
              <div className="urbania-gallery-overlay">
                <span className="urbania-gallery-tag">
                  Tier III • Wellness
                </span>
                <h4 className="urbania-gallery-title">
                  {"Indoor Gym & Games"}
                </h4>
              </div>
            </div>
            <div className="urbania-gallery-card">
              <img src="/assets/urbania-brochure/urbania-lobby.jpg" alt="Grand Entrance Reception Lobby" />
              <div className="urbania-gallery-overlay">
                <span className="urbania-gallery-tag">
                  Arrival Realm
                </span>
                <h4 className="urbania-gallery-title">
                  Plush Reception Lounge
                </h4>
              </div>
            </div>
            <div className="urbania-gallery-card">
              <img src="/assets/urbania-brochure/urbania-ground-amenities.jpg" alt="Ground Landscaped Garden & Temple" />
              <div className="urbania-gallery-overlay">
                <span className="urbania-gallery-tag">
                  Tier II • Ground Realm
                </span>
                <h4 className="urbania-gallery-title">
                  {"Temple & Sports Court"}
                </h4>
              </div>
            </div>
            <div className="urbania-gallery-card">
              <img src="/assets/urbania-brochure/urbania-aerial-tower.jpg" alt="Tower Skyline Aerial Perspective" />
              <div className="urbania-gallery-overlay">
                <span className="urbania-gallery-tag">
                  Master Architecture
                </span>
                <h4 className="urbania-gallery-title">
                  20-Storey Sky Towers
                </h4>
              </div>
            </div>
          </div>
          <div className="urbania-highlight-banner">
            <div className="urbania-hb-left">
              <h3>
                {"Unmatched Volumetric & Spatial Luxury"}
              </h3>
              <p>
                Featuring 10'6" slab-to-slab floor heights, wide continuous balconies with glass railings, landscaped sky decks, and high-speed elevators opening into exclusive two-apartment lobbies.
              </p>
            </div>
            <div className="urbania-hb-right">
              <div className="urbania-hb-pill">
                <span className="urbania-hb-pill-num">
                  20
                </span>
                {" "}
                <span className="urbania-hb-pill-label">
                  Storeys High
                </span>
              </div>
              <div className="urbania-hb-pill">
                <span className="urbania-hb-pill-num">
                  72
                </span>
                {" "}
                <span className="urbania-hb-pill-label">
                  Residences Only
                </span>
              </div>
              <div className="urbania-hb-pill">
                <span className="urbania-hb-pill-num">
                  2
                </span>
                {" "}
                <span className="urbania-hb-pill-label">
                  Apts Per Floor
                </span>
              </div>
              <div className="urbania-hb-pill">
                <span className="urbania-hb-pill-num">
                  100%
                </span>
                {" "}
                <span className="urbania-hb-pill-label">
                  {"Corner Light & Air"}
                </span>
              </div>
            </div>
          </div>
        </section>
        <section className="urbania-section urbania-plans-section" id="floor-plans">
          <div className="urbania-section-header">
            <span className="urbania-eyebrow">
              Architectural Layouts
            </span>
            <h2 className="urbania-title">
              {"Master Floor & Unit Plans"}
            </h2>
            <p className="urbania-subheading">
              {"Explore the authentic floor layouts for Ground & Podium parking, 3 & 4 BHK typical residences, 5 & 6 BHK palatial penthouses, and recreational sky terraces."}
            </p>
          </div>
          <div className="urbania-plan-tabs" id="urbaniaPlanTabs">
            <button className={`urbania-tab-btn ${b.planFilter === "all" ? 'active' : ''}`} data-plan="all" onClick={() => b.setPlanFilter("all")}>
              All Plans
            </button>
            {" "}
            <button className={`urbania-tab-btn ${b.planFilter === "residence" ? 'active' : ''}`} data-plan="residence" onClick={() => b.setPlanFilter("residence")}>
              {"3 & 4 BHK Units"}
            </button>
            {" "}
            <button className={`urbania-tab-btn ${b.planFilter === "penthouse" ? 'active' : ''}`} data-plan="penthouse" onClick={() => b.setPlanFilter("penthouse")}>
              {"5 & 6 BHK Penthouses"}
            </button>
            {" "}
            <button className={`urbania-tab-btn ${b.planFilter === "podium" ? 'active' : ''}`} data-plan="podium" onClick={() => b.setPlanFilter("podium")}>
              {"Ground & Podium"}
            </button>
            {" "}
            <button className={`urbania-tab-btn ${b.planFilter === "terrace" ? 'active' : ''}`} data-plan="terrace" onClick={() => b.setPlanFilter("terrace")}>
              {"Recreation & Terraces"}
            </button>
          </div>
          <div className="urbania-plans-grid" id="urbaniaPlansGrid">
            <div className="urbania-plan-card" data-category="residence" style={{ ...(b.planFilter === 'all' || b.planFilter === "residence" ? {} : { display: 'none' }) }}>
              <div className="urbania-plan-img-wrap" style={{ ...({ cursor: 'pointer' }) }} onClick={b.onPlanImageClick}>
                <img src="/assets/urbania-brochure/plan-4bhk-tower-a.jpg" alt="4 BHK Unit Plan Tower A" />
              </div>
              <div className="urbania-plan-details">
                <div>
                  <h3 className="urbania-plan-title">
                    4 BHK Unit Plan (Tower A)
                  </h3>
                  <p className="urbania-plan-desc">
                    {"Expansive 4 BHK layout offering Type 1 & Type 2 configurations with wide living and dining salons, private sit-out balconies, master bedrooms with walk-in wardrobes, dedicated puja mandir, island kitchen, store room, and servant utility."}
                  </p>
                  <div className="urbania-plan-specs">
                    <div className="urbania-spec-col">
                      <span className="urbania-spec-k">
                        Configuration
                      </span>
                      {" "}
                      <span className="urbania-spec-v">
                        4 BHK Luxury Sky Home
                      </span>
                    </div>
                    <div className="urbania-spec-col">
                      <span className="urbania-spec-k">
                        Tower
                      </span>
                      {" "}
                      <span className="urbania-spec-v">
                        Tower A (East/West)
                      </span>
                    </div>
                    <div className="urbania-spec-col">
                      <span className="urbania-spec-k">
                        Privacy
                      </span>
                      {" "}
                      <span className="urbania-spec-v">
                        Only 2 Units Per Floor
                      </span>
                    </div>
                    <div className="urbania-spec-col">
                      <span className="urbania-spec-k">
                        Outdoor
                      </span>
                      {" "}
                      <span className="urbania-spec-v">
                        Multiple Sit-out Balconies
                      </span>
                    </div>
                  </div>
                </div>
                <div className="urbania-plan-action">
                  <button className="urbania-enlarge-btn" data-src="/assets/urbania-brochure/plan-4bhk-tower-a.jpg" data-title="4 BHK Unit Plan (Tower A)" onClick={(event) => { event.preventDefault(); b.openModal("/assets/urbania-brochure/plan-4bhk-tower-a.jpg", "4 BHK Unit Plan (Tower A)"); }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"></path>
                    </svg>
                    {" "}Enlarge Plan
                  </button>
                </div>
              </div>
            </div>
            <div className="urbania-plan-card" data-category="residence" style={{ ...(b.planFilter === 'all' || b.planFilter === "residence" ? {} : { display: 'none' }) }}>
              <div className="urbania-plan-img-wrap" style={{ ...({ cursor: 'pointer' }) }} onClick={b.onPlanImageClick}>
                <img src="/assets/urbania-brochure/plan-3bhk-tower-b.jpg" alt="3 BHK Unit Plan Tower B" />
              </div>
              <div className="urbania-plan-details">
                <div>
                  <h3 className="urbania-plan-title">
                    3 BHK Unit Plan (Tower B)
                  </h3>
                  <p className="urbania-plan-desc">
                    {"Thoughtfully engineered 3 BHK layout featuring Type 1 & Type 2 residences with spacious living hall, panoramic balcony, 3 designer bedrooms, pooja space, dry balcony utility, and store room."}
                  </p>
                  <div className="urbania-plan-specs">
                    <div className="urbania-spec-col">
                      <span className="urbania-spec-k">
                        Configuration
                      </span>
                      {" "}
                      <span className="urbania-spec-v">
                        3 BHK Luxury Sky Home
                      </span>
                    </div>
                    <div className="urbania-spec-col">
                      <span className="urbania-spec-k">
                        Tower
                      </span>
                      {" "}
                      <span className="urbania-spec-v">
                        Tower B
                      </span>
                    </div>
                    <div className="urbania-spec-col">
                      <span className="urbania-spec-k">
                        Ventilation
                      </span>
                      {" "}
                      <span className="urbania-spec-v">
                        3-Side Open Natural Air
                      </span>
                    </div>
                    <div className="urbania-spec-col">
                      <span className="urbania-spec-k">
                        Amenities
                      </span>
                      {" "}
                      <span className="urbania-spec-v">
                        Walk-In Wardrobes
                      </span>
                    </div>
                  </div>
                </div>
                <div className="urbania-plan-action">
                  <button className="urbania-enlarge-btn" data-src="/assets/urbania-brochure/plan-3bhk-tower-b.jpg" data-title="3 BHK Unit Plan (Tower B)" onClick={(event) => { event.preventDefault(); b.openModal("/assets/urbania-brochure/plan-3bhk-tower-b.jpg", "3 BHK Unit Plan (Tower B)"); }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"></path>
                    </svg>
                    {" "}Enlarge Plan
                  </button>
                </div>
              </div>
            </div>
            <div className="urbania-plan-card" data-category="penthouse" style={{ ...(b.planFilter === 'all' || b.planFilter === "penthouse" ? {} : { display: 'none' }) }}>
              <div className="urbania-plan-img-wrap" style={{ ...({ cursor: 'pointer' }) }} onClick={b.onPlanImageClick}>
                <img src="/assets/urbania-brochure/plan-5bhk-6bhk-penthouses.jpg" alt="5 & 6 BHK Palatial Combined Penthouses" />
              </div>
              <div className="urbania-plan-details">
                <div>
                  <h3 className="urbania-plan-title">
                    {"5 & 6 BHK Palatial Penthouses"}
                  </h3>
                  <p className="urbania-plan-desc">
                    Full-floor palatial residences occupying an entire tower level. Features grand 60-foot contiguous living and dining salons, dual master suites, private family lounges, home theatre room, multiple wrap-around balconies, and private elevator foyers.
                  </p>
                  <div className="urbania-plan-specs">
                    <div className="urbania-spec-col">
                      <span className="urbania-spec-k">
                        Floor Span
                      </span>
                      {" "}
                      <span className="urbania-spec-v">
                        1 Full Floor • 1 Family
                      </span>
                    </div>
                    <div className="urbania-spec-col">
                      <span className="urbania-spec-k">
                        Configuration
                      </span>
                      {" "}
                      <span className="urbania-spec-v">
                        {"5 & 6 BHK Royal Penthouse"}
                      </span>
                    </div>
                    <div className="urbania-spec-col">
                      <span className="urbania-spec-k">
                        Balconies
                      </span>
                      {" "}
                      <span className="urbania-spec-v">
                        Full-Length Wrap-Around
                      </span>
                    </div>
                    <div className="urbania-spec-col">
                      <span className="urbania-spec-k">
                        Elevators
                      </span>
                      {" "}
                      <span className="urbania-spec-v">
                        Direct Private Foyer
                      </span>
                    </div>
                  </div>
                </div>
                <div className="urbania-plan-action">
                  <button className="urbania-enlarge-btn" data-src="/assets/urbania-brochure/plan-5bhk-6bhk-penthouses.jpg" data-title="5 & 6 BHK Palatial Penthouses" onClick={(event) => { event.preventDefault(); b.openModal("/assets/urbania-brochure/plan-5bhk-6bhk-penthouses.jpg", "5 & 6 BHK Palatial Penthouses"); }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"></path>
                    </svg>
                    {" "}Enlarge Plan
                  </button>
                </div>
              </div>
            </div>
            <div className="urbania-plan-card" data-category="residence" style={{ ...(b.planFilter === 'all' || b.planFilter === "residence" ? {} : { display: 'none' }) }}>
              <div className="urbania-plan-img-wrap" style={{ ...({ cursor: 'pointer' }) }} onClick={b.onPlanImageClick}>
                <img src="/assets/urbania-brochure/plan-typical-floors.jpg" alt="Typical Floor Plan 2nd to 18th Floor" />
              </div>
              <div className="urbania-plan-details">
                <div>
                  <h3 className="urbania-plan-title">
                    Typical Floor Plan (2nd - 18th)
                  </h3>
                  <p className="urbania-plan-desc">
                    {"High-rise typical floor master configuration showcasing the dual-tower layout (Tower A & Tower B). Only 2 residences per floor per tower with central elevator lobbies, fire escape stairs, and refuge balconies on select levels."}
                  </p>
                  <div className="urbania-plan-specs">
                    <div className="urbania-spec-col">
                      <span className="urbania-spec-k">
                        Density
                      </span>
                      {" "}
                      <span className="urbania-spec-v">
                        2 Apartments Per Floor
                      </span>
                    </div>
                    <div className="urbania-spec-col">
                      <span className="urbania-spec-k">
                        Towers
                      </span>
                      {" "}
                      <span className="urbania-spec-v">
                        {"Tower A & Tower B"}
                      </span>
                    </div>
                    <div className="urbania-spec-col">
                      <span className="urbania-spec-k">
                        Floors
                      </span>
                      {" "}
                      <span className="urbania-spec-v">
                        2nd to 18th Storey
                      </span>
                    </div>
                    <div className="urbania-spec-col">
                      <span className="urbania-spec-k">
                        Elevators
                      </span>
                      {" "}
                      <span className="urbania-spec-v">
                        Dual High-Speed Glass
                      </span>
                    </div>
                  </div>
                </div>
                <div className="urbania-plan-action">
                  <button className="urbania-enlarge-btn" data-src="/assets/urbania-brochure/plan-typical-floors.jpg" data-title="Typical Floor Plan (2nd to 18th Floor)" onClick={(event) => { event.preventDefault(); b.openModal("/assets/urbania-brochure/plan-typical-floors.jpg", "Typical Floor Plan (2nd to 18th Floor)"); }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"></path>
                    </svg>
                    {" "}Enlarge Plan
                  </button>
                </div>
              </div>
            </div>
            <div className="urbania-plan-card" data-category="podium" style={{ ...(b.planFilter === 'all' || b.planFilter === "podium" ? {} : { display: 'none' }) }}>
              <div className="urbania-plan-img-wrap" style={{ ...({ cursor: 'pointer' }) }} onClick={b.onPlanImageClick}>
                <img src="/assets/urbania-brochure/plan-ground-podium.jpg" alt="Ground & Podium Floor Plan" />
              </div>
              <div className="urbania-plan-details">
                <div>
                  <h3 className="urbania-plan-title">
                    {"Ground & Podium Floor Plan"}
                  </h3>
                  <p className="urbania-plan-desc">
                    Site master plan showcasing the 12.00M wide access road, entrance gate monument, security cabin, double-height reception lobbies, multi-play sports court, temple, landscaped lawn, sand pit, and organized two-tier parking across Ground and Podium.
                  </p>
                  <div className="urbania-plan-specs">
                    <div className="urbania-spec-col">
                      <span className="urbania-spec-k">
                        Road Width
                      </span>
                      {" "}
                      <span className="urbania-spec-v">
                        12.00M Wide Access Road
                      </span>
                    </div>
                    <div className="urbania-spec-col">
                      <span className="urbania-spec-k">
                        Ground Amenities
                      </span>
                      {" "}
                      <span className="urbania-spec-v">
                        Temple, Sports Court, Lawn
                      </span>
                    </div>
                    <div className="urbania-spec-col">
                      <span className="urbania-spec-k">
                        Parking Tiers
                      </span>
                      {" "}
                      <span className="urbania-spec-v">
                        {"Ground & Podium Levels"}
                      </span>
                    </div>
                    <div className="urbania-spec-col">
                      <span className="urbania-spec-k">
                        Security
                      </span>
                      {" "}
                      <span className="urbania-spec-v">
                        {"Gated Cabin & CCTV"}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="urbania-plan-action">
                  <button className="urbania-enlarge-btn" data-src="/assets/urbania-brochure/plan-ground-podium.jpg" data-title="Ground & Podium Floor Plan" onClick={(event) => { event.preventDefault(); b.openModal("/assets/urbania-brochure/plan-ground-podium.jpg", "Ground & Podium Floor Plan"); }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"></path>
                    </svg>
                    {" "}Enlarge Plan
                  </button>
                </div>
              </div>
            </div>
            <div className="urbania-plan-card" data-category="terrace" style={{ ...(b.planFilter === 'all' || b.planFilter === "terrace" ? {} : { display: 'none' }) }}>
              <div className="urbania-plan-img-wrap" style={{ ...({ cursor: 'pointer' }) }} onClick={b.onPlanImageClick}>
                <img src="/assets/urbania-brochure/plan-recreation-terrace.jpg" alt="Recreational & Sky Terrace Floor Plan" />
              </div>
              <div className="urbania-plan-details">
                <div>
                  <h3 className="urbania-plan-title">
                    {"Recreational & Sky Terrace Plans"}
                  </h3>
                  <p className="urbania-plan-desc">
                    Architectural layouts of the Tier III Recreational floor (Indoor gym, jogging track, multipurpose hall, indoor games) and Tier IV Sky Terrace (Spectacular infinity swimming pool, pool deck, open-air theatre, yoga lawn, acupressure pathway, community garden).
                  </p>
                  <div className="urbania-plan-specs">
                    <div className="urbania-spec-col">
                      <span className="urbania-spec-k">
                        Tier III
                      </span>
                      {" "}
                      <span className="urbania-spec-v">
                        Gym, Hall, Jogging Track
                      </span>
                    </div>
                    <div className="urbania-spec-col">
                      <span className="urbania-spec-k">
                        Tier IV
                      </span>
                      {" "}
                      <span className="urbania-spec-v">
                        {"Infinity Pool & Sky Theatre"}
                      </span>
                    </div>
                    <div className="urbania-spec-col">
                      <span className="urbania-spec-k">
                        Sky Green
                      </span>
                      {" "}
                      <span className="urbania-spec-v">
                        {"Yoga & Aerobics Lawn"}
                      </span>
                    </div>
                    <div className="urbania-spec-col">
                      <span className="urbania-spec-k">
                        Panoramic
                      </span>
                      {" "}
                      <span className="urbania-spec-v">
                        360° City Skyline Views
                      </span>
                    </div>
                  </div>
                </div>
                <div className="urbania-plan-action">
                  <button className="urbania-enlarge-btn" data-src="/assets/urbania-brochure/plan-recreation-terrace.jpg" data-title="Recreational & Sky Terrace Floor Plan" onClick={(event) => { event.preventDefault(); b.openModal("/assets/urbania-brochure/plan-recreation-terrace.jpg", "Recreational & Sky Terrace Floor Plan"); }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"></path>
                    </svg>
                    {" "}Enlarge Plan
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="urbania-section urbania-specs-section" id="specifications">
          <div className="urbania-section-header">
            <span className="urbania-eyebrow">
              {"Quality & Craftsmanship"}
            </span>
            <h2 className="urbania-title">
              Technical Specifications
            </h2>
            <p className="urbania-subheading">
              Engineered with uncompromising precision, premium branded fittings, and advanced safety standards in accordance with official brochure documentation.
            </p>
          </div>
          <div className="urbania-specs-grid">
            <div className="urbania-spec-card">
              <h3 className="urbania-spec-title">
                <span className="urbania-spec-bullet"></span>
                {" "}{"Structure & Masonry"}
              </h3>
              <ul className="urbania-spec-list">
                <li>
                  <strong>
                    RCC:
                  </strong>
                  {" "}Robust RCC Earthquake Resistant Frame Structure
                </li>
                <li>
                  <strong>
                    Brick Work:
                  </strong>
                  {" "}Autoclaved Aerated Concrete (AAC) Block Work
                </li>
                <li>
                  <strong>
                    External Plaster:
                  </strong>
                  {" "}Double Coat Sand-Faced Plaster
                </li>
                <li>
                  <strong>
                    Internal Plaster:
                  </strong>
                  {" "}Smooth Gypsum Finish
                </li>
                <li>
                  <strong>
                    Ceilings:
                  </strong>
                  {" "}Generous 10'6" Floor Top to Floor Top Height
                </li>
              </ul>
            </div>
            <div className="urbania-spec-card">
              <h3 className="urbania-spec-title">
                <span className="urbania-spec-bullet"></span>
                {" "}{"Flooring & Finishes"}
              </h3>
              <ul className="urbania-spec-list">
                <li>
                  <strong>
                    {"Living & Bedrooms:"}
                  </strong>
                  {" "}Premium Vitrified Tile Flooring
                </li>
                <li>
                  <strong>
                    Balcony:
                  </strong>
                  {" "}{"Rustic & Anti-Skid Floor Tiles"}
                </li>
                <li>
                  <strong>
                    Wash Area:
                  </strong>
                  {" "}Anti-Skid or Rustic Vitrified Tiles
                </li>
                <li>
                  <strong>
                    Internal Paint:
                  </strong>
                  {" "}Wall Putty Finish with Acrylic Emulsion Paint
                </li>
                <li>
                  <strong>
                    External Paint:
                  </strong>
                  {" "}Weather-resistant Acrylic Exterior Paint
                </li>
              </ul>
            </div>
            <div className="urbania-spec-card">
              <h3 className="urbania-spec-title">
                <span className="urbania-spec-bullet"></span>
                {" "}{"Kitchen & Store"}
              </h3>
              <ul className="urbania-spec-list">
                <li>
                  <strong>
                    Platform:
                  </strong>
                  {" "}Natural Granite / Composite Marble Platform
                </li>
                <li>
                  <strong>
                    Flooring:
                  </strong>
                  {" "}Vitrified Tile Flooring with Island Space
                </li>
                <li>
                  <strong>
                    Dado:
                  </strong>
                  {" "}Premium Designer Ceramic Tiles
                </li>
                <li>
                  <strong>
                    Store Room:
                  </strong>
                  {" "}{"Dedicated Built-In Store & Pantry Area"}
                </li>
                <li>
                  <strong>
                    Wash Area:
                  </strong>
                  {" "}{"Provision for Washing Machine & Utility Sink"}
                </li>
              </ul>
            </div>
            <div className="urbania-spec-card">
              <h3 className="urbania-spec-title">
                <span className="urbania-spec-bullet"></span>
                {" "}{"Doors & Windows"}
              </h3>
              <ul className="urbania-spec-list">
                <li>
                  <strong>
                    Main Door:
                  </strong>
                  {" "}Decorative Both-Side Veneer Designer Main Door
                </li>
                <li>
                  <strong>
                    Internal Doors:
                  </strong>
                  {" "}{"Laminated Internal Doors & Quality Door Frames"}
                </li>
                <li>
                  <strong>
                    Windows:
                  </strong>
                  {" "}High-Quality UPVC / Anodized Aluminium Windows
                </li>
                <li>
                  <strong>
                    Balcony Railings:
                  </strong>
                  {" "}MS / Aluminium / Toughened Safety Glass Railing
                </li>
                <li>
                  <strong>
                    Hardware:
                  </strong>
                  {" "}{"Premium Architectural Locks & Brass Fixtures"}
                </li>
              </ul>
            </div>
            <div className="urbania-spec-card">
              <h3 className="urbania-spec-title">
                <span className="urbania-spec-bullet"></span>
                {" "}{"Bathrooms & Plumbing"}
              </h3>
              <ul className="urbania-spec-list">
                <li>
                  <strong>
                    Dado Tiles:
                  </strong>
                  {" "}Premium Ceramic Tiles up to Lintel Level
                </li>
                <li>
                  <strong>
                    Basins:
                  </strong>
                  {" "}Granite / Composite Marble Countertop Basin
                </li>
                <li>
                  <strong>
                    Sanitary Ware:
                  </strong>
                  {" "}Wall-Hung EWCs (Hindware / Kohler / Toto / Eq.)
                </li>
                <li>
                  <strong>
                    CP Fittings:
                  </strong>
                  {" "}Premium Brass Fixtures (Jaquar Artize / Kohler / Grohe / Eq.)
                </li>
                <li>
                  <strong>
                    Piping:
                  </strong>
                  {" "}Concealed Corrosion-Free CPVC/UPVC Plumbing
                </li>
              </ul>
            </div>
            <div className="urbania-spec-card">
              <h3 className="urbania-spec-title">
                <span className="urbania-spec-bullet"></span>
                {" "}{"Electrification & Safety"}
              </h3>
              <ul className="urbania-spec-list">
                <li>
                  <strong>
                    Power Supply:
                  </strong>
                  {" "}3-Phase Dedicated Electrical Power Connection
                </li>
                <li>
                  <strong>
                    Wiring:
                  </strong>
                  {" "}Concealed ISI-Certified Copper Wiring with Modular Switches
                </li>
                <li>
                  <strong>
                    Distribution:
                  </strong>
                  {" "}MCB Distribution Panel with Earth Leakage Breakers
                </li>
                <li>
                  <strong>
                    Security:
                  </strong>
                  {" "}{"Video Door Phone Linked with Reception & Lobby Access"}
                </li>
                <li>
                  <strong>
                    Surveillance:
                  </strong>
                  {" "}{"Entire Campus & Common Areas Under 24x7 CCTV"}
                </li>
              </ul>
            </div>
          </div>
        </section>
        <section className="urbania-section urbania-location-section" id="location">
          <div className="urbania-section-header">
            <span className="urbania-eyebrow">
              Prestigious Address
            </span>
            <h2 className="urbania-title">
              {"Location & Seamless Connectivity"}
            </h2>
            <p className="urbania-subheading">
              Strategically located at Tidke Colony Rd, Lavate Nagar, Parijat Nagar, Nashik - 422005 — surrounded by the city's finest educational institutes, shopping malls, and healthcare centres.
            </p>
          </div>
          <div className="urbania-location-grid">
            <div>
              <p style={{ fontSize: "1rem", color: "#475569", lineHeight: "1.8" }}>
                The Avenue Urbania enjoys prime location advantages with immediate transit routes to Mumbai Naka, City Centre Mall, and the central business district. Its peaceful yet well-connected residential enclave provides the perfect balance of urban accessibility and tranquil sanctuary.
              </p>
              <div className="urbania-location-features">
                <div className="urbania-loc-item">
                  <h4>
                    Mumbai Naka
                  </h4>
                  <p>
                    5 Minutes drive via major arterial roads for rapid highway connectivity.
                  </p>
                </div>
                <div className="urbania-loc-item">
                  <h4>
                    City Centre Mall
                  </h4>
                  <p>
                    Just 5 Minutes to Nashik's premier retail, dining, and multiplex destination.
                  </p>
                </div>
                <div className="urbania-loc-item">
                  <h4>
                    Wockhardt Hospital
                  </h4>
                  <p>
                    10 Minutes to multi-speciality tertiary healthcare facilities.
                  </p>
                </div>
                <div className="urbania-loc-item">
                  <h4>
                    Fravashi Academy
                  </h4>
                  <p>
                    15 Minutes to reputed international schools and colleges.
                  </p>
                </div>
                <div className="urbania-loc-item">
                  <h4>
                    ABB Circle
                  </h4>
                  <p>
                    20 Minutes to major commercial centers and corporate hubs.
                  </p>
                </div>
                <div className="urbania-loc-item">
                  <h4>
                    Nashik Station
                  </h4>
                  <p>
                    20 Minutes to Nashik Road Railway Junction.
                  </p>
                </div>
              </div>
            </div>
            <div className="urbania-location-card">
              <h3>
                The Avenue Urbania
              </h3>
              <p>
                An elite residential enclave engineered across Four Tiers of Celebrity-Like Lifestyle in prime Parijat Nagar.
              </p>
              <div className="urbania-address-box">
                <span>
                  <strong>
                    Site Address:
                  </strong>
                  {" "}Tidke Colony Rd, Lavate Nagar, Parijat Nagar, Nashik, Maharashtra 422005
                </span>
                {" "}
                <span>
                  <strong>
                    JV Venture:
                  </strong>
                  {" "}{"The Avenue Builders & Developers & Fortune"}
                </span>
                {" "}
                <span>
                  <strong>
                    Direct Helpline:
                  </strong>
                  {" "}
                  <a href="tel:9373632323" style={{ color: "inherit", textDecoration: "none" }}>
                    +91 93736 32323
                  </a>
                  {" "}/{" "}
                  <a href="tel:7277995566" style={{ color: "inherit", textDecoration: "none" }}>
                    +91 72 77 99 55 66
                  </a>
                </span>
                {" "}
                <span>
                  <strong>
                    Official Email:
                  </strong>
                  {" "}theavenuensk@gmail.com
                </span>
              </div>
            </div>
          </div>
        </section>
        <section className="urbania-section urbania-contact-section" id="contact">
          <div className="urbania-section-header">
            <span className="urbania-eyebrow">
              {"Connect & Experience"}
            </span>
            <h2 className="urbania-title">
              Download Official Brochure
            </h2>
            <p className="urbania-subheading">
              Obtain the complete official 19-page The Avenue Urbania brochure document or schedule a private consultation with our sales advisors.
            </p>
          </div>
          <div className="urbania-contact-grid">
            <div className="urbania-contact-info-block">
              <div className="urbania-rera-box">
                <span className="urbania-rera-tag">
                  Prestigious Joint Venture
                </span>
                <div className="urbania-rera-num">
                  {"AVENUE & FORTUNE"}
                </div>
                <div className="urbania-rera-site">
                  Official MahaRERA approved master development
                </div>
              </div>
              <div className="urbania-office-details">
                <p>
                  <strong>
                    Corporate Developers:
                  </strong>
                  {" "}{"The Avenue Builders & Developers & Fortune Group"}
                </p>
                <p>
                  <strong>
                    Site Office:
                  </strong>
                  {" "}Tidke Colony Rd, Lavate Nagar, Parijat Nagar, Nashik — 422005, Maharashtra, India
                </p>
                <p>
                  <a href="tel:9373632323" style={{ color: "var(--urbania-cyan-light)", textDecoration: "none", fontWeight: "700", display: "inline-flex", alignItems: "center", gap: "6px" }}>
                    <span>
                      📞 +91 93736 32323
                    </span>
                  </a>
                </p>
                <p>
                  <a href="tel:7277995566" style={{ color: "var(--urbania-cyan-light)", textDecoration: "none", fontWeight: "700", display: "inline-flex", alignItems: "center", gap: "6px" }}>
                    <span>
                      📞 +91 72 77 99 55 66
                    </span>
                  </a>
                </p>
                <p>
                  <strong>
                    Official Email:
                  </strong>
                  {" "}theavenuensk@gmail.com
                </p>
              </div>
              <div style={{ fontSize: "0.76rem", color: "rgba(255, 255, 255, 0.55)", lineHeight: "1.6" }}>
                <strong>
                  Disclaimer:
                </strong>
                {" "}The developers reserve the right to amend the plans, specifications, and elevations without prior notice. The contents of this digital brochure are purely conceptual and have no legal binding on the developers.
              </div>
            </div>
            <div className="urbania-download-box">
              <div className="urbania-download-icon">
                <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3"></path>
                </svg>
              </div>
              <h3 className="urbania-download-title">
                Official E-Brochure
              </h3>
              <p className="urbania-download-desc">
                {"Download the complete high-resolution 19-page master brochure of The Avenue Urbania including 3 & 4 BHK unit plans, 4 Tiers of living, and rooftop infinity pool specifications in PDF format."}
              </p>
              <a href="/assets/The-Avenue-Urbania-Brochure.pdf" className="urbania-download-btn-main" download="The Avenue Urbania Brochure.pdf">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3"></path>
                </svg>
                {" "}Download Brochure (PDF)
              </a>
            </div>
          </div>
        </section>
      </main>
      <div className={`urbania-modal ${b.modal.open ? 'open' : ''}`} id="urbaniaPlanModal" onClick={b.onModalBackdropClick}>
        <div className="urbania-modal-content">
          <div className="urbania-modal-header">
            <h3 className="urbania-modal-title" id="urbaniaModalTitle">{b.modal.title}</h3>
            <button className="urbania-modal-close" id="urbaniaModalClose" aria-label="Close Lightbox" onClick={b.closeModal}>
              ×
            </button>
          </div>
          <div className="urbania-modal-body">
            <img alt="Enlarged Floor Plan" id="urbaniaModalImg" src={b.modal.src || undefined} />
          </div>
          <div className="urbania-modal-footer">
            <span>
              Use browser zoom or save image for high-resolution inspection
            </span>
            {" "}
            <a className="urbania-modal-download-btn" id="urbaniaModalDownload" href={b.modal.src || undefined} download={b.modal.download}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3"></path>
              </svg>
              {" "}Save Plan Image
            </a>
          </div>
        </div>
      </div>
      <a href="#home" className={`urbania-back-to-top ${b.backVisible ? 'visible' : ''}`} id="urbaniaBackToTop" title="Back to Top">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <path d="M18 15l-6-6-6 6"></path>
        </svg>
      </a>
    </>
  );
}
