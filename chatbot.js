/**
 * THE AVENUE | LIVE ASSISTANCE — Interactive AI-Powered Concierge
 * - Guided flows modeled on reference workflow: Property Enquiry (Residential 2/3/4 BHK, Commercial, NA Plots),
 *   Project Detail Cards + "Explore This Project", Inline Contact + Real OTP Verification Form,
 *   Resale/Rental, Joint Venture, Jobs
 * - Natural-language Q&A powered securely via backend POST /api/chat
 * - Connects directly to /api/otp/send, /api/otp/verify, and /api/enquiries (SQLite DB)
 */
(function initAvenueLiveAssistance() {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  if (document.getElementById('aveChatRoot')) return;

  const STORAGE_KEY = 'tabd_live_assist_v2';
  const WELCOME_MSG =
    'Welcome to The Avenue! Discover thoughtfully designed residences and premium commercial spaces in Nashik. How may I assist you today?';
  const GREETING_MSG = 'Greetings! How may I assist you today?';

  const INITIAL_OPTIONS = [
    { label: 'Looking for a Property', action: 'flow_property' },
    { label: 'Looking for Resale or Rental', action: 'flow_resale_rental' },
    { label: 'Joint Venture', action: 'flow_joint_venture' },
    { label: 'Looking for a Job', action: 'flow_job' }
  ];

  // Verified Project Registry sourced directly from projects.html & brochure pages (Zero invented facts)
  const PROJECTS = {
    urbania: {
      key: 'urbania',
      name: 'The Avenue Urbania',
      enquiryValue: 'The Avenue Urbania (3 & 4 BHK)',
      propertyType: 'Residential',
      location: 'Tidke Colony Rd, Parijat Nagar, Nashik',
      configuration: '3 & 4 BHK Sky Residences (Twin 20-Storey Towers)',
      description: 'Tiered celebrity lifestyle residences featuring Four Tiers of Living across twin 20-storey towers in prime Parijat Nagar.',
      amenities: 'Tier I Sky Residences, Tier II Ground Community, Tier III Recreational Club, Tier IV Sky Green Carpet Terrace with infinity pool',
      status: 'Ongoing',
      reraText: 'Registered (Approved Master Dev.)',
      reraUrl: 'https://maharera.maharashtra.gov.in/',
      url: 'urbania.html'
    },
    milestone: {
      key: 'milestone',
      name: 'The Avenue Milestone',
      enquiryValue: 'The Avenue Milestone',
      propertyType: 'Residential',
      location: 'Karmayogi Nagar, Nashik',
      configuration: '4.5 BHK Prestigious Residences & Ground Street Commercial Showrooms',
      description: "Nashik's first-ever 4.5 BHK prestigious residences across twin high-rise towers with unprecedented 12.5 ft ceiling heights and expansive living salons.",
      amenities: '12.5 ft floor-to-ceiling height, 50+ lifestyle experiences, rooftop social avenues, and street-facing commercial showrooms',
      status: 'Ongoing',
      reraText: 'P51600053718 (Wing A — Registered)',
      reraUrl: 'https://maharera.maharashtra.gov.in/',
      url: 'milestone.html'
    },
    classico: {
      key: 'classico',
      name: 'The Avenue Classico',
      enquiryValue: 'The Avenue Classico',
      propertyType: 'Residential',
      location: 'Karmayogi Nagar, R.D. Circle, Nashik',
      configuration: '4 BHK Smart Homes (1 Floor • 1 Royal Family)',
      description: 'Premium 4 BHK smart homes inspired by Roman classical architecture featuring single-family private floor living and corner road frontage.',
      amenities: 'Dual high-speed elevators, smart home automation, private floor exclusivity, corner frontage at R.D. Circle',
      status: 'Ongoing',
      reraText: 'Registration in Process',
      reraUrl: 'https://maharera.maharashtra.gov.in/',
      url: 'classico.html'
    },
    aaryana: {
      key: 'aaryana',
      name: 'The Avenue Aaryana',
      enquiryValue: 'The Avenue Aaryana',
      propertyType: 'Residential',
      location: 'R.D. Circle, Karmayogi Nagar, Nashik',
      configuration: 'Exclusive 3 BHK Luxury Apartments (2 Units Per Floor)',
      description: 'Modern luxury 3 BHK apartments offering low-density living with just 2 residences per floor near R.D. Circle, Karmayogi Nagar.',
      amenities: 'Private & common rooftop terraces, 3-tier security, spacious decks, and prime Karmayogi Nagar connectivity',
      status: 'Ongoing',
      reraText: 'P51600053718 (Registered)',
      reraUrl: 'https://maharera.maharashtra.gov.in/',
      url: 'aaryana.html'
    },
    aura: {
      key: 'aura',
      name: 'The Avenue Aura',
      enquiryValue: 'The Avenue Aura',
      propertyType: 'Residential',
      location: 'Govind Nagar, Nashik',
      configuration: 'Limited Edition 3 & 4 BHK Luxury Residences',
      description: 'Completed architectural residential landmark in Govind Nagar crafted for timeless family comfort and refined living.',
      amenities: 'Grand entrance promenade, 45+ ground & rooftop amenities, landscaped leisure spaces',
      status: 'Ready Possession / Completed',
      reraText: 'P51600031033 (Registered)',
      reraUrl: 'https://maharera.maharashtra.gov.in/',
      url: 'aura.html'
    },
    bliss: {
      key: 'bliss',
      name: 'The Avenue Bliss',
      enquiryValue: 'The Avenue Bliss',
      propertyType: 'Residential',
      location: 'Govind Nagar, Nashik',
      configuration: 'Limited Edition 2 & 3 BHK Homes',
      description: 'Completed serene residential development in Govind Nagar blending peaceful living with family-friendly amenities.',
      amenities: "Landscaped rooftop gardens, children's play area, video door phone security, common power backup",
      status: 'Delivered / Completed',
      reraText: 'P51600034057 (Registered)',
      reraUrl: 'https://maharera.maharashtra.gov.in/',
      url: 'bliss.html'
    },
    grandeur: {
      key: 'grandeur',
      name: 'The Avenue Grandeur',
      enquiryValue: 'The Avenue Grandeur',
      propertyType: 'Residential',
      location: 'Beside Jogging Track, Karmayogi Nagar, Nashik',
      configuration: 'Delivered Residential Residences',
      description: 'Delivered residential landmark adjacent to Govind Nagar Jogging Track with premium architectural design and joyous community spaces.',
      amenities: 'Community leisure spaces, landscaped frontage, prime Karmayogi Nagar address',
      status: 'Delivered / Completed',
      reraText: 'Information Unavailable (Not Available)',
      reraUrl: '',
      url: 'projects.html#grandeur'
    },
    casa: {
      key: 'casa',
      name: 'The Avenue Casa',
      enquiryValue: 'The Avenue Casa',
      propertyType: 'Residential',
      location: 'Opp. Karandikar Hospital, Govind Nagar, Nashik',
      configuration: 'Delivered Residential Homes',
      description: 'A calm, well-connected residential development providing peaceful domestic serenity in the heart of Govind Nagar.',
      amenities: 'Residential neighborhood connectivity, modern civic specifications',
      status: 'Delivered / Completed',
      reraText: 'Information Unavailable (Not Available)',
      reraUrl: '',
      url: 'projects.html#casa'
    },
    one: {
      key: 'one',
      name: 'The Avenue One',
      enquiryValue: 'The Avenue One',
      propertyType: 'Residential',
      location: 'Behind Ganapati Temple, Govind Nagar, Nashik',
      configuration: 'Delivered Residential Landmark',
      description: 'A testament to Avenue craftsmanship and punctuality behind Ganapati Temple with full occupancy and happy residents.',
      amenities: 'Established neighborhood, quality architectural construction',
      status: 'Delivered / Completed',
      reraText: 'Information Unavailable (Not Available)',
      reraUrl: '',
      url: 'projects.html#one'
    },
    viraj: {
      key: 'viraj',
      name: 'Viraj Avenue',
      enquiryValue: 'Viraj Avenue',
      propertyType: 'Commercial',
      location: 'Opp. Bali Mandir, Panchavati Annex, Nashik',
      configuration: 'Modern Offices, Showrooms, Shops, Banquet Hall & Hospital',
      description: 'Upcoming signature commercial & institutional hub featuring wide 60M D.P. Road frontage opposite Bali Mandir in Panchavati Annex.',
      amenities: '60M D.P. Road visibility, high-street retail showrooms, office levels, banquet hall & hospital suites',
      status: 'Upcoming',
      reraText: 'Not Available (Upcoming — Not Registered)',
      reraUrl: '',
      url: 'viraj.html'
    },
    flora: {
      key: 'flora',
      name: 'The Avenue Flora',
      enquiryValue: 'The Avenue Flora',
      propertyType: 'Commercial',
      location: 'Old Gangapur Naka, Nashik',
      configuration: 'Ground Showroom Floor & Corporate Office Suites (G+7)',
      description: 'Delivered commercial landmark in Old Gangapur Naka tailored for prestigious showrooms and modern corporate offices.',
      amenities: 'Expansive ground showroom floor, fitness center, multi-tier corporate office grids',
      status: 'Delivered / Completed',
      reraText: 'P51600047890 (Registered)',
      reraUrl: 'https://maharera.maharashtra.gov.in/',
      url: 'flora.html'
    },
    commercial: {
      key: 'commercial',
      name: 'The Avenue Commercial',
      enquiryValue: 'The Avenue Commercial',
      propertyType: 'Commercial',
      location: 'Govind Nagar, Nashik',
      configuration: 'Exclusive Corporate Offices & Showroom Spaces',
      description: 'Delivered business landmark in Govind Nagar offering high-visibility commercial suites and modern corporate infrastructure.',
      amenities: 'Prime roadside frontage, dedicated corporate suites, showroom floor infrastructure',
      status: 'Delivered / Completed',
      reraText: 'P51600022704 (Registered)',
      reraUrl: 'https://maharera.maharashtra.gov.in/',
      url: 'commercial.html'
    },
    nx: {
      key: 'nx',
      name: 'The Avenue NX',
      enquiryValue: 'The Avenue NX',
      propertyType: 'Commercial',
      location: 'Plot 19 & 20, Chowk #3, Govind Nagar, Nashik',
      configuration: 'Delivered Commercial & Retail Spaces',
      description: 'A signature commercial address delivered with exceptional build quality, housing thriving business enterprises and retail establishments.',
      amenities: 'High-street commercial frontage, retail & office spaces',
      status: 'Delivered / Completed',
      reraText: 'Information Unavailable (Not Available)',
      reraUrl: '',
      url: 'projects.html#nx'
    },
    pathardi_nx: {
      key: 'pathardi_nx',
      name: 'Pathardi Vadner NX',
      enquiryValue: 'Completed NA Plots (Pathardi / Indira Nagar)',
      propertyType: 'Residential',
      location: 'Pathardi - Vadner Road, Nashik',
      configuration: 'Clear-Title Residential NA Plots',
      description: 'Masterfully engineered residential plotted layout offering clear-title NA plots along the flourishing Pathardi-Vadner growth corridor.',
      amenities: 'Wide internal avenue roads, civic infrastructure, arterial connectivity',
      status: 'Delivered / Completed',
      reraText: 'Clear Title NA Plots (Information Unavailable)',
      reraUrl: '',
      url: 'projects.html#pathardi-vadner-nx'
    },
    indira_nx: {
      key: 'indira_nx',
      name: 'Indira Nagar NX',
      enquiryValue: 'Completed NA Plots (Pathardi / Indira Nagar)',
      propertyType: 'Residential',
      location: 'Indira Nagar Annex, Nashik',
      configuration: 'Demarcated Residential NA Plots',
      description: 'Prestigious plotted development featuring systematically demarcated residential NA plots in proximity to central Indira Nagar.',
      amenities: 'Civic utilities, underground cabling, landscaped green zones',
      status: 'Delivered / Completed',
      reraText: 'Clear Title NA Plots (Information Unavailable)',
      reraUrl: '',
      url: 'projects.html#indira-nagar-nx'
    },
    pathardi_nx_2: {
      key: 'pathardi_nx_2',
      name: 'Pathardi Vadner NX 2',
      enquiryValue: 'Completed NA Plots (Pathardi / Indira Nagar)',
      propertyType: 'Residential',
      location: 'Pathardi - Vadner Road, Nashik',
      configuration: 'Prime Residential NA Plots (Phase 2)',
      description: 'Distinguished phase two plotted extension along Pathardi-Vadner Road delivering clear-title NA residential plots.',
      amenities: 'Environmental landscaping, street lighting, wide internal roads, community infrastructure',
      status: 'Delivered / Completed',
      reraText: 'Clear Title NA Plots (Information Unavailable)',
      reraUrl: '',
      url: 'projects.html#pathardi-vadner-nx-2'
    }
  };

  function matchProjectKeyFromName(name) {
    if (!name) return null;
    const low = String(name).toLowerCase();
    for (const key of Object.keys(PROJECTS)) {
      if (low.includes(PROJECTS[key].name.toLowerCase()) || low === key) {
        return key;
      }
    }
    if (low.includes('urbania')) return 'urbania';
    if (low.includes('milestone')) return 'milestone';
    if (low.includes('classico')) return 'classico';
    if (low.includes('aaryana')) return 'aaryana';
    if (low.includes('aura')) return 'aura';
    if (low.includes('bliss')) return 'bliss';
    if (low.includes('viraj')) return 'viraj';
    if (low.includes('flora')) return 'flora';
    if (low.includes('commercial')) return 'commercial';
    if (low.includes('grandeur')) return 'grandeur';
    if (low.includes('casa')) return 'casa';
    if (low.includes('avenue one') || low === 'one') return 'one';
    if (low.includes('indira')) return 'indira_nx';
    if (low.includes('pathardi') && low.includes('2')) return 'pathardi_nx_2';
    if (low.includes('pathardi') || low.includes('na plot')) return 'pathardi_nx';
    if (low.includes('avenue nx')) return 'nx';
    return null;
  }

  const escapeHtml = (str) =>
    String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');

  function currentTimeLabel() {
    try {
      return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    } catch {
      return '';
    }
  }

  function formatReplyHtml(text) {
    const safeLines = escapeHtml(text).split(/\r?\n/);
    const blocks = [];
    let listItems = [];

    const flushList = () => {
      if (listItems.length) {
        blocks.push(`<ul class="ave-chat-list">${listItems.map((li) => `<li>${li}</li>`).join('')}</ul>`);
        listItems = [];
      }
    };

    for (const rawLine of safeLines) {
      const line = rawLine.trim();
      if (!line) {
        flushList();
        continue;
      }
      if (/^[-•*]\s+/.test(line)) {
        listItems.push(line.replace(/^[-•*]\s+/, '').replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>'));
      } else {
        flushList();
        blocks.push(`<p>${line.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')}</p>`);
      }
    }
    flushList();
    return blocks.join('') || `<p>${escapeHtml(text)}</p>`;
  }

  function normalizeTenDigits(raw) {
    const d = String(raw || '').replace(/\D/g, '');
    if (d.length === 10 && /^[6-9]\d{9}$/.test(d)) return d;
    if (d.length === 12 && d.startsWith('91') && /^[6-9]\d{9}$/.test(d.slice(2))) return d.slice(2);
    if (d.length === 11 && d.startsWith('0') && /^[6-9]\d{9}$/.test(d.slice(1))) return d.slice(1);
    return '';
  }

  function createFreshMessages() {
    const t = currentTimeLabel();
    return [
      { id: 'w1', role: 'assistant', content: WELCOME_MSG, time: t },
      {
        id: 'w2',
        role: 'assistant',
        content: GREETING_MSG,
        time: t,
        options: INITIAL_OPTIONS
      }
    ];
  }

  function loadSessionState() {
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.messages) && parsed.messages.length) {
        return {
          isOpen: false,
          sending: false,
          awaitingContext: parsed.awaitingContext || null,
          messages: parsed.messages.slice(-30)
        };
      }
    } catch {}
    return null;
  }

  const state = loadSessionState() || {
    isOpen: false,
    sending: false,
    awaitingContext: null,
    messages: createFreshMessages()
  };

  function persistState() {
    try {
      sessionStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          awaitingContext: state.awaitingContext,
          messages: state.messages.slice(-30)
        })
      );
    } catch {}
  }

  // Create Floating Container
  const root = document.createElement('aside');
  root.id = 'aveChatRoot';
  root.className = 'ave-chat-root';
  root.setAttribute('aria-label', 'The Avenue Live Assistance');

  root.innerHTML = `
    <div id="aveChatWindow" class="ave-chat-window" role="dialog" aria-modal="false" aria-labelledby="aveChatTitle" aria-hidden="true">
      <header class="ave-chat-header">
        <div class="ave-chat-brand">
          <span class="ave-chat-emblem" aria-hidden="true">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
              <path d="M4 20h16"/>
              <path d="M7 20V10l5-5 5 5v10"/>
              <path d="M10.5 20v-4.5h3V20"/>
            </svg>
          </span>
          <div class="ave-chat-title-group">
            <h2 id="aveChatTitle" class="ave-chat-title">THE AVENUE | LIVE ASSISTANCE</h2>
          </div>
        </div>
        <div class="ave-chat-header-actions">
          <button type="button" class="ave-chat-icon-btn ave-chat-min-btn" title="Minimize chat" aria-label="Minimize chat">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" aria-hidden="true">
              <line x1="5" y1="12" x2="19" y2="12"></line>
            </svg>
          </button>
          <button type="button" class="ave-chat-icon-btn ave-chat-reset-btn" title="Restart conversation" aria-label="Restart conversation">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <polyline points="23 4 23 10 17 10"></polyline>
              <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"></path>
            </svg>
          </button>
          <button type="button" class="ave-chat-icon-btn ave-chat-close-btn" title="Close chat" aria-label="Close chat">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>
      </header>

      <div id="aveChatMessages" class="ave-chat-messages" aria-live="polite"></div>

      <form id="aveChatForm" class="ave-chat-form" novalidate>
        <input
          id="aveChatInput"
          class="ave-chat-input"
          type="text"
          maxlength="800"
          autocomplete="off"
          placeholder="Type your message..."
          aria-label="Type your message to The Avenue Live Assistance"
        />
        <button id="aveChatSendBtn" class="ave-chat-send-btn" type="submit" aria-label="Send message">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <line x1="22" y1="2" x2="11" y2="13"></line>
            <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
          </svg>
        </button>
      </form>
    </div>

    <button
      id="aveChatLauncher"
      class="ave-chat-launcher"
      type="button"
      aria-expanded="false"
      aria-controls="aveChatWindow"
      aria-label="Open The Avenue Live Assistance"
    >
      <span class="ave-chat-launcher-icon" aria-hidden="true">
        <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
          <path d="M8.5 11.5h7M8.5 14.5h4.5"/>
        </svg>
      </span>
      <span class="ave-chat-launcher-badge">Live Assistance</span>
    </button>
  `;

  document.body.appendChild(root);

  const chatWindow = root.querySelector('#aveChatWindow');
  const launcher = root.querySelector('#aveChatLauncher');
  const minBtn = root.querySelector('.ave-chat-min-btn');
  const closeBtn = root.querySelector('.ave-chat-close-btn');
  const resetBtn = root.querySelector('.ave-chat-reset-btn');
  const messagesEl = root.querySelector('#aveChatMessages');
  const formEl = root.querySelector('#aveChatForm');
  const inputEl = root.querySelector('#aveChatInput');
  const sendBtn = root.querySelector('#aveChatSendBtn');

  // Keep per-form OTP runtime state in memory (timers/tokens never stale across renders)
  const formControllers = new Map();

  const BOT_AVATAR_SVG = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M4 20h16"/><path d="M7 20V10l5-5 5 5v10"/></svg>`;
  const USER_AVATAR_SVG = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`;

  function buildContactFormHtml(msg) {
    const fc = msg.contactForm;
    if (!fc) return '';
    const fid = escapeHtml(msg.id);

    if (fc.submittedRef) {
      return `
        <div class="ave-chat-form-card is-done" data-form-id="${fid}">
          <div class="ave-chat-form-done-title">&#10003; Enquiry Verified &amp; Submitted</div>
          <div class="ave-chat-form-done-ref">Reference: <strong>${escapeHtml(fc.submittedRef)}</strong></div>
        </div>
      `;
    }

    const extraRequirementField = fc.showRequirementField
      ? `<input type="text" class="ave-chat-form-input" name="requirement" maxlength="300" placeholder="${escapeHtml(fc.requirementPlaceholder || 'Share location, area or requirements *')}" value="${escapeHtml(fc.requirement || '')}" required />`
      : '';

    return `
      <div class="ave-chat-form-card" data-form-id="${fid}">
        <div class="ave-chat-form-card-title">${escapeHtml(fc.title || 'Please enter your contact details')}</div>
        <form class="ave-chat-inline-form" novalidate>
          ${extraRequirementField}
          <input type="text" class="ave-chat-form-input" name="fullName" maxlength="120" placeholder="Full Name *" value="${escapeHtml(fc.fullName || '')}" required />
          <input type="email" class="ave-chat-form-input" name="email" maxlength="140" placeholder="Email Address *" value="${escapeHtml(fc.email || '')}" required />
          <div class="ave-chat-phone-wrap">
            <span class="ave-chat-phone-flag" aria-hidden="true">+91</span>
            <input type="tel" class="ave-chat-form-input ave-chat-phone-input" name="mobile" inputmode="numeric" maxlength="14" placeholder="Mobile Number *" value="${escapeHtml(fc.mobile || '')}" required />
          </div>

          <div class="ave-chat-otp-box" ${fc.otpStep ? '' : 'hidden'}>
            <div class="ave-chat-otp-meta">
              <span class="ave-chat-otp-caption">${escapeHtml(fc.otpCaption || 'Enter 6-digit OTP')}</span>
              <span class="ave-chat-otp-timer">${escapeHtml(fc.otpTimerText || '05:00')}</span>
            </div>
            <div class="ave-chat-otp-row">
              <input type="text" class="ave-chat-form-input ave-chat-otp-input" name="otp" inputmode="numeric" maxlength="6" placeholder="6-digit OTP *" autocomplete="one-time-code" />
              <button type="button" class="ave-chat-resend-btn" ${fc.cooldownLeft > 0 ? 'disabled' : ''}>
                ${fc.cooldownLeft > 0 ? `Resend (${fc.cooldownLeft}s)` : 'Resend OTP'}
              </button>
            </div>
          </div>

          <div class="ave-chat-form-error" role="alert" ${fc.errorMsg ? '' : 'hidden'}>${escapeHtml(fc.errorMsg || '')}</div>

          <button type="submit" class="ave-chat-form-submit" ${fc.busy ? 'disabled' : ''}>
            ${fc.busy
              ? escapeHtml(fc.busyLabel || 'Please wait...')
              : (fc.otpStep ? 'Verify OTP &amp; Submit' : 'Submit')}
          </button>
        </form>
      </div>
    `;
  }

  function buildProjectCardHtml(projectKey) {
    const p = PROJECTS[projectKey];
    if (!p) return '';
    const reraLine = p.reraUrl
      ? `<a href="${escapeHtml(p.reraUrl)}" target="_blank" rel="noopener noreferrer" class="ave-chat-proj-rera-link">${escapeHtml(p.reraText)} &#8599;</a>`
      : `<span>${escapeHtml(p.reraText)}</span>`;

    return `
      <div class="ave-chat-project-card">
        <div class="ave-chat-proj-head">
          <h3 class="ave-chat-proj-name">${escapeHtml(p.name)}</h3>
          <span class="ave-chat-proj-status">${escapeHtml(p.status)}</span>
        </div>
        <div class="ave-chat-proj-meta">
          <div><strong>Location:</strong> ${escapeHtml(p.location)}</div>
          <div><strong>Configuration:</strong> ${escapeHtml(p.configuration)}</div>
          <div><strong>Description:</strong> ${escapeHtml(p.description)}</div>
          <div><strong>Amenities:</strong> ${escapeHtml(p.amenities)}</div>
          <div><strong>MahaRERA:</strong> ${reraLine}</div>
        </div>
        <div class="ave-chat-proj-actions">
          <a href="${escapeHtml(p.url)}" class="ave-chat-explore-btn">Explore This Project &rarr;</a>
        </div>
      </div>
    `;
  }

  function renderMessages(preserveScroll = false) {
    const prevScrollTop = messagesEl.scrollTop;
    const parts = [];

    state.messages.forEach((msg, idx) => {
      const isUser = msg.role === 'user';
      const isLatestAssistant = !isUser && idx === state.messages.length - 1;

      if (isUser) {
        parts.push(`
          <div class="ave-chat-msg is-user">
            <div class="ave-chat-msg-col">
              <div class="ave-chat-bubble">
                <div class="ave-chat-body"><p>${escapeHtml(msg.content)}</p></div>
              </div>
              ${msg.time ? `<span class="ave-chat-time">${escapeHtml(msg.time)}</span>` : ''}
            </div>
            <span class="ave-chat-avatar is-user" aria-hidden="true">${USER_AVATAR_SVG}</span>
          </div>
        `);
        return;
      }

      parts.push(`
        <div class="ave-chat-msg is-assistant">
          <span class="ave-chat-avatar is-bot" aria-hidden="true">${BOT_AVATAR_SVG}</span>
          <div class="ave-chat-msg-col">
            ${msg.content ? `
              <div class="ave-chat-bubble">
                <div class="ave-chat-body">${formatReplyHtml(msg.content)}</div>
                ${(Array.isArray(msg.links) && msg.links.length) ? `
                  <div class="ave-chat-links">
                    ${msg.links.map((lk) => {
                      const ext = /^https?:\/\//i.test(lk.href);
                      const attrs = ext ? ' target="_blank" rel="noopener noreferrer"' : '';
                      return `<a class="ave-chat-link-pill" href="${escapeHtml(lk.href)}"${attrs}>${escapeHtml(lk.label)} &rarr;</a>`;
                    }).join('')}
                  </div>
                ` : ''}
              </div>
            ` : ''}
            ${msg.projectKey ? buildProjectCardHtml(msg.projectKey) : ''}
            ${msg.contactForm ? buildContactFormHtml(msg) : ''}
            ${msg.time && msg.content ? `<span class="ave-chat-time">${escapeHtml(msg.time)}</span>` : ''}
          </div>
        </div>
        ${(Array.isArray(msg.options) && msg.options.length && (isLatestAssistant || msg.keepOptionsVisible) && !state.sending) ? `
          <div class="ave-chat-options-row">
            <div class="ave-chat-options-wrap" role="group" aria-label="Chat options">
              ${msg.options.map((opt) => `
                <button
                  type="button"
                  class="ave-chat-option-btn"
                  data-action="${escapeHtml(opt.action || '')}"
                  data-value="${escapeHtml(opt.value || opt.label)}"
                  data-label="${escapeHtml(opt.label)}"
                  data-prompt="${escapeHtml(opt.prompt || '')}"
                >${escapeHtml(opt.label)}</button>
              `).join('')}
            </div>
            <span class="ave-chat-avatar is-user ave-chat-options-avatar" aria-hidden="true">${USER_AVATAR_SVG}</span>
          </div>
        ` : ''}
      `);
    });

    if (state.sending) {
      parts.push(`
        <div class="ave-chat-msg is-assistant is-typing" aria-label="Live Assistance is typing">
          <span class="ave-chat-avatar is-bot" aria-hidden="true">${BOT_AVATAR_SVG}</span>
          <div class="ave-chat-msg-col">
            <div class="ave-chat-bubble">
              <span class="ave-typing-dots"><span></span><span></span><span></span></span>
            </div>
          </div>
        </div>
      `);
    }

    messagesEl.innerHTML = parts.join('');
    if (preserveScroll) {
      messagesEl.scrollTop = prevScrollTop;
    } else {
      messagesEl.scrollTop = messagesEl.scrollHeight;
    }

    // Bind interactive option chips
    messagesEl.querySelectorAll('.ave-chat-option-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const action = btn.getAttribute('data-action');
        const value = btn.getAttribute('data-value') || '';
        const label = btn.getAttribute('data-label') || '';
        const prompt = btn.getAttribute('data-prompt') || '';
        handleOptionSelection({ action, value, label, prompt });
      });
    });

    // Bind inline Contact + OTP forms
    messagesEl.querySelectorAll('.ave-chat-form-card[data-form-id]').forEach((cardEl) => {
      const fid = cardEl.getAttribute('data-form-id');
      const msgObj = state.messages.find((m) => m.id === fid);
      if (msgObj && msgObj.contactForm && !msgObj.contactForm.submittedRef) {
        bindInlineFormEvents(cardEl, msgObj);
      }
    });
  }

  function pushUserMessage(text) {
    state.messages.push({
      id: `u-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      role: 'user',
      content: text,
      time: currentTimeLabel()
    });
    persistState();
    renderMessages();
  }

  function simulateBotReply(builderFn, delayMs = 420) {
    state.sending = true;
    renderMessages();
    setTimeout(() => {
      state.sending = false;
      const items = builderFn();
      const t = currentTimeLabel();
      for (const item of items) {
        state.messages.push({
          id: `b-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          role: 'assistant',
          time: t,
          ...item
        });
      }
      persistState();
      renderMessages();
    }, delayMs);
  }

  function makeContactFormPayload({ interestedProject, propertyType, inquiryContext, title, showRequirementField, requirementPlaceholder }) {
    return {
      title: title || 'Please enter your Contact Information',
      interestedProject: interestedProject || 'General Property Enquiry',
      propertyType: propertyType || 'Residential',
      inquiryContext: inquiryContext || 'Chatbot Lead',
      showRequirementField: Boolean(showRequirementField),
      requirementPlaceholder: requirementPlaceholder || '',
      requirement: '',
      fullName: '',
      email: '',
      mobile: '',
      otpStep: false,
      otpCaption: '',
      otpTimerText: '05:00',
      cooldownLeft: 0,
      busy: false,
      busyLabel: '',
      errorMsg: '',
      submittedRef: ''
    };
  }

  function handleOptionSelection({ action, value, label, prompt, skipEcho }) {
    if (state.sending) return;

    // Consume previous option blocks once user chooses
    state.messages.forEach((m) => {
      if (m.options) m.keepOptionsVisible = false;
    });

    if (!skipEcho) {
      pushUserMessage(label);
    }

    if (action === 'flow_property') {
      state.awaitingContext = 'property_type';
      simulateBotReply(() => [
        {
          content: 'We offer thoughtfully designed residential apartments, signature commercial spaces, and clear-title NA plots in Nashik, Maharashtra.'
        },
        {
          content: 'What type of property are you looking for?',
          options: [
            { label: 'Residential Apartments', action: 'prop_residential' },
            { label: 'Commercial Spaces', action: 'prop_commercial' },
            { label: 'NA Plots', action: 'prop_plots' }
          ]
        }
      ]);
      return;
    }

    if (action === 'prop_residential') {
      state.awaitingContext = 'apartment_bhk';
      simulateBotReply(() => [
        {
          content: 'What type of apartment interests you most?',
          options: [
            { label: '2 BHK', action: 'bhk_2' },
            { label: '3 BHK', action: 'bhk_3' },
            { label: '4 BHK', action: 'bhk_4' }
          ]
        }
      ]);
      return;
    }

    if (action === 'bhk_2') {
      state.awaitingContext = null;
      simulateBotReply(() => [
        {
          content: 'Our **The Avenue Bliss** (Govind Nagar, Completed) features Limited Edition 2 & 3 BHK Homes, while our ongoing luxury apartment launches start from 3 BHK onwards. Please select a project to inspect details or share your requirement:',
          options: [
            { label: 'The Avenue Bliss (2 & 3 BHK) — Govind Nagar', action: 'select_project', value: 'bliss' },
            { label: 'The Avenue Aaryana (3 BHK Ongoing) — Karmayogi Nagar', action: 'select_project', value: 'aaryana' },
            { label: 'The Avenue Urbania (3 & 4 BHK Ongoing) — Parijat Nagar', action: 'select_project', value: 'urbania' },
            { label: 'Share Requirement With Team', action: 'open_general_contact', value: 'Looking for 2 BHK Residential Requirement' }
          ]
        }
      ]);
      return;
    }

    if (action === 'bhk_3') {
      state.awaitingContext = null;
      simulateBotReply(() => [
        {
          content: 'Great choice! Here are Avenue residences offering 3 BHK configurations in Nashik. Please select a project to view details:',
          options: [
            { label: 'The Avenue Urbania — Parijat Nagar', action: 'select_project', value: 'urbania' },
            { label: 'The Avenue Aaryana — Karmayogi Nagar', action: 'select_project', value: 'aaryana' },
            { label: 'The Avenue Aura — Govind Nagar', action: 'select_project', value: 'aura' },
            { label: 'The Avenue Bliss — Govind Nagar', action: 'select_project', value: 'bliss' }
          ]
        }
      ]);
      return;
    }

    if (action === 'bhk_4') {
      state.awaitingContext = null;
      simulateBotReply(() => [
        {
          content: 'Wonderful! Here are our expansive 4 BHK (and 4.5 BHK) luxury residential landmarks in Nashik. Select a project to explore further:',
          options: [
            { label: 'The Avenue Classico — Karmayogi Nagar', action: 'select_project', value: 'classico' },
            { label: 'The Avenue Urbania — Parijat Nagar', action: 'select_project', value: 'urbania' },
            { label: 'The Avenue Aura — Govind Nagar', action: 'select_project', value: 'aura' },
            { label: 'The Avenue Milestone (4.5 BHK) — Karmayogi Nagar', action: 'select_project', value: 'milestone' }
          ]
        }
      ]);
      return;
    }

    if (action === 'prop_commercial') {
      state.awaitingContext = null;
      simulateBotReply(() => [
        {
          content: 'Here are The Avenue commercial and mixed-use developments in Nashik. Select a project to view details:',
          options: [
            { label: 'Viraj Avenue (Upcoming) — Panchavati Annex', action: 'select_project', value: 'viraj' },
            { label: 'The Avenue Milestone (Showrooms) — Karmayogi Nagar', action: 'select_project', value: 'milestone' },
            { label: 'The Avenue Flora (Delivered) — Old Gangapur Naka', action: 'select_project', value: 'flora' },
            { label: 'The Avenue Commercial (Delivered) — Govind Nagar', action: 'select_project', value: 'commercial' },
            { label: 'The Avenue NX (Delivered) — Govind Nagar', action: 'select_project', value: 'nx' }
          ]
        }
      ]);
      return;
    }

    if (action === 'prop_plots') {
      state.awaitingContext = null;
      simulateBotReply(() => [
        {
          content: 'Here are our delivered clear-title residential NA plotted layouts in Nashik. Select a layout to inspect details or enquire about current availability:',
          options: [
            { label: 'Pathardi Vadner NX', action: 'select_project', value: 'pathardi_nx' },
            { label: 'Indira Nagar NX', action: 'select_project', value: 'indira_nx' },
            { label: 'Pathardi Vadner NX 2', action: 'select_project', value: 'pathardi_nx_2' }
          ]
        }
      ]);
      return;
    }

    if (action === 'select_project') {
      const p = PROJECTS[value];
      if (!p) return;
      state.awaitingContext = null;
      simulateBotReply(() => [
        {
          content: `Here are the verified details for **${p.name}**:`,
          projectKey: p.key
        },
        {
          content: 'Great choice! Please share your contact details so our team can assist you further.',
          contactForm: makeContactFormPayload({
            title: `Enquire for ${p.name}`,
            interestedProject: p.enquiryValue,
            propertyType: p.propertyType,
            inquiryContext: `Selected project in Live Assistance: ${p.name} (${p.location})`
          })
        }
      ]);
      return;
    }

    if (action === 'open_general_contact') {
      state.awaitingContext = null;
      simulateBotReply(() => [
        {
          content: 'Great! Please share your contact details so our team can assist you personally.',
          contactForm: makeContactFormPayload({
            title: 'Please enter your Contact Information',
            interestedProject: 'General Property Enquiry',
            propertyType: 'Residential',
            inquiryContext: value || 'General Requirement from Live Assistance'
          })
        }
      ]);
      return;
    }

    if (action === 'flow_resale_rental') {
      state.awaitingContext = 'resale_rental_details';
      simulateBotReply(() => [
        {
          content: 'We are pleased to assist you with resale and rental options for Avenue properties. Could you please specify the property type you are looking for and confirm whether you are interested in resale or rental?',
          options: [
            { label: 'Resale — Residential', action: 'resale_choice', value: 'Resale - Residential' },
            { label: 'Rental — Residential', action: 'resale_choice', value: 'Rental - Residential' },
            { label: 'Resale / Lease — Commercial', action: 'resale_choice', value: 'Resale/Lease - Commercial' }
          ]
        }
      ]);
      return;
    }

    if (action === 'resale_choice') {
      state.awaitingContext = null;
      const isCommercial = /commercial/i.test(value);
      simulateBotReply(() => [
        {
          content: 'Please share your contact details so our team can connect you with relevant resale or rental options.',
          contactForm: makeContactFormPayload({
            title: 'Resale / Rental Enquiry',
            interestedProject: 'General Property Enquiry',
            propertyType: isCommercial ? 'Commercial' : 'Residential',
            inquiryContext: `Resale/Rental Inquiry (${value})`,
            showRequirementField: true,
            requirementPlaceholder: 'Preferred configuration, location or budget (optional)'
          })
        }
      ]);
      return;
    }

    if (action === 'flow_joint_venture') {
      state.awaitingContext = 'joint_venture_details';
      simulateBotReply(() => [
        {
          content: 'Thank you for considering a Joint Venture with The Avenue Builders & Developers. Please share basic details about your land or project requirement along with your contact details below:',
          contactForm: makeContactFormPayload({
            title: 'Joint Venture Collaboration',
            interestedProject: 'General Property Enquiry',
            propertyType: 'Residential',
            inquiryContext: 'Joint Venture Inquiry',
            showRequirementField: true,
            requirementPlaceholder: 'Land location in Nashik & approx. plot area *'
          })
        }
      ]);
      return;
    }

    if (action === 'flow_job') {
      state.awaitingContext = null;
      simulateBotReply(() => [
        {
          content: 'Thank you for your interest in career opportunities with The Avenue Builders & Developers! Please send your resume and portfolio directly to our official team at **theavenuensk@gmail.com** or **info@theavenue.co.in**, or reach our office at **+91 9373632323 / +91 9175936496** (Mon–Sun, 9:30 AM to 7:00 PM).',
          links: [{ href: 'contact.html', label: 'Official Contact Page' }]
        }
      ]);
      return;
    }

    if (prompt) {
      sendNaturalLanguageMessage(prompt, true);
    }
  }

  function bindInlineFormEvents(cardEl, msgObj) {
    const fc = msgObj.contactForm;
    const form = cardEl.querySelector('.ave-chat-inline-form');
    if (!form) return;

    const reqInput = form.querySelector('input[name="requirement"]');
    const nameInput = form.querySelector('input[name="fullName"]');
    const emailInput = form.querySelector('input[name="email"]');
    const mobileInput = form.querySelector('input[name="mobile"]');
    const otpInput = form.querySelector('input[name="otp"]');
    const resendBtn = form.querySelector('.ave-chat-resend-btn');
    const errorBox = form.querySelector('.ave-chat-form-error');
    const submitBtn = form.querySelector('.ave-chat-form-submit');

    let runtime = formControllers.get(msgObj.id);
    if (!runtime) {
      runtime = {
        sessionId: '',
        verifiedMobile: '',
        expInterval: null,
        cdInterval: null
      };
      formControllers.set(msgObj.id, runtime);
    }

    const showInlineError = (text) => {
      fc.errorMsg = text || '';
      if (!errorBox) return;
      errorBox.textContent = text || '';
      errorBox.hidden = !text;
    };

    const stopTimers = () => {
      if (runtime.expInterval) {
        clearInterval(runtime.expInterval);
        runtime.expInterval = null;
      }
      if (runtime.cdInterval) {
        clearInterval(runtime.cdInterval);
        runtime.cdInterval = null;
      }
    };

    const startTimers = (expSec, cdSec) => {
      stopTimers();
      let remExp = expSec;
      const timerEl = cardEl.querySelector('.ave-chat-otp-timer');
      const tickExp = () => {
        if (remExp <= 0) {
          clearInterval(runtime.expInterval);
          runtime.expInterval = null;
          fc.otpTimerText = 'Expired';
          if (timerEl) timerEl.textContent = 'Expired';
          return;
        }
        const mm = String(Math.floor(remExp / 60)).padStart(2, '0');
        const ss = String(remExp % 60).padStart(2, '0');
        fc.otpTimerText = `${mm}:${ss}`;
        if (timerEl) timerEl.textContent = fc.otpTimerText;
        remExp -= 1;
      };
      tickExp();
      runtime.expInterval = setInterval(tickExp, 1000);

      let remCd = cdSec;
      const tickCd = () => {
        fc.cooldownLeft = remCd;
        if (remCd <= 0) {
          clearInterval(runtime.cdInterval);
          runtime.cdInterval = null;
          if (resendBtn) {
            resendBtn.disabled = false;
            resendBtn.textContent = 'Resend OTP';
          }
          return;
        }
        if (resendBtn) {
          resendBtn.disabled = true;
          resendBtn.textContent = `Resend (${remCd}s)`;
        }
        remCd -= 1;
      };
      tickCd();
      runtime.cdInterval = setInterval(tickCd, 1000);
    };

    // Sync typed input values back onto state without triggering re-renders
    if (reqInput) reqInput.addEventListener('input', () => { fc.requirement = reqInput.value; });
    nameInput.addEventListener('input', () => { fc.fullName = nameInput.value; });
    emailInput.addEventListener('input', () => { fc.email = emailInput.value; });
    mobileInput.addEventListener('input', () => {
      fc.mobile = mobileInput.value;
      const d = normalizeTenDigits(mobileInput.value);
      if (fc.otpStep && d !== runtime.verifiedMobile) {
        stopTimers();
        runtime.sessionId = '';
        fc.otpStep = false;
        showInlineError('');
        persistState();
        renderMessages(true);
      }
    });

    const triggerOtpSend = async (isResend = false) => {
      showInlineError('');
      if (reqInput && fc.showRequirementField && /[*]/.test(fc.requirementPlaceholder || '') && !reqInput.value.trim()) {
        showInlineError('Please share brief details about your land or requirement.');
        reqInput.focus();
        return;
      }
      const fullName = nameInput.value.trim();
      const email = emailInput.value.trim();
      const mobile = normalizeTenDigits(mobileInput.value);

      if (fullName.length < 2) {
        showInlineError('Please enter your full name.');
        nameInput.focus();
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
        showInlineError('Please enter a valid email address.');
        emailInput.focus();
        return;
      }
      if (!mobile) {
        showInlineError('Please enter a valid 10-digit Indian mobile number.');
        mobileInput.focus();
        return;
      }

      fc.fullName = fullName;
      fc.email = email;
      fc.mobile = mobileInput.value;
      if (reqInput) fc.requirement = reqInput.value.trim();

      fc.busy = true;
      fc.busyLabel = isResend ? 'Resending OTP...' : 'Sending OTP...';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = fc.busyLabel;
      }

      try {
        const res = await fetch('/api/otp/send', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            mobile,
            sessionId: isResend ? runtime.sessionId : ''
          })
        });
        const data = await res.json().catch(() => ({}));
        fc.busy = false;
        fc.busyLabel = '';

        if (!res.ok || !data.ok) {
          showInlineError(data.error || 'Unable to send OTP right now. Please contact +91 9373632323.');
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = fc.otpStep ? 'Verify OTP & Submit' : 'Submit';
          }
          if (data.retryAfterSeconds) {
            startTimers(300, data.retryAfterSeconds);
          }
          return;
        }

        runtime.sessionId = data.sessionId;
        runtime.verifiedMobile = mobile;
        fc.otpStep = true;
        fc.otpCaption = `Enter 6-digit OTP sent to ${data.maskedMobile}`;
        persistState();
        renderMessages();
        startTimers(data.expiresInSeconds || 300, data.cooldownSeconds || 30);
        const refreshedOtp = messagesEl.querySelector(`.ave-chat-form-card[data-form-id="${fid}"] input[name="otp"]`);
        if (refreshedOtp) refreshedOtp.focus();
      } catch {
        fc.busy = false;
        fc.busyLabel = '';
        showInlineError('Network error while sending OTP. Please try again.');
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = fc.otpStep ? 'Verify OTP & Submit' : 'Submit';
        }
      }
    };

    const verifyAndSubmit = async () => {
      showInlineError('');
      const mobile = normalizeTenDigits(mobileInput.value);
      const otpCode = String(otpInput?.value || '').replace(/\D/g, '').slice(0, 6);
      if (!runtime.sessionId || !mobile) {
        showInlineError('Please request an OTP first.');
        return;
      }
      if (!/^\d{6}$/.test(otpCode)) {
        showInlineError('Please enter the 6-digit OTP sent to your mobile.');
        if (otpInput) otpInput.focus();
        return;
      }

      fc.busy = true;
      fc.busyLabel = 'Verifying & Submitting...';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = fc.busyLabel;
      }

      try {
        const vRes = await fetch('/api/otp/verify', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            sessionId: runtime.sessionId,
            mobile,
            otp: otpCode
          })
        });
        const vData = await vRes.json().catch(() => ({}));
        if (!vRes.ok || !vData.ok) {
          fc.busy = false;
          fc.busyLabel = '';
          showInlineError(vData.error || 'OTP verification failed.');
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = 'Verify OTP & Submit';
          }
          return;
        }

        const compiledMessage = [
          fc.inquiryContext,
          fc.requirement ? `Details: ${fc.requirement}` : ''
        ].filter(Boolean).join(' | ');

        const eRes = await fetch('/api/enquiries', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            fullName: fc.fullName,
            mobile,
            email: fc.email,
            interestedProject: fc.interestedProject,
            propertyType: fc.propertyType,
            message: compiledMessage,
            source: 'chatbot',
            sessionId: runtime.sessionId,
            verificationToken: vData.verificationToken
          })
        });
        const eData = await eRes.json().catch(() => ({}));
        fc.busy = false;
        fc.busyLabel = '';

        if (!eRes.ok || !eData.ok) {
          showInlineError(eData.error || 'Could not save enquiry. Please verify again.');
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = 'Verify OTP & Submit';
          }
          return;
        }

        stopTimers();
        fc.submittedRef = eData.referenceId || 'CONFIRMED';
        state.messages.push({
          id: `b-done-${Date.now()}`,
          role: 'assistant',
          time: currentTimeLabel(),
          content: 'Thank you for your interest in The Avenue! Our team will get in touch with you shortly.',
          links: [{ href: 'projects.html', label: 'Browse All Projects' }]
        });
        persistState();
        renderMessages();
      } catch {
        fc.busy = false;
        fc.busyLabel = '';
        showInlineError('Network error while completing submission. Please try again.');
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Verify OTP & Submit';
        }
      }
    };

    if (resendBtn) {
      resendBtn.addEventListener('click', () => triggerOtpSend(true));
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (fc.busy) return;
      if (!fc.otpStep) {
        triggerOtpSend(false);
      } else {
        verifyAndSubmit();
      }
    });
  }

  async function sendNaturalLanguageMessage(rawText, skipUserEcho = false) {
    const text = String(rawText || '').trim();
    if (!text || state.sending) return;

    // Clear trailing option buttons when user types cleanly
    state.messages.forEach((m) => {
      if (m.options) m.keepOptionsVisible = false;
    });

    if (!skipUserEcho) {
      pushUserMessage(text);
    }

    const activeContext = state.awaitingContext;
    if (activeContext === 'resale_rental_details') {
      state.awaitingContext = null;
      inputEl.value = '';
      const isCom = /commercial|office|shop|showroom/i.test(text);
      simulateBotReply(() => [
        {
          content: 'Thank you! Please share your contact details so our team can assist you with your resale or rental requirement.',
          contactForm: makeContactFormPayload({
            title: 'Resale / Rental Enquiry',
            interestedProject: 'General Property Enquiry',
            propertyType: isCom ? 'Commercial' : 'Residential',
            inquiryContext: `Resale/Rental: ${text}`
          })
        }
      ]);
      return;
    }
    if (activeContext === 'property_type') {
      if (/residential|apartment|flat|home|bhk/i.test(text)) {
        inputEl.value = '';
        handleOptionSelection({ action: 'prop_residential', label: text, skipEcho: true });
        return;
      }
      if (/commercial|office|shop|showroom/i.test(text)) {
        inputEl.value = '';
        handleOptionSelection({ action: 'prop_commercial', label: text, skipEcho: true });
        return;
      }
      if (/plot|na\b|land/i.test(text)) {
        inputEl.value = '';
        handleOptionSelection({ action: 'prop_plots', label: text, skipEcho: true });
        return;
      }
    }
    if (activeContext === 'apartment_bhk') {
      if (/\b2\s*bhk\b/i.test(text)) {
        inputEl.value = '';
        handleOptionSelection({ action: 'bhk_2', label: text, skipEcho: true });
        return;
      }
      if (/\b3\s*bhk\b/i.test(text)) {
        inputEl.value = '';
        handleOptionSelection({ action: 'bhk_3', label: text, skipEcho: true });
        return;
      }
      if (/\b4(\.5)?\s*bhk\b/i.test(text)) {
        inputEl.value = '';
        handleOptionSelection({ action: 'bhk_4', label: text, skipEcho: true });
        return;
      }
    }

    const historyPayload = state.messages
      .filter((m) => m.content)
      .slice(-10)
      .map((m) => ({ role: m.role, content: m.content }));

    state.sending = true;
    inputEl.value = '';
    sendBtn.disabled = true;
    persistState();
    renderMessages();

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text, history: historyPayload })
      });
      const data = await res.json().catch(() => ({}));
      const t = currentTimeLabel();

      if (!res.ok || !data.ok) {
        const isUnconfigured = res.status === 503 || data.code === 'AI_NOT_CONFIGURED';
        const errCopy = isUnconfigured
          ? 'Our live AI service is awaiting API configuration, so I have opened quick options below or you can call our Nashik team directly at **+91 9373632323 / +91 9175936496**.'
          : (data.error || 'I could not process that question right now. Please try again or reach our team at +91 9373632323.');

        state.messages.push({
          id: `b-err-${Date.now()}`,
          role: 'assistant',
          time: t,
          content: errCopy,
          links: [
            { href: 'projects.html', label: 'Explore Projects' },
            { href: 'home-loan-calculator.html', label: 'Home Loan Calculator' }
          ],
          options: [
            { label: 'Looking for a Property', action: 'flow_property' },
            { label: 'Share Contact Details', action: 'open_general_contact', value: text }
          ]
        });
      } else {
        const matchedKey = matchProjectKeyFromName(data.suggestedProject);
        const followUpOpts = [];

        if (Array.isArray(data.followUps)) {
          for (const fu of data.followUps.slice(0, 2)) {
            followUpOpts.push({ label: fu, action: 'free_prompt', prompt: fu });
          }
        }
        if (data.showEnquireCta && !matchedKey) {
          followUpOpts.push({
            label: 'Share Contact Details',
            action: 'open_general_contact',
            value: data.suggestedProject || text
          });
        }

        state.messages.push({
          id: `b-ai-${Date.now()}`,
          role: 'assistant',
          time: t,
          content: data.reply,
          links: Array.isArray(data.links) ? data.links : [],
          projectKey: matchedKey || null,
          options: followUpOpts.length ? followUpOpts : null
        });

        // If a project matched from AI recommendation, smoothly offer inline contact collection
        if (matchedKey) {
          const p = PROJECTS[matchedKey];
          state.messages.push({
            id: `b-ai-cf-${Date.now()}`,
            role: 'assistant',
            time: t,
            content: 'Great choice! Please share your contact details so our team can assist you further.',
            contactForm: makeContactFormPayload({
              title: `Enquire for ${p.name}`,
              interestedProject: p.enquiryValue,
              propertyType: p.propertyType,
              inquiryContext: `AI Recommendation (${p.name}): ${text}`
            })
          });
        }
      }
    } catch {
      state.messages.push({
        id: `b-net-${Date.now()}`,
        role: 'assistant',
        time: currentTimeLabel(),
        content: 'Network error while connecting to our assistant. Please check your connection or contact our Nashik team at **+91 9373632323**.',
        links: [{ href: 'contact.html', label: 'Contact Us' }],
        options: [{ label: 'Share Contact Details', action: 'open_general_contact', value: text }]
      });
    } finally {
      state.sending = false;
      sendBtn.disabled = false;
      persistState();
      renderMessages();
      if (state.isOpen && window.innerWidth > 640) {
        inputEl.focus();
      }
    }
  }

  function setChatOpen(nextOpen) {
    state.isOpen = Boolean(nextOpen);
    chatWindow.classList.toggle('is-open', state.isOpen);
    chatWindow.setAttribute('aria-hidden', state.isOpen ? 'false' : 'true');
    launcher.classList.toggle('is-active', state.isOpen);
    launcher.setAttribute('aria-expanded', state.isOpen ? 'true' : 'false');
    if (state.isOpen) {
      renderMessages();
      setTimeout(() => {
        if (window.innerWidth > 640) inputEl.focus();
      }, 120);
    }
  }

  function restartConversation() {
    for (const rt of formControllers.values()) {
      if (rt.expInterval) clearInterval(rt.expInterval);
      if (rt.cdInterval) clearInterval(rt.cdInterval);
    }
    formControllers.clear();
    state.sending = false;
    state.awaitingContext = null;
    state.messages = createFreshMessages();
    persistState();
    renderMessages();
  }

  launcher.addEventListener('click', () => setChatOpen(!state.isOpen));
  minBtn.addEventListener('click', () => setChatOpen(false));
  closeBtn.addEventListener('click', () => setChatOpen(false));
  resetBtn.addEventListener('click', restartConversation);

  formEl.addEventListener('submit', (e) => {
    e.preventDefault();
    sendNaturalLanguageMessage(inputEl.value, false);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && state.isOpen) {
      setChatOpen(false);
    }
  });

  // Hide chatbot launcher smoothly when full-screen nav drawer or navbar Enquire Now modal is active
  const syncOverlayVisibility = () => {
    const drawerOpen = Boolean(document.querySelector('#headerMenuSlide.open'));
    const modalOpen = Boolean(document.querySelector('#enquireNowModal.is-open'));
    const hidden = drawerOpen || modalOpen;
    root.classList.toggle('is-obscured', hidden);
    if (hidden && state.isOpen) setChatOpen(false);
  };

  if (typeof MutationObserver !== 'undefined') {
    const observer = new MutationObserver(syncOverlayVisibility);
    const observeTarget = (el) => {
      if (el) observer.observe(el, { attributes: true, attributeFilter: ['class'] });
    };
    observeTarget(document.getElementById('headerMenuSlide'));
    observeTarget(document.getElementById('enquireNowModal'));
    setTimeout(() => {
      observeTarget(document.getElementById('headerMenuSlide'));
      observeTarget(document.getElementById('enquireNowModal'));
    }, 300);
  }

  renderMessages();
})();
