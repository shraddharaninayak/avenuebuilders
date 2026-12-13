import usePage from '../hooks/usePage';
import useBrochure from '../hooks/useBrochure';
import { Link } from 'react-router-dom';
import css from '../styles/brochure-flora.css?inline';

export default function Flora() {
  usePage({ title: "The Avenue Flora | Digital Brochure | The Avenue Builders & Developers Nashik", description: "Explore The Avenue Flora: A New Era of Affordability. Premium Showrooms & Corporate Offices at Old Gangapur Naka, Nashik. Interactive digital brochure featuring authentic floor plans, specifications, and connectivity.", bodyClass: "flora-digital-brochure-page" });
  const b = useBrochure({"initialSection":"home","defaultTitle":"","message":"Your inquiry for The Avenue Flora has been received. Our corporate leasing team will contact you shortly.","p":"flora","sectionSelector":"#floraMain section","offset":200,"smoothNav":true,"lockBodyOnMenu":false,"spyOnMount":false,"planModal":false,"formKind":"B"});
  const { openModal, closeModal } = b;

  return (
    <>
      <style>{css}</style>
      <aside className={`flora-sidebar ${b.menuOpen ? 'open' : ''}`} id="floraSidebar">
        <div className="flora-sidebar-brand">
          <div className="flora-emblem-wrap" title="The Avenue Flora">
            <img src="/assets/logo-avenue-flora.png" alt="The Avenue Flora Logo" className="flora-emblem-img" />
          </div>
          <h2 className="flora-brand-title">
            The Avenue Flora
          </h2>
          <p className="flora-brand-sub">
            Old Gangapur Naka, Nashik
          </p>
        </div>
        <ul className="flora-nav-list" id="floraNavList">
          <li className="flora-nav-item">
            <a href="#home" className={`flora-nav-link ${b.activeSection === "home" ? 'active' : ''}`} data-section="home" onClick={b.onNavClick}>
              Home
            </a>
          </li>
          <li className="flora-nav-item">
            <a href="#about" className={`flora-nav-link ${b.activeSection === "about" ? 'active' : ''}`} data-section="about" onClick={b.onNavClick}>
              About
            </a>
          </li>
          <li className="flora-nav-item">
            <a href="#features" className={`flora-nav-link ${b.activeSection === "features" ? 'active' : ''}`} data-section="features" onClick={b.onNavClick}>
              Features
            </a>
          </li>
          <li className="flora-nav-item">
            <a href="#floor-plans" className={`flora-nav-link ${b.activeSection === "floor-plans" ? 'active' : ''}`} data-section="floor-plans" onClick={b.onNavClick}>
              Floor Plans
            </a>
          </li>
          <li className="flora-nav-item">
            <a href="#contact" className={`flora-nav-link ${b.activeSection === "contact" ? 'active' : ''}`} data-section="contact" onClick={b.onNavClick}>
              {"Location & Contact"}
            </a>
          </li>
        </ul>
        <div className="flora-sidebar-footer">
          <Link to="/projects#flora" className="flora-return-btn">
            <span>
              ← Return to Website
            </span>
          </Link>
        </div>
      </aside>
      <header className="flora-mobile-bar" id="floraMobileBar">
        <a href="#home" className="flora-mobile-brand">
          <div className="flora-mobile-brand-emblem">
            <img src="/assets/logo-avenue-flora.png" alt="Flora Logo" />
          </div>
          <span className="flora-mobile-brand-text">
            The Avenue Flora
          </span>
        </a>
        {" "}
        <button type="button" className="flora-mobile-toggle" id="floraMobileToggle" aria-label="Toggle Navigation Menu" onClick={b.toggleMenu}>
          <span></span>
          {" "}
          <span></span>
          {" "}
          <span></span>
        </button>
      </header>
      <div className={`flora-sidebar-backdrop ${b.menuOpen ? 'active' : ''}`} id="floraBackdrop" onClick={b.closeMenu}></div>
      <div className="flora-main-wrapper" id="floraMain">
        <section className="flora-hero-section" id="home">
          <div className="flora-hero-overlay"></div>
          <div className="flora-hero-card">
            <p className="flora-hero-tagline">
              A New Era of Affordability
            </p>
            <h1 className="flora-hero-title">
              The Avenue Flora
            </h1>
            <p className="flora-hero-subtitle">
              {"Showrooms & Corporate Offices"}
            </p>
            <div className="flora-hero-meta-badges">
              <span className="flora-meta-badge highlight">
                Old Gangapur Naka • Nashik
              </span>
              {" "}
              <span className="flora-meta-badge">
                Ground + 7 Commercial Landmark
              </span>
              {" "}
              <span className="flora-meta-badge">
                MahaRERA: P51600047890
              </span>
            </div>
          </div>
        </section>
        <section className="flora-about-section" id="about">
          <div className="flora-about-grid">
            <div className="flora-about-media">
              <img src="/assets/flora-elevation-hd.jpg" alt="The Avenue Flora Architectural Elevation" />
            </div>
            <div className="flora-about-content">
              <span className="flora-section-eyebrow">
                Commercial Prestige
              </span>
              <h2 className="flora-about-heading">
                Step into a World of Opportunities
              </h2>
              <p className="flora-about-subheading">
                {"Showrooms & Corporate Office Suites"}
              </p>
              <p className="flora-lead-text">
                Welcome to a world of elegance, opportunities and dreams that blossom. Here, amidst the vibrant life of{" "}
                <strong>
                  OLD GANGAPUR NAKA, NASHIK
                </strong>
                , we invite you to join us on a journey where aspirations find their wings, and business meets prosperity. Experience{" "}
                <strong>
                  The Avenue Flora — A New Era of Affordability
                </strong>
                .
              </p>
              <p className="flora-body-text">
                {"The Avenue Flora is an iconic commercial destination, setting new standards in luxury commercial lifestyle. Located at the landmark Gangapur Naka in the heart of the city, it is minutes from CBS & College Road. Marked by contemporary modern architecture keeping in sync with the sleek lines of the facade."}
              </p>
              <ul className="flora-feature-bullets">
                <li className="flora-bullet-item">
                  <span className="flora-bullet-icon">
                    ✓
                  </span>
                  {" "}
                  <span>
                    15.00 M Main Road Frontage
                  </span>
                </li>
                <li className="flora-bullet-item">
                  <span className="flora-bullet-icon">
                    ✓
                  </span>
                  {" "}
                  <span>
                    9.00 M Side Road Access
                  </span>
                </li>
                <li className="flora-bullet-item">
                  <span className="flora-bullet-icon">
                    ✓
                  </span>
                  {" "}
                  <span>
                    Double Height Showrooms
                  </span>
                </li>
                <li className="flora-bullet-item">
                  <span className="flora-bullet-icon">
                    ✓
                  </span>
                  {" "}
                  <span>
                    High-Speed Automatic Lifts
                  </span>
                </li>
                <li className="flora-bullet-item">
                  <span className="flora-bullet-icon">
                    ✓
                  </span>
                  {" "}
                  <span>
                    {"Basement & Ground Parking Ramps"}
                  </span>
                </li>
                <li className="flora-bullet-item">
                  <span className="flora-bullet-icon">
                    ✓
                  </span>
                  {" "}
                  <span>
                    Offices with Private Balconies
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </section>
        <section className="flora-features-section" id="features">
          <div className="flora-features-container">
            <div className="flora-features-header">
              <span className="flora-section-eyebrow">
                Strategic Advantage
              </span>
              <h2 className="flora-features-title">
                {"Connectivity & Architectural Excellence"}
              </h2>
            </div>
            <div className="flora-features-grid">
              <div className="flora-feature-card">
                <h3 className="flora-card-header-tag">
                  {"Prime Location & Connectivity"}
                </h3>
                <ul className="flora-feature-list">
                  <li>
                    Located at the prestigious landmark{" "}
                    <strong>
                      OLD GANGAPUR NAKA
                    </strong>
                    , in the bustling heart of Nashik.
                  </li>
                  <li>
                    Minutes from{" "}
                    <strong>
                      CBS (Central Bus Stand)
                    </strong>
                    {" "}and the vibrant{" "}
                    <strong>
                      College Road
                    </strong>
                    {" "}shopping district.
                  </li>
                  <li>
                    Dual road corner accessibility:{" "}
                    <strong>
                      15.00 Meter main arterial road
                    </strong>
                    {" "}and{" "}
                    <strong>
                      9.00 Meter wide secondary road
                    </strong>
                    .
                  </li>
                  <li>
                    Close proximity to{" "}
                    <strong>
                      Dongre Vasatigruh Ground
                    </strong>
                    , Pramod Mahajan Garden, and Chopada Lawns.
                  </li>
                  <li>
                    Immediate walking access to Vihar Misal, Jankalyan Blood Bank, and premier financial institutes.
                  </li>
                  <li>
                    Unrivalled pedestrian footfall and high-visibility vehicular frontage for retail showrooms.
                  </li>
                  <li>
                    Convenient, smooth connectivity to Gangapur Road, Canada Corner, and Mumbai-Agra Highway.
                  </li>
                </ul>
              </div>
              <div className="flora-feature-card">
                <h3 className="flora-card-header-tag">
                  Commercial Infrastructure
                </h3>
                <ul className="flora-feature-list">
                  <li>
                    Distinctive glass curtain wall facade delivering an imposing, modern corporate identity.
                  </li>
                  <li>
                    Expansive ground and first floor retail showrooms with maximized glazed display frontage.
                  </li>
                  <li>
                    Independent{" "}
                    <strong>
                      Wing A and Wing B
                    </strong>
                    {" "}entrance lobbies with dedicated high-speed automatic elevators.
                  </li>
                  <li>
                    Spacious 6-foot wide central distribution corridors ensuring effortless visitor circulation.
                  </li>
                  <li>
                    Corporate suites on 2nd to 7th floors engineered with private balconies and uninhibited natural light.
                  </li>
                  <li>
                    Dedicated ramp access to multi-level basement parking plus ample surface vehicular parking.
                  </li>
                  <li>
                    Advanced fire-fighting network, electrical transformer backup, and 24x7 security surveillance infrastructure.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
        <section className="flora-plans-section" id="floor-plans">
          <div className="flora-plans-container">
            <div className="flora-plans-header">
              <span className="flora-section-eyebrow">
                Architectural Excellence
              </span>
              <h2 className="flora-plans-title">
                {"Commercial & Corporate Layouts"}
              </h2>
              <p className="flora-plans-subtitle">
                Inspect the official authentic floor plans from The Avenue Flora commercial brochure. Click any plan to open full-resolution inspection mode.
              </p>
            </div>
            <div className="flora-plans-three-cards">
              <div className="flora-plan-glass-card" onClick={(event) => { openModal('/assets/flora-brochure/page_3.png', 'Ground Floor Plan • Showrooms 01 to 08') }}>
                <div className="flora-plan-img-holder">
                  <img src="/assets/flora-brochure/page_3.png" alt="The Avenue Flora Ground Floor Plan" />
                </div>
                <h3 className="flora-plan-card-title">
                  Ground Floor Plan
                </h3>
                <p className="flora-plan-card-specs">
                  Showrooms 01 to 08 • 15.00 M Road Frontage • Ramp to Basement
                </p>
                <span className="flora-plan-zoom-indicator">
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
              <div className="flora-plan-glass-card" onClick={(event) => { openModal('/assets/flora-brochure/page_4.png', '1st Floor Plan • Showrooms & Corporate Offices') }}>
                <div className="flora-plan-img-holder">
                  <img src="/assets/flora-brochure/page_4.png" alt="The Avenue Flora 1st Floor Plan" />
                </div>
                <h3 className="flora-plan-card-title">
                  1st Floor Plan
                </h3>
                <p className="flora-plan-card-specs">
                  {"First Floor Showrooms • Offices 01, 02, 03 • Wing A & B Lobbies"}
                </p>
                <span className="flora-plan-zoom-indicator">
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
              <div className="flora-plan-glass-card" onClick={(event) => { openModal('/assets/flora-brochure/page_5.png', '2nd to 7th Floor Plan • Corporate Offices 01 to 06') }}>
                <div className="flora-plan-img-holder">
                  <img src="/assets/flora-brochure/page_5.png" alt="The Avenue Flora 2nd to 7th Floor Plan" />
                </div>
                <h3 className="flora-plan-card-title">
                  2nd to 7th Floor Plan
                </h3>
                <p className="flora-plan-card-specs">
                  Corporate Offices 01 to 06 • Private Balconies • 6' Wide Passages
                </p>
                <span className="flora-plan-zoom-indicator">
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
            <div className="flora-download-row">
              <a href="/assets/brochures/The Avenue Flora Commercial.pdf" download="The-Avenue-Flora-Commercial-Brochure.pdf" className="flora-download-btn" id="floraDownloadBtn" title="Download Official Brochure PDF">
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
        <section className="flora-contact-section" id="contact">
          <div className="flora-contact-container">
            <div className="flora-contact-grid">
              <div className="flora-contact-info-col">
                <h3>
                  Address
                </h3>
                <div className="flora-contact-block">
                  <p>
                    <strong>
                      Site Address:
                    </strong>
                  </p>
                  <p>
                    Old Gangapur Naka, Behind Vihar Misal, Gangapur Road, Nashik 422013.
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
                <div className="flora-contact-block">
                  <p>
                    <a href="tel:9699006377" className="flora-contact-link">
                      <span>
                        📞 +91 9699006377
                      </span>
                    </a>
                  </p>
                  <p>
                    <a href="tel:7277995566" className="flora-contact-link">
                      <span>
                        📞 +91 7277995566
                      </span>
                    </a>
                  </p>
                  <p>
                    <a href="mailto:theavenuensk@gmail.com" className="flora-contact-link">
                      <span>
                        ✉️ theavenuensk@gmail.com
                      </span>
                    </a>
                  </p>
                </div>
                <div className="flora-rera-badge">
                  MahaRERA Reg. No: Applied for / P51600047890
                </div>
              </div>
              <div className="flora-map-col">
                <div className="flora-map-col-header">
                  <span>
                    Site Location • Old Gangapur Naka
                  </span>
                </div>
                <div className="flora-map-thumb-wrap" onClick={(event) => { openModal('/assets/flora-brochure/page_7.png', 'The Avenue Flora • Location Landmark Map') }} title="Click to view full Route Map">
                  <img src="/assets/flora-location-map-hd.jpg" alt="The Avenue Flora Location Map" />
                  {" "}
                  <span className="flora-map-thumb-badge">
                    Click to Enlarge Map
                  </span>
                </div>
                <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3748.887588079208!2d73.77457787595856!3d19.998634922238474!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bddeb65dbd6a133%3A0xe543fa00cb3e51d9!2sGangapur%20Rd%2C%20Nashik%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="The Avenue Flora Site Location Map"></iframe>
              </div>
              <div className="flora-form-col">
                <form id="floraInquiryForm" onSubmit={b.onSubmit}>
                  <input type="text" id="floraName" className="flora-form-input" placeholder="Name" required />
                  {" "}
                  <input type="email" id="floraEmail" className="flora-form-input" placeholder="Email" required />
                  {" "}
                  <input type="tel" id="floraPhone" className="flora-form-input" placeholder="Contact No" required />
                  <textarea id="floraMessage" className="flora-form-textarea" placeholder="Message / Space Requirements" rows="4"></textarea>
                  <button type="submit" className="flora-form-submit-btn">
                    Send Inquiry
                  </button>
                  <div id="floraFormFeedback" className={`flora-form-feedback ${b.feedback.text ? 'success' : ''}`}>{b.feedback.text}</div>
                </form>
              </div>
            </div>
          </div>
        </section>
      </div>
      <a href="#home" className={`flora-back-to-top ${b.backVisible ? 'visible' : ''}`} id="floraBackToTop" aria-label="Back to Top">
        <svg viewBox="0 0 24 24">
          <path d="M7.41 15.41L12 10.83l4.59 4.58L18 14l-6-6-6 6z"></path>
        </svg>
      </a>
      <div className={`flora-modal ${b.modal.open ? 'open' : ''}`} id="floraModal" onClick={b.onModalBackdropClick}>
        <div className="flora-modal-content">
          <button type="button" className="flora-modal-close" onClick={(event) => { closeModal() }}>
            ×
          </button>
          {" "}
          <img id="floraModalImg" alt="Full-Screen Floor Plan" className="flora-modal-img" src={b.modal.src || undefined} />
          <h3 id="floraModalTitle" className="flora-modal-title">{b.modal.title}</h3>
          <div style={{ marginTop: "14px" }}>
            <a id="floraModalDownload" download="" className="flora-download-btn" style={{ padding: "10px 22px", fontSize: "0.8rem" }} href={b.modal.src || undefined}>
              Download This Plan
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
