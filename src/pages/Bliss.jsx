import usePage from '../hooks/usePage';
import useBrochure from '../hooks/useBrochure';
import { Link } from 'react-router-dom';
import css from '../styles/brochure-bliss.css?inline';

export default function Bliss() {
  usePage({ title: "The Avenue Bliss | Digital Brochure | The Avenue Builders & Developers Nashik", description: "Explore The Avenue Bliss: Limited Edition 2 & 3 BHK Homes at Govind Nagar, Nashik. Interactive digital brochure featuring authentic floor plans, rooftop living amenities, and specifications.", bodyClass: "bliss-digital-brochure-page" });
  const b = useBrochure({"initialSection":"home","defaultTitle":"","message":"Your inquiry for The Avenue Bliss has been recorded. Our team will contact you shortly.","p":"bliss","sectionSelector":"#blissMain section","offset":200,"smoothNav":true,"lockBodyOnMenu":false,"spyOnMount":false,"planModal":false,"formKind":"B"});
  const { openModal, closeModal } = b;

  return (
    <>
      <style>{css}</style>
      <aside className={`bliss-sidebar ${b.menuOpen ? 'open' : ''}`} id="blissSidebar">
        <div className="bliss-sidebar-brand">
          <div className="bliss-emblem-wrap" title="The Avenue Bliss">
            <img src="/assets/logo-avenue-bliss.png" alt="The Avenue Bliss Logo" className="bliss-emblem-img" />
          </div>
          <h2 className="bliss-brand-title">
            The Avenue Bliss
          </h2>
          <p className="bliss-brand-sub">
            Govind Nagar, Nashik
          </p>
        </div>
        <ul className="bliss-nav-list" id="blissNavList">
          <li className="bliss-nav-item">
            <a href="#home" className={`bliss-nav-link ${b.activeSection === "home" ? 'active' : ''}`} data-section="home" onClick={b.onNavClick}>
              Home
            </a>
          </li>
          <li className="bliss-nav-item">
            <a href="#about" className={`bliss-nav-link ${b.activeSection === "about" ? 'active' : ''}`} data-section="about" onClick={b.onNavClick}>
              About
            </a>
          </li>
          <li className="bliss-nav-item">
            <a href="#features" className={`bliss-nav-link ${b.activeSection === "features" ? 'active' : ''}`} data-section="features" onClick={b.onNavClick}>
              Features
            </a>
          </li>
          <li className="bliss-nav-item">
            <a href="#amenities" className={`bliss-nav-link ${b.activeSection === "amenities" ? 'active' : ''}`} data-section="amenities" onClick={b.onNavClick}>
              Amenities
            </a>
          </li>
          <li className="bliss-nav-item">
            <a href="#floor-plans" className={`bliss-nav-link ${b.activeSection === "floor-plans" ? 'active' : ''}`} data-section="floor-plans" onClick={b.onNavClick}>
              Floor Plan
            </a>
          </li>
          <li className="bliss-nav-item">
            <a href="#contact" className={`bliss-nav-link ${b.activeSection === "contact" ? 'active' : ''}`} data-section="contact" onClick={b.onNavClick}>
              Contact
            </a>
          </li>
        </ul>
        <div className="bliss-sidebar-footer">
          <Link to="/projects#bliss" className="bliss-return-btn">
            <span>
              ← Return to Website
            </span>
          </Link>
        </div>
      </aside>
      <header className="bliss-mobile-bar" id="blissMobileBar">
        <a href="#home" className="bliss-mobile-brand">
          <div className="bliss-mobile-brand-emblem">
            <img src="/assets/logo-avenue-bliss.png" alt="Bliss Logo" />
          </div>
          <span className="bliss-mobile-brand-text">
            The Avenue Bliss
          </span>
        </a>
        {" "}
        <button type="button" className="bliss-mobile-toggle" id="blissMobileToggle" aria-label="Toggle Navigation Menu" onClick={b.toggleMenu}>
          <span></span>
          {" "}
          <span></span>
          {" "}
          <span></span>
        </button>
      </header>
      <div className={`bliss-sidebar-backdrop ${b.menuOpen ? 'active' : ''}`} id="blissBackdrop" onClick={b.closeMenu}></div>
      <div className="bliss-main-wrapper" id="blissMain">
        <section className="bliss-hero-section" id="home">
          <div className="bliss-hero-overlay"></div>
          <div className="bliss-hero-card">
            <p className="bliss-hero-tagline">
              Elevate Your Life
            </p>
            <h1 className="bliss-hero-title">
              The Avenue Bliss
            </h1>
            <p className="bliss-hero-subtitle">
              {"Limited Edition 2 & 3 BHK Homes"}
            </p>
            <div className="bliss-hero-meta-badges">
              <span className="bliss-meta-badge highlight">
                Possession in 3 Months
              </span>
              {" "}
              <span className="bliss-meta-badge">
                Govind Nagar • Nashik
              </span>
              {" "}
              <span className="bliss-meta-badge">
                MahaRERA: P51600034057
              </span>
            </div>
          </div>
        </section>
        <section className="bliss-about-section" id="about">
          <div className="bliss-about-grid">
            <div className="bliss-about-media">
              <img src="/assets/bliss-brochure/page_2.png" alt="The Avenue Bliss Architectural Elevation" />
            </div>
            <div className="bliss-about-content">
              <span className="bliss-section-eyebrow">
                Aspirational Living
              </span>
              <h2 className="bliss-about-heading">
                Step into a World of Elegance
              </h2>
              <p className="bliss-about-subheading">
                {"Limited Edition 2 & 3 BHK Homes"}
              </p>
              <p className="bliss-lead-text">
                <strong>
                  The Avenue Bliss
                </strong>
                {" "}is located in the micro-level planned layout of{" "}
                <strong>
                  GOVIND NAGAR, NASHIK
                </strong>
                . Designed and planned to meet multinational architectural standards, each residence balances private sanctuary spaces with expansive family living.
              </p>
              <p className="bliss-body-text">
                Floor plates are thoughtfully engineered to afford flexibility in interior layouts with cross-ventilation, abundant daylight, and panoramic rooftop leisure. Specifications adhere to global health, security, and environmental parameters.
              </p>
              <ul className="bliss-feature-bullets">
                <li className="bliss-bullet-item">
                  <span className="bliss-bullet-icon">
                    ✓
                  </span>
                  {" "}
                  <span>
                    12 M Wide Road Frontage
                  </span>
                </li>
                <li className="bliss-bullet-item">
                  <span className="bliss-bullet-icon">
                    ✓
                  </span>
                  {" "}
                  <span>
                    Dual High Speed Automatic Lifts
                  </span>
                </li>
                <li className="bliss-bullet-item">
                  <span className="bliss-bullet-icon">
                    ✓
                  </span>
                  {" "}
                  <span>
                    {"Wide Passages & Privacy Foyers"}
                  </span>
                </li>
                <li className="bliss-bullet-item">
                  <span className="bliss-bullet-icon">
                    ✓
                  </span>
                  {" "}
                  <span>
                    {"Dedicated Crockery & Wash Balconies"}
                  </span>
                </li>
                <li className="bliss-bullet-item">
                  <span className="bliss-bullet-icon">
                    ✓
                  </span>
                  {" "}
                  <span>
                    Rooftop Sky Recreation Terrace
                  </span>
                </li>
                <li className="bliss-bullet-item">
                  <span className="bliss-bullet-icon">
                    ✓
                  </span>
                  {" "}
                  <span>
                    MahaRERA Approved: P51600034057
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </section>
        <section className="bliss-features-section" id="features">
          <div className="bliss-features-container">
            <div className="bliss-features-header">
              <span className="bliss-section-eyebrow">
                Master Engineering
              </span>
              <h2 className="bliss-features-title">
                {"Design Philosophy & Connectivity"}
              </h2>
            </div>
            <div className="bliss-features-grid">
              <div className="bliss-feature-card">
                <h3 className="bliss-card-header-tag">
                  Nearby Locations
                </h3>
                <ul className="bliss-feature-list">
                  <li>
                    Located in the micro-level planned layout of{" "}
                    <strong>
                      GOVIND NAGAR, NASHIK
                    </strong>
                    .
                  </li>
                  <li>
                    Close proximity to City Centre Mall as well as daily commercial conveniences.
                  </li>
                  <li>
                    15 minutes' drive from Ozar International Airport.
                  </li>
                  <li>
                    2 minutes' drive from Mahamarg Bus Stand and Mumbai Naka (Mumbai-Agra Highway).
                  </li>
                  <li>
                    Railway Station accessible within 20 minutes.
                  </li>
                  <li>
                    Easy and quick connectivity to Airport, Bus Stop, Malls, Hospitals, Schools, and Hotels.
                  </li>
                  <li>
                    Walk to work concept — strategic proximity to prime corporate hubs.
                  </li>
                  <li>
                    Access Roads: 12 Meter (40 feet) wide main access road.
                  </li>
                  <li>
                    Star Hotel: 10 minutes' drive from Hotel Taj Gateway, Nashik.
                  </li>
                </ul>
              </div>
              <div className="bliss-feature-card">
                <h3 className="bliss-card-header-tag">
                  Optimizing Function in Design
                </h3>
                <ul className="bliss-feature-list" style={{ marginBottom: "24px" }}>
                  <li>
                    {"Orientation of tower & open spaces designed to achieve absolute privacy, natural light & cross-ventilation to all apartments."}
                  </li>
                  <li>
                    {"Building structure, basement, service installations, walkways & driveways integrated at the micro-level."}
                  </li>
                </ul>
                <h3 className="bliss-card-header-tag">
                  Minimizing Cost in Design
                </h3>
                <ul className="bliss-feature-list">
                  <li>
                    Clean line modern architecture with minimum redundancies.
                  </li>
                  <li>
                    {"Micro-level & methodically planned locations of private & public spaces."}
                  </li>
                  <li>
                    {"Optimum layout & integrated network of MEP engineering services."}
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
        <section className="bliss-amenities-section" id="amenities">
          <div className="bliss-amenities-container">
            <div className="bliss-amenities-hero-text">
              <h2 className="bliss-amenities-quote">
                The outside ambience is as important as the one inside, so at The Avenue Bliss the external amenities do reflect a well-planned layout and much more...
              </h2>
              <p className="bliss-amenities-quote-sub">
                Rooftop Living Experience
              </p>
            </div>
            <div className="bliss-amenity-master-showcase">
              <img src="/assets/bliss-amenities/bliss-amenity-aerial.jpg" alt="The Avenue Bliss Rooftop Sky Recreation Master Visual" />
              <div className="bliss-amenity-master-caption">
                <h4>
                  Rooftop Sky Deck • Landscaped Leisure Horizon
                </h4>
                <span style={{ fontSize: "0.85rem", color: "#666", fontWeight: "600" }}>
                  Panoramic Open Air Recreation
                </span>
              </div>
            </div>
            <div className="bliss-amenities-tiles-grid">
              <div className="bliss-amenity-tile">
                <img src="/assets/bliss-amenities/bliss-amenity-pergola.jpg" alt="Sit Out & Pergola Cabana" />
                <div className="bliss-amenity-overlay">
                  <h4 className="bliss-amenity-name">
                    Pergola Cabana Lounge
                  </h4>
                  <p className="bliss-amenity-desc">
                    Designer wooden pergola deck with comfortable outdoor sofas.
                  </p>
                </div>
              </div>
              <div className="bliss-amenity-tile">
                <img src="/assets/bliss-amenities/bliss-amenity-yoga.jpg" alt="Yoga & Meditation Deck" />
                <div className="bliss-amenity-overlay">
                  <h4 className="bliss-amenity-name">
                    {"Yoga & Aerobics Deck"}
                  </h4>
                  <p className="bliss-amenity-desc">
                    Open-air morning meditation deck on soft synthetic lawn.
                  </p>
                </div>
              </div>
              <div className="bliss-amenity-tile">
                <img src="/assets/bliss-amenities/bliss-amenity-sitout.jpg" alt="Umbrella Sit-Outs" />
                <div className="bliss-amenity-overlay">
                  <h4 className="bliss-amenity-name">
                    Umbrella Sit-Outs
                  </h4>
                  <p className="bliss-amenity-desc">
                    Private shade alcoves for evening coffee and sunset reading.
                  </p>
                </div>
              </div>
              <div className="bliss-amenity-tile">
                <img src="/assets/bliss-amenities/bliss-amenity-track.jpg" alt="Perimeter Jogging Track" />
                <div className="bliss-amenity-overlay">
                  <h4 className="bliss-amenity-name">
                    Perimeter Jogging Track
                  </h4>
                  <p className="bliss-amenity-desc">
                    Paved continuous walking and fitness jogging circuit.
                  </p>
                </div>
              </div>
              <div className="bliss-amenity-tile">
                <img src="/assets/bliss-amenities/bliss-amenity-play.jpg" alt="Children's Play Turf" />
                <div className="bliss-amenity-overlay">
                  <h4 className="bliss-amenity-name">
                    Children's Play Area
                  </h4>
                  <p className="bliss-amenity-desc">
                    Safe, secure elevated play ground with fresh breezes.
                  </p>
                </div>
              </div>
              <div className="bliss-amenity-tile">
                <img src="/assets/bliss-amenities/bliss-amenity-seating.jpg" alt="Garden Seating Alcoves" />
                <div className="bliss-amenity-overlay">
                  <h4 className="bliss-amenity-name">
                    Senior Citizen Benches
                  </h4>
                  <p className="bliss-amenity-desc">
                    Perimeter garden seating with architectural illumination.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="bliss-plans-section" id="floor-plans">
          <div className="bliss-plans-container">
            <div className="bliss-plans-header">
              <span className="bliss-section-eyebrow">
                Architectural Excellence
              </span>
              <h2 className="bliss-plans-title">
                {"Elegant & Planned Residences"}
              </h2>
              <p className="bliss-plans-subtitle">
                Inspect the original authentic floor plans from the official brochure. Click any plan to open full-resolution inspection mode.
              </p>
            </div>
            <div className="bliss-plans-three-cards">
              <div className="bliss-plan-glass-card" onClick={(event) => { openModal('/assets/bliss-brochure/page_3.png', '1st to 6th Typical Floor Plan (2 & 3 BHK)') }}>
                <div className="bliss-plan-img-holder">
                  <img src="/assets/bliss-brochure/page_3.png" alt="1st to 6th Typical Floor Plan" />
                </div>
                <h3 className="bliss-plan-card-title">
                  Typical Floor Grid
                </h3>
                <p className="bliss-plan-card-specs">
                  {"1st to 6th Floors • 1078, 1114, 1396 & 1434 Sq.Ft"}
                </p>
                <span className="bliss-plan-zoom-indicator">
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
              <div className="bliss-plan-glass-card" onClick={(event) => { openModal('/assets/bliss-brochure/page_4.png', '7th Floor Plan & Luxury Penthouses') }}>
                <div className="bliss-plan-img-holder">
                  <img src="/assets/bliss-brochure/page_4.png" alt="7th Floor Plan" />
                </div>
                <h3 className="bliss-plan-card-title">
                  7th Floor Layout
                </h3>
                <p className="bliss-plan-card-specs">
                  {"Penthouse Floor • 1078, 1114, 1870 & 1922 Sq.Ft"}
                </p>
                <span className="bliss-plan-zoom-indicator">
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
              <div className="bliss-plan-glass-card" onClick={(event) => { openModal('/assets/bliss-brochure/page_5.png', '4 BHK Customization Options (Option 1 & 2)') }}>
                <div className="bliss-plan-img-holder">
                  <img src="/assets/bliss-brochure/page_5.png" alt="4 BHK Customization Options" />
                </div>
                <h3 className="bliss-plan-card-title">
                  4 BHK Custom Options
                </h3>
                <p className="bliss-plan-card-specs">
                  {"Option 1 & Option 2 • 2,198.00 Sq.Ft"}
                </p>
                <span className="bliss-plan-zoom-indicator">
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
            <div className="bliss-download-row">
              <a href="/assets/brochures/the-avenue-bliss.pdf" download="The-Avenue-Bliss-Brochure.pdf" className="bliss-download-btn" id="blissDownloadBtn" title="Download Official Brochure PDF">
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
        <section className="bliss-contact-section" id="contact">
          <div className="bliss-contact-container">
            <div className="bliss-contact-grid">
              <div className="bliss-contact-info-col">
                <h3>
                  Address
                </h3>
                <div className="bliss-contact-block">
                  <p>
                    <strong>
                      Site Address:
                    </strong>
                  </p>
                  <p>
                    S. No. 788, Chowk No. 4, Behind Prakash Petrol Pump, Govind Nagar, Nashik.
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
                <div className="bliss-contact-block">
                  <p>
                    <a href="tel:7277995566" className="bliss-contact-link">
                      <span>
                        📞 Bliss Contact Number: +91 7277995566
                      </span>
                    </a>
                  </p>
                  <p>
                    <span className="bliss-contact-link">
                      <span>
                        📞 IVR Number:{" "}
                        <a href="tel:9373632323" className="bliss-contact-inline-link">
                          9373632323
                        </a>
                        {" "}/{" "}
                        <a href="tel:7277995566" className="bliss-contact-inline-link">
                          7277995566
                        </a>
                      </span>
                    </span>
                  </p>
                  <p>
                    <a href="mailto:theavenuensk@gmail.com" className="bliss-contact-link">
                      <span>
                        ✉️ theavenuensk@gmail.com
                      </span>
                    </a>
                  </p>
                </div>
                <div className="bliss-rera-badge">
                  MahaRERA Reg. No: P51600034057
                </div>
              </div>
              <div className="bliss-map-col">
                <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3749.697491753556!2d73.76562087595778!3d19.979188023348123!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bddeb65dbd6a133%3A0xe543fa00cb3e51d9!2sThe%20Avenue%20Builders%20%26%20Developers!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="The Avenue Bliss Site Map"></iframe>
              </div>
              <div className="bliss-form-col">
                <form id="blissInquiryForm" onSubmit={b.onSubmit}>
                  <input type="text" id="blissName" className="bliss-form-input" placeholder="Name" required />
                  {" "}
                  <input type="email" id="blissEmail" className="bliss-form-input" placeholder="Email" required />
                  {" "}
                  <input type="tel" id="blissPhone" className="bliss-form-input" placeholder="Contact No" required />
                  <textarea id="blissMessage" className="bliss-form-textarea" placeholder="Message" rows="4"></textarea>
                  <button type="submit" className="bliss-form-submit-btn">
                    Send
                  </button>
                  <div id="blissFormFeedback" className={`bliss-form-feedback ${b.feedback.text ? 'success' : ''}`}>{b.feedback.text}</div>
                </form>
              </div>
            </div>
          </div>
        </section>
      </div>
      <a href="#home" className={`bliss-back-to-top ${b.backVisible ? 'visible' : ''}`} id="blissBackToTop" aria-label="Back to Top">
        <svg viewBox="0 0 24 24">
          <path d="M7.41 15.41L12 10.83l4.59 4.58L18 14l-6-6-6 6z"></path>
        </svg>
      </a>
      <div className={`bliss-modal ${b.modal.open ? 'open' : ''}`} id="blissModal" onClick={b.onModalBackdropClick}>
        <div className="bliss-modal-content">
          <button type="button" className="bliss-modal-close" onClick={(event) => { closeModal() }}>
            ×
          </button>
          {" "}
          <img id="blissModalImg" alt="Full-Screen Floor Plan" className="bliss-modal-img" src={b.modal.src || undefined} />
          <h3 id="blissModalTitle" className="bliss-modal-title">{b.modal.title}</h3>
          <div style={{ marginTop: "14px" }}>
            <a id="blissModalDownload" download="" className="bliss-download-btn" style={{ padding: "10px 22px", fontSize: "0.8rem" }} href={b.modal.src || undefined}>
              Download This Plan
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
