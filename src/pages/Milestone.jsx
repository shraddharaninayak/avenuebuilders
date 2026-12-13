import usePage from '../hooks/usePage';
import useBrochure from '../hooks/useBrochure';
import { Link } from 'react-router-dom';
import css from '../styles/brochure-milestone.css?inline';

export default function Milestone() {
  usePage({ title: "The Avenue Milestone | Digital Brochure | The Avenue Builders & Developers Nashik", description: "Explore The Avenue Milestone: Nashik's first-ever 4.5 BHK Prestigious Homes featuring 12.5 ft ceiling heights, 2 iconic high-rise towers, 60 exclusive units, and 50+ unique lifestyle experiences at Karmayogi Nagar, Nashik. Interactive digital brochure.", bodyClass: "milestone-digital-brochure-page" });
  const b = useBrochure({"initialSection":"home","defaultTitle":"","message":"","p":"milestone","sectionSelector":"section[id]","offset":200,"smoothNav":false,"lockBodyOnMenu":false,"spyOnMount":true,"planModal":true,"formKind":null});
  const { openModal, closeModal } = b;

  return (
    <>
      <style>{css}</style>
      <aside className={`milestone-sidebar ${b.menuOpen ? 'open' : ''}`} id="milestoneSidebar">
        <div className="milestone-sidebar-brand">
          <div className="milestone-emblem-wrap">
            <img src="/assets/logo-avenue-milestone.png" alt="The Avenue Milestone" className="milestone-emblem-img" />
          </div>
          <span className="milestone-brand-title">
            The Avenue Milestone
          </span>
          {" "}
          <span className="milestone-brand-sub">
            4.5 BHK Prestigious Homes
          </span>
        </div>
        <ul className="milestone-nav-list" id="milestoneNavList">
          <li className="milestone-nav-item">
            <a href="#home" className={`milestone-nav-link ${b.activeSection === "home" ? 'active' : ''}`} onClick={b.onNavClick}>
              Home
            </a>
          </li>
          <li className="milestone-nav-item">
            <a href="#about" className={`milestone-nav-link ${b.activeSection === "about" ? 'active' : ''}`} onClick={b.onNavClick}>
              About Milestone
            </a>
          </li>
          <li className="milestone-nav-item">
            <a href="#amenities" className={`milestone-nav-link ${b.activeSection === "amenities" ? 'active' : ''}`} onClick={b.onNavClick}>
              50+ Experiences
            </a>
          </li>
          <li className="milestone-nav-item">
            <a href="#floor-plans" className={`milestone-nav-link ${b.activeSection === "floor-plans" ? 'active' : ''}`} onClick={b.onNavClick}>
              Floor Plans
            </a>
          </li>
          <li className="milestone-nav-item">
            <a href="#specifications" className={`milestone-nav-link ${b.activeSection === "specifications" ? 'active' : ''}`} onClick={b.onNavClick}>
              Specifications
            </a>
          </li>
          <li className="milestone-nav-item">
            <a href="#location" className={`milestone-nav-link ${b.activeSection === "location" ? 'active' : ''}`} onClick={b.onNavClick}>
              {"Location & Map"}
            </a>
          </li>
          <li className="milestone-nav-item">
            <a href="#contact" className={`milestone-nav-link ${b.activeSection === "contact" ? 'active' : ''}`} onClick={b.onNavClick}>
              {"Download & Contact"}
            </a>
          </li>
        </ul>
        <div className="milestone-sidebar-footer">
          <Link to="/projects#milestone" className="milestone-return-btn" title="Back to All Projects">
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
      <div className="milestone-mobile-bar" id="milestoneMobileBar">
        <a href="#home" className="milestone-mobile-logo">
          <img src="/assets/logo-avenue-milestone.png" alt="The Avenue Milestone" />
          {" "}
          <span className="milestone-mobile-logo-text">
            The Avenue Milestone
          </span>
        </a>
        {" "}
        <button className="milestone-menu-toggle" id="milestoneMenuToggle" aria-label="Toggle Navigation Menu" onClick={b.toggleMenu}>
          <span></span>
          {" "}
          <span></span>
          {" "}
          <span></span>
        </button>
      </div>
      <div className={`milestone-overlay ${b.menuOpen ? 'open' : ''}`} id="milestoneOverlay" onClick={b.closeMenu}></div>
      <main className="milestone-content-wrapper">
        <section className="milestone-hero-section" id="home">
          <div className="milestone-hero-bg"></div>
          <div className="milestone-hero-overlay"></div>
          <div className="milestone-hero-content">
            <span className="milestone-eyebrow">
              {"The Avenue Builders & Developers • Karmayogi Nagar"}
            </span>
            <h1 className="milestone-hero-title">
              The Avenue Milestone
            </h1>
            <p className="milestone-hero-tagline">
              Nashik's First-Ever 4.5 BHK Prestigious Homes
            </p>
            <p className="milestone-hero-desc">
              Celebrating your achievements with architectural grandeur. Introducing Nashik's premier twin-tower high-rise landmark featuring unprecedented{" "}
              <strong>
                12.5 ft ceiling heights
              </strong>
              , expansive 30-foot living salons, dual rooftop lifestyle sanctuaries, and over 50 unique experiences at prime Karmayogi Nagar.
            </p>
            <div className="milestone-hero-badges">
              <span className="milestone-badge-pill">
                Twin High-Rise Towers
              </span>
              {" "}
              <span className="milestone-badge-pill">
                Only 60 Prestigious Units
              </span>
              {" "}
              <span className="milestone-badge-pill">
                12.5 Ft. High Ceilings
              </span>
              {" "}
              <span className="milestone-badge-pill accent-plum">
                50+ Unique Experiences
              </span>
              {" "}
              <span className="milestone-badge-pill">
                RERA: P51600053718
              </span>
            </div>
            <div className="milestone-hero-actions">
              <a href="#floor-plans" className="milestone-cta-btn milestone-cta-primary">
                Explore Floor Plans{" "}
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14M12 5l7 7-7 7"></path>
                </svg>
              </a>
              {" "}
              <a href="#contact" className="milestone-cta-btn milestone-cta-secondary">
                Download Official Brochure{" "}
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3"></path>
                </svg>
              </a>
            </div>
          </div>
          <div className="milestone-hero-stats">
            <div className="milestone-stat-item">
              <span className="milestone-stat-num">
                4.5 BHK
              </span>
              {" "}
              <span className="milestone-stat-label">
                Prestigious Residences
              </span>
            </div>
            <div className="milestone-stat-item">
              <span className="milestone-stat-num">
                12.5 FT.
              </span>
              {" "}
              <span className="milestone-stat-label">
                Clear Ceiling Heights
              </span>
            </div>
            <div className="milestone-stat-item">
              <span className="milestone-stat-num">
                2 TOWERS
              </span>
              {" "}
              <span className="milestone-stat-label">
                60 Limited Edition Units
              </span>
            </div>
            <div className="milestone-stat-item">
              <span className="milestone-stat-num">
                50+
              </span>
              {" "}
              <span className="milestone-stat-label">
                Curated Experiences
              </span>
            </div>
          </div>
        </section>
        <section className="milestone-section milestone-about-section" id="about">
          <div className="milestone-section-header">
            <span className="milestone-eyebrow">
              {"Philosophy & Vision"}
            </span>
            <h2 className="milestone-title">
              Celebrating Your Achievements
            </h2>
            <p className="milestone-subheading">
              A milestone is a symbol of progress, a testament to our journey through life. Owning a home at The Avenue Milestone is not just a financial milestone — it's where dreams, hard work, and aspirations are realized.
            </p>
          </div>
          <div className="milestone-about-grid">
            <div className="milestone-about-text">
              <p>
                At{" "}
                <strong>
                  The Avenue Milestone
                </strong>
                , we understand the profound significance of life's greatest moments. We don't just offer you a prestigious home; we offer you an opulent stage for your family's life journey.
              </p>
              <div className="milestone-about-quote-box">
                “I can conquer every milestone in my life. Live your life, one milestone at a time.”
              </div>
              <p>
                Rising gracefully in prime Karmayogi Nagar, Milestone comprises two majestic high-rise towers engineered to redefine luxury living. With only 60 residences across the entire project, privacy and exclusivity remain paramount. Every home is endowed with Nashik's first-ever{" "}
                <strong>
                  12.5 ft clear ceiling height
                </strong>
                , creating grand volumetric living spaces that bathe each room in natural daylight and gentle breezes.
              </p>
              <p>
                From the grand double-height entrance drop-off porch with illuminated water fountains to the dedicated reception lobbies with access control and high-speed elevators, Milestone stands as an icon of modern prestige.
              </p>
            </div>
            <div className="milestone-about-media-card">
              <img src="/assets/milestone-brochure/milestone-entrance-porch.jpg" alt="The Avenue Milestone Grand Entrance Porch & Water Fountains" />
              <div className="milestone-media-caption">
                <h4>
                  Grand Entrance Drop-Off
                </h4>
                <p>
                  {"Illuminated water fountains, lush canopy, and separate drop-off lobbies for Tower 1 & Tower 2"}
                </p>
              </div>
            </div>
          </div>
          <div className="milestone-ceiling-strip">
            <div className="milestone-ceiling-highlight">
              <span className="milestone-ceiling-val">
                12.5 FT.
              </span>
              {" "}
              <span className="milestone-ceiling-sub">
                Volumetric Ceiling Grandeur
              </span>
            </div>
            <div className="milestone-ceiling-content">
              <h3>
                Nashik's First-Ever 12.5 Ft. High Ceilings
              </h3>
              <p>
                Unlike standard residential developments with standard 10-ft ceilings, The Avenue Milestone introduces majestic 12.5 ft floor-to-ceiling heights. This creates extraordinary vertical air volumes, enhances natural illumination, enables bespoke chandelier installations, and lends an aristocratic mansion-like ambiance to every room.
              </p>
            </div>
          </div>
          <div className="milestone-pillars-grid">
            <div className="milestone-pillar-card">
              <span className="milestone-pillar-icon">
                🏛️
              </span>
              <h3 className="milestone-pillar-title">
                Twin Tower Grandeur
              </h3>
              <p className="milestone-pillar-desc">
                Two iconic architectural towers connected by a grand lifestyle podium, with street-facing commercial frontage on the ground floor and private residential sanctuaries above.
              </p>
            </div>
            <div className="milestone-pillar-card">
              <span className="milestone-pillar-icon">
                👑
              </span>
              <h3 className="milestone-pillar-title">
                60 Exclusive Units
              </h3>
              <p className="milestone-pillar-desc">
                A low-density community ensuring utmost privacy, quietude, and refined camaraderie with like-minded achievers, corporate leaders, and elite families.
              </p>
            </div>
            <div className="milestone-pillar-card">
              <span className="milestone-pillar-icon">
                🌿
              </span>
              <h3 className="milestone-pillar-title">
                Three Lifestyle Tiers
              </h3>
              <p className="milestone-pillar-desc">
                Engineered across three distinct lifestyle realms: Ground realm with commercial retail, 1st-floor podium with swimming pool and club, and dual rooftop sky terraces.
              </p>
            </div>
          </div>
        </section>
        <section className="milestone-section milestone-amenities-section" id="amenities">
          <div className="milestone-section-header">
            <span className="milestone-eyebrow">
              World-Class Lifestyle
            </span>
            <h2 className="milestone-title">
              50+ Unique Experiences
            </h2>
            <p className="milestone-subheading">
              Thoughtfully curated across the Ground realm, First Floor Podium Sanctuary, Club Milestone, and Dual Rooftop Sky Terraces to enrich every facet of your daily life.
            </p>
          </div>
          <div className="milestone-experience-categories">
            <div className="milestone-exp-category-card">
              <span className="milestone-exp-badge">
                {"Active & Wellness"}
              </span>
              <h3 className="milestone-exp-title">
                Lifestyle Experiences
              </h3>
              <ul className="milestone-exp-list">
                <li>
                  {"Outdoor Fitness Zone & Calisthenics"}
                </li>
                <li>
                  Indoor Games Arena (Table Tennis, Billiards)
                </li>
                <li>
                  Multifunctional Studio (Zumba, Dance, Aerobics)
                </li>
                <li>
                  {"Aerial Yoga & Meditation Studio"}
                </li>
                <li>
                  Toddlers' Creative Studio
                </li>
                <li>
                  {"Card & Board Games Room"}
                </li>
                <li>
                  {"World-Class Luxury Spa with Steam & Jacuzzi"}
                </li>
                <li>
                  {"Powder Room & Designer Changing Suites"}
                </li>
              </ul>
            </div>
            <div className="milestone-exp-category-card">
              <span className="milestone-exp-badge">
                {"Mind & Nature"}
              </span>
              <h3 className="milestone-exp-title">
                Therapeutic Experiences
              </h3>
              <ul className="milestone-exp-list">
                <li>
                  Aroma Garden with Healing Flora
                </li>
                <li>
                  Acupressure Reflexology Walking Path
                </li>
                <li>
                  Rooftop Celestial Observatory
                </li>
                <li>
                  Panoramic Sky Walkway connecting towers
                </li>
                <li>
                  Hammock Reading Garden
                </li>
                <li>
                  {"Star Gazing & Sunning Deck"}
                </li>
                <li>
                  Tranquil Water Body Fountains
                </li>
                <li>
                  Lush Landscaped Zen Pockets
                </li>
              </ul>
            </div>
            <div className="milestone-exp-category-card">
              <span className="milestone-exp-badge">
                {"Social & Leisure"}
              </span>
              <h3 className="milestone-exp-title">
                Networking Experiences
              </h3>
              <ul className="milestone-exp-list">
                <li>
                  {"The 'Milestone' Cafe & Social Lounge"}
                </li>
                <li>
                  {"Celebration Party Lawn on Podium & Terrace"}
                </li>
                <li>
                  Multipurpose Community Banquet Hall
                </li>
                <li>
                  Mini Golf Putting Green on Sky Terrace
                </li>
                <li>
                  Rooftop Turf Cricket Pitch Arena
                </li>
                <li>
                  Acoustically Treated Music Room
                </li>
                <li>
                  Designer Reception Lounge with Concierge
                </li>
                <li>
                  Resort-Style Swimming Pool with Sunken Deck
                </li>
              </ul>
            </div>
          </div>
          <div className="milestone-gallery-grid">
            <div className="milestone-gallery-card">
              <img src="/assets/milestone-brochure/milestone-lobby.jpg" alt="The Avenue Milestone Grand Lobby" />
              <div className="milestone-gallery-overlay">
                <span className="milestone-gallery-tag">
                  Arrival Realm
                </span>
                <h4 className="milestone-gallery-title">
                  Double-Height Lobby
                </h4>
              </div>
            </div>
            <div className="milestone-gallery-card">
              <img src="/assets/milestone-brochure/milestone-clubhouse-kids.jpg" alt="Clubhouse and Toddlers Creative Studio" />
              <div className="milestone-gallery-overlay">
                <span className="milestone-gallery-tag">
                  {"Community & Play"}
                </span>
                <h4 className="milestone-gallery-title">
                  {"Clubhouse & Kids Studio"}
                </h4>
              </div>
            </div>
            <div className="milestone-gallery-card">
              <img src="/assets/milestone-brochure/milestone-gym-games.jpg" alt="State of the Art Gym and Indoor Games" />
              <div className="milestone-gallery-overlay">
                <span className="milestone-gallery-tag">
                  {"Fitness & Recreations"}
                </span>
                <h4 className="milestone-gallery-title">
                  State-of-the-Art Gym
                </h4>
              </div>
            </div>
            <div className="milestone-gallery-card">
              <img src="/assets/milestone-brochure/milestone-yoga-music.jpg" alt="Aerial Yoga Studio & Music Lounge" />
              <div className="milestone-gallery-overlay">
                <span className="milestone-gallery-tag">
                  {"Serenity & Arts"}
                </span>
                <h4 className="milestone-gallery-title">
                  {"Aerial Yoga & Music Room"}
                </h4>
              </div>
            </div>
            <div className="milestone-gallery-card">
              <img src="/assets/milestone-brochure/milestone-amenities-aerial.jpg" alt="Podium and Rooftop Amenities Aerial Perspective" />
              <div className="milestone-gallery-overlay">
                <span className="milestone-gallery-tag">
                  Master Aerial
                </span>
                <h4 className="milestone-gallery-title">
                  {"Podium & Sky Sanctuaries"}
                </h4>
              </div>
            </div>
            <div className="milestone-gallery-card">
              <img src="/assets/milestone-brochure/milestone-night-aerial.jpg" alt="Night Aerial View of The Avenue Milestone Towers" />
              <div className="milestone-gallery-overlay">
                <span className="milestone-gallery-tag">
                  Architectural Skyline
                </span>
                <h4 className="milestone-gallery-title">
                  Twin Towers Illuminated
                </h4>
              </div>
            </div>
          </div>
        </section>
        <section className="milestone-section milestone-plans-section" id="floor-plans">
          <div className="milestone-section-header">
            <span className="milestone-eyebrow">
              Architectural Layouts
            </span>
            <h2 className="milestone-title">
              {"Master Floor Plans & Terraces"}
            </h2>
            <p className="milestone-subheading">
              {"Explore the authentic floor layouts for Ground floor commercial & ingress, 1st floor podium sanctuary, typical 4.5 BHK Prestigious Residences, recreation club, and twin sky terraces."}
            </p>
          </div>
          <div className="milestone-plan-tabs" id="milestonePlanTabs">
            <button className={`milestone-tab-btn ${b.planFilter === "all" ? 'active' : ''}`} data-plan="all" onClick={() => b.setPlanFilter("all")}>
              All Plans
            </button>
            {" "}
            <button className={`milestone-tab-btn ${b.planFilter === "residence" ? 'active' : ''}`} data-plan="residence" onClick={() => b.setPlanFilter("residence")}>
              4.5 BHK Residences
            </button>
            {" "}
            <button className={`milestone-tab-btn ${b.planFilter === "podium" ? 'active' : ''}`} data-plan="podium" onClick={() => b.setPlanFilter("podium")}>
              {"Ground & Podium"}
            </button>
            {" "}
            <button className={`milestone-tab-btn ${b.planFilter === "terrace" ? 'active' : ''}`} data-plan="terrace" onClick={() => b.setPlanFilter("terrace")}>
              {"Recreation & Terraces"}
            </button>
          </div>
          <div className="milestone-plans-grid" id="milestonePlansGrid">
            <div className="milestone-plan-card" data-category="residence" style={{ ...(b.planFilter === 'all' || b.planFilter === "residence" ? {} : { display: 'none' }) }}>
              <div className="milestone-plan-img-wrap" style={{ ...({ cursor: 'pointer' }) }} onClick={b.onPlanImageClick}>
                <img src="/assets/milestone-brochure/plan-wing-a-flat-1.jpg" alt="Wing A Flat No. 1 4.5 BHK Floor Plan" />
              </div>
              <div className="milestone-plan-details">
                <div>
                  <h3 className="milestone-plan-title">
                    Wing A Flat No. 1 (4.5 BHK)
                  </h3>
                  <p className="milestone-plan-desc">
                    Opulent 4.5 BHK layout featuring an expansive 29' x 19'7" living salon, 22'7" sit-out balcony, 4 en-suite bedrooms with walk-in wardrobes, dedicated pooja mandir, kitchen with island counter, utility, store room, and private servant quarters with attached bath.
                  </p>
                  <div className="milestone-plan-specs">
                    <div className="milestone-spec-col">
                      <span className="milestone-spec-k">
                        Living / Dining
                      </span>
                      {" "}
                      <span className="milestone-spec-v">
                        29'0" x 19'7"
                      </span>
                    </div>
                    <div className="milestone-spec-col">
                      <span className="milestone-spec-k">
                        Promenade Balcony
                      </span>
                      {" "}
                      <span className="milestone-spec-v">
                        22'7" x 5'0"
                      </span>
                    </div>
                    <div className="milestone-spec-col">
                      <span className="milestone-spec-k">
                        Master Suite 1
                      </span>
                      {" "}
                      <span className="milestone-spec-v">
                        15'7" x 13'1" (W.I.W)
                      </span>
                    </div>
                    <div className="milestone-spec-col">
                      <span className="milestone-spec-k">
                        Servant Quarters
                      </span>
                      {" "}
                      <span className="milestone-spec-v">
                        5'9" x 7'10" (Bath)
                      </span>
                    </div>
                  </div>
                </div>
                <div className="milestone-plan-action">
                  <button className="milestone-enlarge-btn" data-src="/assets/milestone-brochure/plan-wing-a-flat-1.jpg" data-title="Wing A Flat No. 1 (4.5 BHK Floor Plan)" onClick={(event) => { event.preventDefault(); b.openModal("/assets/milestone-brochure/plan-wing-a-flat-1.jpg", "Wing A Flat No. 1 (4.5 BHK Floor Plan)"); }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"></path>
                    </svg>
                    {" "}Enlarge Plan
                  </button>
                </div>
              </div>
            </div>
            <div className="milestone-plan-card" data-category="residence" style={{ ...(b.planFilter === 'all' || b.planFilter === "residence" ? {} : { display: 'none' }) }}>
              <div className="milestone-plan-img-wrap" style={{ ...({ cursor: 'pointer' }) }} onClick={b.onPlanImageClick}>
                <img src="/assets/milestone-brochure/plan-wing-a-flat-2.jpg" alt="Wing A Flat No. 2 4.5 BHK Floor Plan" />
              </div>
              <div className="milestone-plan-details">
                <div>
                  <h3 className="milestone-plan-title">
                    Wing A Flat No. 2 (4.5 BHK)
                  </h3>
                  <p className="milestone-plan-desc">
                    Lavish 4.5 BHK residence boasting an even wider 30'2" x 18'7" living and dining salon, full-length 24'7" sit-out deck, 4 en-suite bedrooms, pooja room, kitchen with utility, store, and independent servant quarters.
                  </p>
                  <div className="milestone-plan-specs">
                    <div className="milestone-spec-col">
                      <span className="milestone-spec-k">
                        Living / Dining
                      </span>
                      {" "}
                      <span className="milestone-spec-v">
                        30'2" x 18'7"
                      </span>
                    </div>
                    <div className="milestone-spec-col">
                      <span className="milestone-spec-k">
                        Promenade Balcony
                      </span>
                      {" "}
                      <span className="milestone-spec-v">
                        24'7" x 5'0"
                      </span>
                    </div>
                    <div className="milestone-spec-col">
                      <span className="milestone-spec-k">
                        Master Suite
                      </span>
                      {" "}
                      <span className="milestone-spec-v">
                        15'9" x 13'2" (W.I.W)
                      </span>
                    </div>
                    <div className="milestone-spec-col">
                      <span className="milestone-spec-k">
                        Servant Quarters
                      </span>
                      {" "}
                      <span className="milestone-spec-v">
                        6'9" x 11'3" (Bath)
                      </span>
                    </div>
                  </div>
                </div>
                <div className="milestone-plan-action">
                  <button className="milestone-enlarge-btn" data-src="/assets/milestone-brochure/plan-wing-a-flat-2.jpg" data-title="Wing A Flat No. 2 (4.5 BHK Floor Plan)" onClick={(event) => { event.preventDefault(); b.openModal("/assets/milestone-brochure/plan-wing-a-flat-2.jpg", "Wing A Flat No. 2 (4.5 BHK Floor Plan)"); }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"></path>
                    </svg>
                    {" "}Enlarge Plan
                  </button>
                </div>
              </div>
            </div>
            <div className="milestone-plan-card" data-category="residence" style={{ ...(b.planFilter === 'all' || b.planFilter === "residence" ? {} : { display: 'none' }) }}>
              <div className="milestone-plan-img-wrap" style={{ ...({ cursor: 'pointer' }) }} onClick={b.onPlanImageClick}>
                <img src="/assets/milestone-brochure/plan-wing-a-typical.jpg" alt="Wing A Typical Floor Plan 2nd to 15th" />
              </div>
              <div className="milestone-plan-details">
                <div>
                  <h3 className="milestone-plan-title">
                    Wing A Typical Floor (2nd - 15th)
                  </h3>
                  <p className="milestone-plan-desc">
                    High-rise typical floor layout displaying the exclusive 2-units-per-floor configuration. Features wide smoke-check lift lobby, dual high-speed elevators, fire duct, service slab, and garbage chute.
                  </p>
                  <div className="milestone-plan-specs">
                    <div className="milestone-spec-col">
                      <span className="milestone-spec-k">
                        Units Per Floor
                      </span>
                      {" "}
                      <span className="milestone-spec-v">
                        2 Units Only
                      </span>
                    </div>
                    <div className="milestone-spec-col">
                      <span className="milestone-spec-k">
                        Elevators
                      </span>
                      {" "}
                      <span className="milestone-spec-v">
                        Dual High-Speed (6'x8')
                      </span>
                    </div>
                    <div className="milestone-spec-col">
                      <span className="milestone-spec-k">
                        Floor Span
                      </span>
                      {" "}
                      <span className="milestone-spec-v">
                        2nd to 15th Floors
                      </span>
                    </div>
                    <div className="milestone-spec-col">
                      <span className="milestone-spec-k">
                        Safety
                      </span>
                      {" "}
                      <span className="milestone-spec-v">
                        {"Smoke Check & Chute"}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="milestone-plan-action">
                  <button className="milestone-enlarge-btn" data-src="/assets/milestone-brochure/plan-wing-a-typical.jpg" data-title="Wing A Typical Floor Plan (2nd to 15th Floor)" onClick={(event) => { event.preventDefault(); b.openModal("/assets/milestone-brochure/plan-wing-a-typical.jpg", "Wing A Typical Floor Plan (2nd to 15th Floor)"); }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"></path>
                    </svg>
                    {" "}Enlarge Plan
                  </button>
                </div>
              </div>
            </div>
            <div className="milestone-plan-card" data-category="podium" style={{ ...(b.planFilter === 'all' || b.planFilter === "podium" ? {} : { display: 'none' }) }}>
              <div className="milestone-plan-img-wrap" style={{ ...({ cursor: 'pointer' }) }} onClick={b.onPlanImageClick}>
                <img src="/assets/milestone-brochure/plan-ground-floor.jpg" alt="Ground Floor Master Plan" />
              </div>
              <div className="milestone-plan-details">
                <div>
                  <h3 className="milestone-plan-title">
                    Ground Floor Master Plan
                  </h3>
                  <p className="milestone-plan-desc">
                    {"Comprehensive ground layout fronting an 18.00M main road on the west and proposed 9.00M road on south & east. Showcases 3 prominent street-facing commercial showrooms, separate vehicular ingress & egress, reception lobbies, and ample stilt parking."}
                  </p>
                  <div className="milestone-plan-specs">
                    <div className="milestone-spec-col">
                      <span className="milestone-spec-k">
                        Road Frontage
                      </span>
                      {" "}
                      <span className="milestone-spec-v">
                        {"18M & 9M Wide Roads"}
                      </span>
                    </div>
                    <div className="milestone-spec-col">
                      <span className="milestone-spec-k">
                        Commercial
                      </span>
                      {" "}
                      <span className="milestone-spec-v">
                        3 Frontage Showrooms
                      </span>
                    </div>
                    <div className="milestone-spec-col">
                      <span className="milestone-spec-k">
                        Ingress / Egress
                      </span>
                      {" "}
                      <span className="milestone-spec-v">
                        Dual Driveway Access
                      </span>
                    </div>
                    <div className="milestone-spec-col">
                      <span className="milestone-spec-k">
                        Parking
                      </span>
                      {" "}
                      <span className="milestone-spec-v">
                        Organized Stilt Grid
                      </span>
                    </div>
                  </div>
                </div>
                <div className="milestone-plan-action">
                  <button className="milestone-enlarge-btn" data-src="/assets/milestone-brochure/plan-ground-floor.jpg" data-title="Ground Floor Master Plan" onClick={(event) => { event.preventDefault(); b.openModal("/assets/milestone-brochure/plan-ground-floor.jpg", "Ground Floor Master Plan"); }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"></path>
                    </svg>
                    {" "}Enlarge Plan
                  </button>
                </div>
              </div>
            </div>
            <div className="milestone-plan-card" data-category="podium" style={{ ...(b.planFilter === 'all' || b.planFilter === "podium" ? {} : { display: 'none' }) }}>
              <div className="milestone-plan-img-wrap" style={{ ...({ cursor: 'pointer' }) }} onClick={b.onPlanImageClick}>
                <img src="/assets/milestone-brochure/plan-first-podium.jpg" alt="1st Floor Podium Lifestyle Plan" />
              </div>
              <div className="milestone-plan-details">
                <div>
                  <h3 className="milestone-plan-title">
                    1st Floor Podium Sanctuary
                  </h3>
                  <p className="milestone-plan-desc">
                    Elevated podium deck connecting Wing A and Wing B. Featuring luxury resort swimming pool with timber sundeck, landscaped celebration lawn, kids play pavilion, and podium residential units.
                  </p>
                  <div className="milestone-plan-specs">
                    <div className="milestone-spec-col">
                      <span className="milestone-spec-k">
                        Lap Pool
                      </span>
                      {" "}
                      <span className="milestone-spec-v">
                        {"Swimming Pool & Deck"}
                      </span>
                    </div>
                    <div className="milestone-spec-col">
                      <span className="milestone-spec-k">
                        Podium Green
                      </span>
                      {" "}
                      <span className="milestone-spec-v">
                        Celebration Lawn
                      </span>
                    </div>
                    <div className="milestone-spec-col">
                      <span className="milestone-spec-k">
                        Kids Realm
                      </span>
                      {" "}
                      <span className="milestone-spec-v">
                        Outdoor Play Zone
                      </span>
                    </div>
                    <div className="milestone-spec-col">
                      <span className="milestone-spec-k">
                        Tower Link
                      </span>
                      {" "}
                      <span className="milestone-spec-v">
                        Connected Podium
                      </span>
                    </div>
                  </div>
                </div>
                <div className="milestone-plan-action">
                  <button className="milestone-enlarge-btn" data-src="/assets/milestone-brochure/plan-first-podium.jpg" data-title="1st Floor Podium Lifestyle Plan" onClick={(event) => { event.preventDefault(); b.openModal("/assets/milestone-brochure/plan-first-podium.jpg", "1st Floor Podium Lifestyle Plan"); }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"></path>
                    </svg>
                    {" "}Enlarge Plan
                  </button>
                </div>
              </div>
            </div>
            <div className="milestone-plan-card" data-category="terrace" style={{ ...(b.planFilter === 'all' || b.planFilter === "terrace" ? {} : { display: 'none' }) }}>
              <div className="milestone-plan-img-wrap" style={{ ...({ cursor: 'pointer' }) }} onClick={b.onPlanImageClick}>
                <img src="/assets/milestone-brochure/plan-recreational-floor.jpg" alt="Typical Recreational Club Floor Plan" />
              </div>
              <div className="milestone-plan-details">
                <div>
                  <h3 className="milestone-plan-title">
                    Recreational Club Floor Plan
                  </h3>
                  <p className="milestone-plan-desc">
                    {"Full-floor lifestyle club layout comprising the grand Multipurpose Hall (41'8\" x 22'8\"), Gymnasium (37'1\" x 18'), Indoor Games (23'3\" x 33'5\"), Music Room, Toddlers' Creative Studio, Card Room, and Luxury Spa with Steam & Jacuzzi."}
                  </p>
                  <div className="milestone-plan-specs">
                    <div className="milestone-spec-col">
                      <span className="milestone-spec-k">
                        Multipurpose Hall
                      </span>
                      {" "}
                      <span className="milestone-spec-v">
                        41'8" x 22'8"
                      </span>
                    </div>
                    <div className="milestone-spec-col">
                      <span className="milestone-spec-k">
                        Fitness Center
                      </span>
                      {" "}
                      <span className="milestone-spec-v">
                        37'1" x 18'0" (Gym)
                      </span>
                    </div>
                    <div className="milestone-spec-col">
                      <span className="milestone-spec-k">
                        Indoor Arena
                      </span>
                      {" "}
                      <span className="milestone-spec-v">
                        23'3" x 33'5"
                      </span>
                    </div>
                    <div className="milestone-spec-col">
                      <span className="milestone-spec-k">
                        Luxury Spa
                      </span>
                      {" "}
                      <span className="milestone-spec-v">
                        14'0" x 22'0" (Jacuzzi)
                      </span>
                    </div>
                  </div>
                </div>
                <div className="milestone-plan-action">
                  <button className="milestone-enlarge-btn" data-src="/assets/milestone-brochure/plan-recreational-floor.jpg" data-title="Recreational Club Floor Plan" onClick={(event) => { event.preventDefault(); b.openModal("/assets/milestone-brochure/plan-recreational-floor.jpg", "Recreational Club Floor Plan"); }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"></path>
                    </svg>
                    {" "}Enlarge Plan
                  </button>
                </div>
              </div>
            </div>
            <div className="milestone-plan-card" data-category="terrace" style={{ ...(b.planFilter === 'all' || b.planFilter === "terrace" ? {} : { display: 'none' }) }}>
              <div className="milestone-plan-img-wrap" style={{ ...({ cursor: 'pointer' }) }} onClick={b.onPlanImageClick}>
                <img src="/assets/milestone-brochure/plan-sky-terraces.jpg" alt="Wing A & Wing B Rooftop Sky Terraces Plan" />
              </div>
              <div className="milestone-plan-details">
                <div>
                  <h3 className="milestone-plan-title">
                    {"Wing A & Wing B Sky Terraces"}
                  </h3>
                  <p className="milestone-plan-desc">
                    {"Dual rooftop sky terraces commanding Nashik's panoramic horizons. Featuring a full Turf Cricket pitch (48'1\" x 18'10\"), Skywalk, Yoga & Meditation pavilion, Mini Golf course (51'6\" x 21'3\"), Hammock Garden, Star Gazing deck, and Aroma gardens."}
                  </p>
                  <div className="milestone-plan-specs">
                    <div className="milestone-spec-col">
                      <span className="milestone-spec-k">
                        Wing A Terrace
                      </span>
                      {" "}
                      <span className="milestone-spec-v">
                        {"Turf Cricket & Skywalk"}
                      </span>
                    </div>
                    <div className="milestone-spec-col">
                      <span className="milestone-spec-k">
                        Wing B Terrace
                      </span>
                      {" "}
                      <span className="milestone-spec-v">
                        {"Mini Golf & Hammocks"}
                      </span>
                    </div>
                    <div className="milestone-spec-col">
                      <span className="milestone-spec-k">
                        Yoga Pavilion
                      </span>
                      {" "}
                      <span className="milestone-spec-v">
                        17'5" x 10'5"
                      </span>
                    </div>
                    <div className="milestone-spec-col">
                      <span className="milestone-spec-k">
                        Star Gazing
                      </span>
                      {" "}
                      <span className="milestone-spec-v">
                        11'10" x 22'2" Deck
                      </span>
                    </div>
                  </div>
                </div>
                <div className="milestone-plan-action">
                  <button className="milestone-enlarge-btn" data-src="/assets/milestone-brochure/plan-sky-terraces.jpg" data-title="Wing A & Wing B Rooftop Sky Terraces Plan" onClick={(event) => { event.preventDefault(); b.openModal("/assets/milestone-brochure/plan-sky-terraces.jpg", "Wing A & Wing B Rooftop Sky Terraces Plan"); }}>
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
        <section className="milestone-section milestone-specs-section" id="specifications">
          <div className="milestone-section-header">
            <span className="milestone-eyebrow">
              Crafted with Expertise
            </span>
            <h2 className="milestone-title">
              Technical Specifications
            </h2>
            <p className="milestone-subheading">
              Engineered with uncompromising precision, premium branded fittings, and advanced safety standards in accordance with official brochure documentation.
            </p>
          </div>
          <div className="milestone-specs-grid">
            <div className="milestone-spec-card">
              <h3 className="milestone-spec-title">
                <span className="milestone-spec-bullet"></span>
                {" "}{"Structure & Masonry"}
              </h3>
              <ul className="milestone-spec-list">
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
                  {" "}Unmatched 12.5 Ft. High Volumetric Ceiling Height
                </li>
              </ul>
            </div>
            <div className="milestone-spec-card">
              <h3 className="milestone-spec-title">
                <span className="milestone-spec-bullet"></span>
                {" "}{"Flooring & Wall Finishes"}
              </h3>
              <ul className="milestone-spec-list">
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
            <div className="milestone-spec-card">
              <h3 className="milestone-spec-title">
                <span className="milestone-spec-bullet"></span>
                {" "}{"Kitchen & Utility"}
              </h3>
              <ul className="milestone-spec-list">
                <li>
                  <strong>
                    Platform:
                  </strong>
                  {" "}Natural Granite / Composite Marble Island Platform
                </li>
                <li>
                  <strong>
                    Flooring:
                  </strong>
                  {" "}Vitrified Tile Flooring with Dedicated Island Space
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
            <div className="milestone-spec-card">
              <h3 className="milestone-spec-title">
                <span className="milestone-spec-bullet"></span>
                {" "}{"Doors & Windows"}
              </h3>
              <ul className="milestone-spec-list">
                <li>
                  <strong>
                    Main Entrance:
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
                  {" "}High-Quality UPVC / Anodized Aluminium Sliding Windows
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
            <div className="milestone-spec-card">
              <h3 className="milestone-spec-title">
                <span className="milestone-spec-bullet"></span>
                {" "}{"Bathrooms & Plumbing"}
              </h3>
              <ul className="milestone-spec-list">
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
                  {" "}Premium Brass Fixtures (Jaquar / Artize / Grohe / Eq.)
                </li>
                <li>
                  <strong>
                    Piping:
                  </strong>
                  {" "}Concealed Corrosion-Free CPVC/UPVC Piping
                </li>
              </ul>
            </div>
            <div className="milestone-spec-card">
              <h3 className="milestone-spec-title">
                <span className="milestone-spec-bullet"></span>
                {" "}{"Electrification & Safety"}
              </h3>
              <ul className="milestone-spec-list">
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
                  {" "}Concealed ISI-Certified Fire-Retardant Copper Wiring
                </li>
                <li>
                  <strong>
                    Switches:
                  </strong>
                  {" "}Elegant Modular Switches with MCB Distribution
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
        <section className="milestone-section milestone-location-section" id="location">
          <div className="milestone-section-header">
            <span className="milestone-eyebrow">
              Strategic Neighborhood
            </span>
            <h2 className="milestone-title">
              {"Location & Road Frontage"}
            </h2>
            <p className="milestone-subheading">
              Situated at Survey No 773, Karmayogi Nagar, Nashik — commanding prominent 18M and proposed 9M wide corner road frontages near Sambhaji Raje Gymnastic Centre.
            </p>
          </div>
          <div className="milestone-location-grid">
            <div>
              <p style={{ fontSize: "1rem", color: "#475569", lineHeight: "1.8" }}>
                The Avenue Milestone enjoys an enviable corner address in Karmayogi Nagar, one of Nashik's most coveted upscale residential corridors. Its dual-road access via an 18-metre wide road and 9-metre proposed road provides smooth vehicular ingress, zero congestion, and unhindered urban visibility.
              </p>
              <div className="milestone-location-features">
                <div className="milestone-loc-item">
                  <h4>
                    18.00M Main Road
                  </h4>
                  <p>
                    Direct frontage ensuring grand ceremonial entrance and high-street commercial accessibility.
                  </p>
                </div>
                <div className="milestone-loc-item">
                  <h4>
                    Highway Connectivity
                  </h4>
                  <p>
                    Minutes from the Mumbai-Agra Highway (NH-3) and R.D. Circle for swift intercity commuting.
                  </p>
                </div>
                <div className="milestone-loc-item">
                  <h4>
                    {"Sports & Recreation"}
                  </h4>
                  <p>
                    Adjacent to Sambhaji Raje Gymnastic Centre and Govind Nagar Jogging Track.
                  </p>
                </div>
                <div className="milestone-loc-item">
                  <h4>
                    {"Retail & Healthcare"}
                  </h4>
                  <p>
                    Proximity to City Centre Mall, multi-specialty hospitals, and leading ICSE/CBSE schools.
                  </p>
                </div>
              </div>
            </div>
            <div className="milestone-location-card">
              <h3>
                The Avenue Milestone
              </h3>
              <p>
                A landmark development redefining luxury, convenience, and status for Nashik's most distinguished families.
              </p>
              <div className="milestone-address-box">
                <span>
                  <strong>
                    Site Address:
                  </strong>
                  {" "}Survey No 773, Near Sambhaji Raje Gymnastic Centre, Karmayogi Nagar, Nashik - 422009
                </span>
                {" "}
                <span>
                  <strong>
                    MahaRERA Registration:
                  </strong>
                  {" "}P51600053718 (Wing A)
                </span>
                {" "}
                <span>
                  <strong>
                    Developer:
                  </strong>
                  {" "}{"The Avenue Builders & Developers"}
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
              </div>
            </div>
          </div>
        </section>
        <section className="milestone-section milestone-contact-section" id="contact">
          <div className="milestone-section-header">
            <span className="milestone-eyebrow">
              {"Connect & Experience"}
            </span>
            <h2 className="milestone-title">
              Download Official Brochure
            </h2>
            <p className="milestone-subheading">
              Obtain the complete official 26-page The Avenue Milestone brochure document or schedule a private consultation with our sales advisors.
            </p>
          </div>
          <div className="milestone-contact-grid">
            <div className="milestone-contact-info-block">
              <div className="milestone-rera-box">
                <span className="milestone-rera-tag">
                  Official MahaRERA Registration
                </span>
                <div className="milestone-rera-num">
                  WING A: P51600053718
                </div>
                <div className="milestone-rera-site">
                  Verified online at: maharera.mahaonline.gov.in
                </div>
              </div>
              <div className="milestone-office-details">
                <p>
                  <strong>
                    Corporate Developer:
                  </strong>
                  {" "}{"The Avenue Builders & Developers"}
                </p>
                <p>
                  <strong>
                    Site Office:
                  </strong>
                  {" "}Survey No 773, Near Sambhaji Raje Gymnastic Centre, Karmayogi Nagar, Nashik — 422009, Maharashtra, India
                </p>
                <p>
                  <a href="tel:9373632323" style={{ color: "var(--milestone-bronze-light)", textDecoration: "none", fontWeight: "700", display: "inline-flex", alignItems: "center", gap: "6px" }}>
                    <span>
                      📞 +91 93736 32323
                    </span>
                  </a>
                </p>
                <p>
                  <a href="tel:7277995566" style={{ color: "var(--milestone-bronze-light)", textDecoration: "none", fontWeight: "700", display: "inline-flex", alignItems: "center", gap: "6px" }}>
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
                {" "}The developer reserves the right to amend the plans and specifications without prior notice. The contents of this digital brochure are purely conceptual and have no legal binding on the developer.
              </div>
            </div>
            <div className="milestone-download-box">
              <div className="milestone-download-icon">
                <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3"></path>
                </svg>
              </div>
              <h3 className="milestone-download-title">
                Official E-Brochure
              </h3>
              <p className="milestone-download-desc">
                Download the complete high-resolution 26-page master brochure of The Avenue Milestone including floor dimensions, twin-tower architectural plans, and amenity details in PDF format.
              </p>
              <a href="/assets/Milestone E-Brochure New.pdf" className="milestone-download-btn-main" download="The Avenue Milestone E-Brochure.pdf">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3"></path>
                </svg>
                {" "}Download Brochure (PDF)
              </a>
            </div>
          </div>
        </section>
      </main>
      <div className={`milestone-modal ${b.modal.open ? 'open' : ''}`} id="milestonePlanModal" onClick={b.onModalBackdropClick}>
        <div className="milestone-modal-content">
          <div className="milestone-modal-header">
            <h3 className="milestone-modal-title" id="milestoneModalTitle">{b.modal.title}</h3>
            <button className="milestone-modal-close" id="milestoneModalClose" aria-label="Close Lightbox" onClick={b.closeModal}>
              ×
            </button>
          </div>
          <div className="milestone-modal-body">
            <img alt="Enlarged Floor Plan" id="milestoneModalImg" src={b.modal.src || undefined} />
          </div>
          <div className="milestone-modal-footer">
            <span>
              Use browser zoom or save image for high-resolution inspection
            </span>
            {" "}
            <a className="milestone-modal-download-btn" id="milestoneModalDownload" href={b.modal.src || undefined} download={b.modal.download}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3"></path>
              </svg>
              {" "}Save Plan Image
            </a>
          </div>
        </div>
      </div>
      <a href="#home" className={`milestone-back-to-top ${b.backVisible ? 'visible' : ''}`} id="milestoneBackToTop" title="Back to Top">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <path d="M18 15l-6-6-6 6"></path>
        </svg>
      </a>
    </>
  );
}
