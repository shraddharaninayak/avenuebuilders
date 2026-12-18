/**
 * TABD - The Avenue Builders & Developers
 * Redesign Controller inspired by Avenue25 (avenue25.com.my)
 * 
 * Features:
 * 1. Minimal Header Sticky elevation on scroll
 * 2. Avenue25 Slide-in Navigation Drawer (#headerMenuSlide, #overlaySlide)
 * 3. Avenue25 Developer Dossier Popup (#aboutAvalandPopup)
 * 4. Hero Swiper Carousel initialization
 * 5. Scroll FadeUp IntersectionObserver animations
 * 6. Contact Form Validation
 * 7. Projects Page Filter Tabs
 */

document.addEventListener('DOMContentLoaded', () => {
  if (!window.location.hash) {
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);
  }

  initStickyHeader();
  initNavbarDropdown();
  initSlideMenu();
  initDeveloperPopup();
  initHeroSwiper();
  initLandmarksGallery();
  initHeroVideo();
  initScrollAnimations();
  initFactsCounter();
  initWelcomeParallax();
  initProjectFiltering();
  initContactForm();
  initHomeLoanCalculator();
  initEnquirySystem();
});

/* 1. Header scroll state */
function initStickyHeader() {
  const header = document.getElementById('header') || document.querySelector('.site-header');
  if (!header) return;

  const onScroll = () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* 1b. Desktop Projects Dropdown Accessibility & Touch Support */
function initNavbarDropdown() {
  const dropdowns = document.querySelectorAll('.nav-item-dropdown');
  if (!dropdowns.length) return;

  const closeAll = () => {
    dropdowns.forEach(item => {
      item.classList.remove('is-open');
      const trigger = item.querySelector('.nav-dropdown-trigger');
      if (trigger) trigger.setAttribute('aria-expanded', 'false');
    });
  };

  dropdowns.forEach(item => {
    const trigger = item.querySelector('.nav-dropdown-trigger');
    const menu = item.querySelector('.nav-dropdown-menu');
    if (!trigger || !menu) return;

    item.addEventListener('mouseenter', () => {
      trigger.setAttribute('aria-expanded', 'true');
    });

    item.addEventListener('mouseleave', () => {
      if (!item.classList.contains('is-open')) {
        trigger.setAttribute('aria-expanded', 'false');
      }
    });

    trigger.addEventListener('click', (e) => {
      const isTouch = window.matchMedia('(hover: none)').matches;
      if (isTouch && !item.classList.contains('is-open')) {
        e.preventDefault();
        closeAll();
        item.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });

    trigger.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        item.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
        const firstLink = menu.querySelector('.nav-dropdown-link');
        if (firstLink) firstLink.focus();
      } else if (e.key === 'Escape') {
        closeAll();
        trigger.focus();
      }
    });
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-item-dropdown')) {
      closeAll();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAll();
    }
  });
}

/* 2. Luxury Slide-in Navigation Drawer & Accordion */
function initSlideMenu() {
  const triggers = document.querySelectorAll('.menu-cta-menu-hamburger, .menu-trigger');
  const slideMenu = document.getElementById('headerMenuSlide');
  const overlay = document.getElementById('overlaySlide');
  const closeBtns = document.querySelectorAll('.menu-close-trigger, #menuCloseBtn');

  if (!slideMenu) return;

  const setExpandedState = (expanded) => {
    triggers.forEach(btn => btn.setAttribute('aria-expanded', expanded ? 'true' : 'false'));
    slideMenu.setAttribute('aria-hidden', expanded ? 'false' : 'true');
  };

  const openMenu = (e) => {
    if (e) e.preventDefault();
    slideMenu.classList.add('open');
    if (overlay) overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
    setExpandedState(true);
  };

  const closeMenu = (e) => {
    if (e) e.preventDefault();
    slideMenu.classList.remove('open');
    if (overlay) overlay.classList.remove('open');
    document.body.style.overflow = '';
    setExpandedState(false);
  };

  triggers.forEach(btn => btn.addEventListener('click', openMenu));
  closeBtns.forEach(btn => btn.addEventListener('click', closeMenu));
  if (overlay) overlay.addEventListener('click', closeMenu);

  // Accordion toggle inside drawer (Projects: Ongoing, Upcoming, Completed)
  slideMenu.querySelectorAll('.menu-accordion-toggle').forEach(toggle => {
    toggle.addEventListener('click', () => {
      const parentItem = toggle.closest('.menu-item-accordion');
      if (!parentItem) return;
      const expanded = parentItem.classList.toggle('is-expanded');
      toggle.setAttribute('aria-expanded', expanded ? 'true' : 'false');
    });
  });

  slideMenu.querySelectorAll('.menu-list a, .action-pill, .menu-mobile-enquire a').forEach(link => {
    link.addEventListener('click', () => {
      closeMenu();
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && slideMenu.classList.contains('open')) {
      closeMenu();
    }
  });
}

/* 3. Avenue25 Developer Dossier Popup (#aboutAvalandPopup) */
function initDeveloperPopup() {
  const openTriggers = document.querySelectorAll('.about-avaland-pop, [data-open-developer]');
  const popup = document.getElementById('aboutAvalandPopup') || document.querySelector('.developer-popup');
  const closeBtn = document.querySelector('.cta-close-avaland-popup') || document.querySelector('.cta-close-popup');

  if (!popup) return;

  const openPopup = (e) => {
    if (e) e.preventDefault();
    popup.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  const closePopup = (e) => {
    if (e) e.preventDefault();
    popup.classList.remove('open');
    document.body.style.overflow = '';
  };

  openTriggers.forEach(btn => btn.addEventListener('click', openPopup));
  if (closeBtn) closeBtn.addEventListener('click', closePopup);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && popup.classList.contains('open')) {
      closePopup();
    }
  });
}

/* 4. Swiper Hero Carousel (Fallback to pure smooth transition if CDN fails) */
function initHeroSwiper() {
  const swiperElem = document.querySelector('.component-swiper');
  if (!swiperElem) return;

  if (typeof Swiper !== 'undefined') {
    new Swiper('.component-swiper', {
      loop: true,
      effect: 'fade',
      fadeEffect: { crossFade: true },
      speed: 1200,
      autoplay: {
        delay: 5500,
        disableOnInteraction: false,
      },
      pagination: {
        el: '.swiper-pagination',
        clickable: true,
      },
      navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
      },
    });
  } else {
    // Graceful vanilla slide rotator if Swiper bundle isn't loaded
    const slides = swiperElem.querySelectorAll('.swiper-slide');
    if (slides.length <= 1) return;

    let current = 0;
    slides.forEach((s, idx) => {
      s.style.display = idx === 0 ? 'flex' : 'none';
      s.style.opacity = idx === 0 ? '1' : '0';
      s.style.transition = 'opacity 1s ease';
    });

    setInterval(() => {
      slides[current].style.opacity = '0';
      setTimeout(() => {
        slides[current].style.display = 'none';
        current = (current + 1) % slides.length;
        slides[current].style.display = 'flex';
        setTimeout(() => {
          slides[current].style.opacity = '1';
        }, 50);
      }, 600);
    }, 6000);
  }
}

/* 4c. Signature Landmarks Architectural Editorial Gallery Controller */
function initLandmarksGallery() {
  const swiperElem = document.querySelector('.landmarks-swiper');
  if (!swiperElem) return;

  const numBtns = document.querySelectorAll('.nav-rail-num');
  const prevRail = document.querySelector('.nav-rail-prev');
  const nextRail = document.querySelector('.nav-rail-next');
  const floatNext = document.querySelector('.landmarks-floating-next-btn');

  let swiperInstance = null;
  let activeIndex = 0;

  function updateActiveIndex(idx) {
    activeIndex = idx;
    const currentDigit = document.querySelector('.current-rail-digit');
    if (currentDigit) {
      currentDigit.textContent = `0${idx + 1}`;
    }

    numBtns.forEach(btn => {
      const bIdx = parseInt(btn.getAttribute('data-index'), 10);
      if (bIdx === idx) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    const cards = document.querySelectorAll('.landmark-editorial-card');
    cards.forEach(card => {
      const cIdx = parseInt(card.getAttribute('data-card-index'), 10);
      if (cIdx === idx) {
        card.classList.add('is-active-focus');
      } else {
        card.classList.remove('is-active-focus');
      }
    });
  }

  if (typeof Swiper !== 'undefined') {
    swiperInstance = new Swiper('.landmarks-swiper', {
      slidesPerView: 1.15,
      spaceBetween: 16,
      speed: 650,
      grabCursor: true,
      watchOverflow: true,
      pagination: {
        el: '.landmarks-mobile-dots',
        clickable: true,
      },
      breakpoints: {
        640: {
          slidesPerView: 2,
          spaceBetween: 18,
        },
        1024: {
          slidesPerView: 3,
          spaceBetween: 20,
          allowTouchMove: false,
        },
      },
      on: {
        slideChange: function () {
          updateActiveIndex(this.realIndex);
        },
      },
    });
  }

  // Connect left rail indicator buttons
  numBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.getAttribute('data-index'), 10);
      if (swiperInstance && window.innerWidth < 1024) {
        swiperInstance.slideTo(idx);
      } else {
        updateActiveIndex(idx);
      }
    });
  });

  // Connect previous arrow
  if (prevRail) {
    prevRail.addEventListener('click', () => {
      let prevIdx = (activeIndex - 1 + 3) % 3;
      if (swiperInstance && window.innerWidth < 1024) {
        swiperInstance.slideTo(prevIdx);
      } else {
        updateActiveIndex(prevIdx);
      }
    });
  }

  // Connect next arrows (rail next and right floating circular button)
  const handleNext = () => {
    let nextIdx = (activeIndex + 1) % 3;
    if (swiperInstance && window.innerWidth < 1024) {
      swiperInstance.slideTo(nextIdx);
    } else {
      updateActiveIndex(nextIdx);
    }
  };

  if (nextRail) nextRail.addEventListener('click', handleNext);
  if (floatNext) floatNext.addEventListener('click', handleNext);
}

/* 4b. Hero Background Video Controller (Deferred Start After Cloud Intro) */
let heroVideoStarted = false;

function markHeroVideoPlaying() {
  const wrapper = document.querySelector('.hero-video-wrapper');
  if (wrapper) {
    wrapper.classList.add('is-playing', 'video-playing');
  }
}

function startHeroVideo() {
  const video = document.querySelector('.hero-video-bg');
  if (!video) return;

  // Mobile & desktop video attributes
  video.muted = true;
  video.defaultMuted = true;
  video.playsInline = true;
  video.setAttribute('muted', '');
  video.setAttribute('playsinline', '');
  video.setAttribute('webkit-playsinline', '');

  // Add listeners to mark playing as soon as frames render
  if (!video.paused && video.currentTime > 0) {
    markHeroVideoPlaying();
  } else {
    video.addEventListener('playing', markHeroVideoPlaying, { once: true });
    video.addEventListener('timeupdate', function onFirstTime() {
      if (video.currentTime > 0) {
        markHeroVideoPlaying();
        video.removeEventListener('timeupdate', onFirstTime);
      }
    });
  }

  heroVideoStarted = true;

  const attemptPlay = () => {
    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.then(() => {
        markHeroVideoPlaying();
      }).catch((err) => {
        console.warn('Hero video autoplay restriction encountered:', err);
        // Graceful touch/click fallback if autoplay was restricted by mobile browser
        const triggerPlayOnGesture = () => {
          video.play().then(() => {
            markHeroVideoPlaying();
          }).catch(() => {});
          window.removeEventListener('touchstart', triggerPlayOnGesture);
          window.removeEventListener('click', triggerPlayOnGesture);
        };
        window.addEventListener('touchstart', triggerPlayOnGesture, { passive: true, once: true });
        window.addEventListener('click', triggerPlayOnGesture, { passive: true, once: true });
      });
    }
  };

  if (video.readyState >= 2) {
    attemptPlay();
  } else {
    attemptPlay();
    video.addEventListener('canplay', attemptPlay, { once: true });
    video.addEventListener('loadeddata', attemptPlay, { once: true });
  }
}

function initHeroVideo() {
  const video = document.querySelector('.hero-video-bg');
  if (!video) return;
  video.muted = true;
  video.defaultMuted = true;
  video.playsInline = true;
  video.setAttribute('muted', '');
  video.setAttribute('playsinline', '');
  video.setAttribute('webkit-playsinline', '');

  // Handle video load errors safely to retain the static architectural fallback background
  video.addEventListener('error', (e) => {
    console.warn('Hero video load issue, keeping fallback background:', e);
    const wrapper = document.querySelector('.hero-video-wrapper');
    if (wrapper) wrapper.classList.remove('is-playing', 'video-playing');
  });

  // Start hero background video immediately on load
  startHeroVideo();
}

/* 5. Avenue25 Scroll FadeUp Animation */
function initScrollAnimations() {
  const animElements = document.querySelectorAll('.fadeUpAnimation, .project-card, .service-card, .project-editorial-feature, .delivered-card, .home-trio-card, .about-pillar-row, .director-editorial-item, .service-detail-row');
  if (!animElements.length) return;

  if (!('IntersectionObserver' in window)) {
    animElements.forEach(el => el.classList.add('active'));
    return;
  }

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        obs.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px'
  });

  animElements.forEach(el => observer.observe(el));
}

/* 5b. Smooth Parallax Scroll for Welcome Section */
function initWelcomeParallax() {
  const welcomeSection = document.getElementById('welcome') || document.querySelector('.home-welcome-section');
  if (!welcomeSection) return;

  const welcomeContent = welcomeSection.querySelector('.welcome-container');
  if (!welcomeContent) return;

  // Respect prefers-reduced-motion
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  let ticking = false;

  const updateParallax = () => {
    const rect = welcomeSection.getBoundingClientRect();
    const windowHeight = window.innerHeight;

    // Check if section is within active viewport range (with 120px buffer)
    if (rect.bottom > -120 && rect.top < windowHeight + 120) {
      const viewportCenter = windowHeight / 2;
      const sectionCenter = rect.top + rect.height / 2;
      const distanceFromCenter = sectionCenter - viewportCenter;

      // Responsive subtle parallax shift
      // Desktop: max ~38px, Mobile: max ~18px
      const isMobile = window.innerWidth <= 768;
      const maxShift = isMobile ? 18 : 38;
      const parallaxFactor = isMobile ? 0.06 : 0.10;
      const rawShift = distanceFromCenter * parallaxFactor;
      const shift = Math.max(-maxShift, Math.min(maxShift, rawShift));

      // Layered fade curve near edges of the viewport
      let opacity = 1;
      const fadeDistance = 140;
      if (rect.top > windowHeight - fadeDistance) {
        // Entering from bottom
        const enterProgress = (windowHeight - rect.top) / fadeDistance;
        opacity = Math.max(0.65, Math.min(1, 0.65 + enterProgress * 0.35));
      } else if (rect.bottom < fadeDistance) {
        // Exiting at top
        const exitProgress = rect.bottom / fadeDistance;
        opacity = Math.max(0.65, Math.min(1, 0.65 + exitProgress * 0.35));
      }

      welcomeContent.style.transform = `translate3d(0, ${shift.toFixed(2)}px, 0)`;
      welcomeContent.style.opacity = opacity.toFixed(3);
    }
    ticking = false;
  };

  const onScroll = () => {
    if (!ticking) {
      requestAnimationFrame(updateParallax);
      ticking = true;
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });

  // Initial trigger after layout
  requestAnimationFrame(updateParallax);
}

/* 6. Projects Page Filter Tabs */
function initProjectFiltering() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-editorial-feature[data-category], .delivered-card[data-category], .project-card[data-category]');

  if (!filterBtns.length || !projectCards.length) return;

  const validCategories = Array.from(filterBtns).map(btn => btn.getAttribute('data-filter')).filter(Boolean);

  function applyFilter(filterValue) {
    projectCards.forEach(card => {
      const category = card.getAttribute('data-category');
      if (filterValue === 'all' || (category && category.includes(filterValue))) {
        card.style.display = '';
        card.classList.add('active');
      } else {
        card.style.display = 'none';
      }
    });

    // Update visibility of editorial groups based on matching items
    document.querySelectorAll('.projects-editorial-group').forEach(group => {
      const visibleItems = group.querySelectorAll('.project-editorial-feature[data-category]:not([style*="display: none"]), .delivered-card[data-category]:not([style*="display: none"])');
      if (visibleItems.length === 0 && filterValue !== 'all') {
        group.style.display = 'none';
      } else {
        group.style.display = '';
        group.querySelectorAll('.fadeUpAnimation').forEach(el => el.classList.add('active'));
      }
    });
  }

  function resolveCategory() {
    const rawHash = (window.location.hash || '').replace(/^#/, '').toLowerCase().trim();

    // 1. Direct match with a filter category (e.g. #completed, #ongoing, #layouts)
    if (rawHash && validCategories.includes(rawHash)) {
      return { category: rawHash, targetId: null };
    }

    // 2. Hash might be a specific project card ID (e.g. #urbania, #milestone, #aaryana, #aura, etc.)
    if (rawHash) {
      const targetCard = document.getElementById(rawHash);
      if (targetCard) {
        const catAttr = (targetCard.getAttribute('data-category') || '').toLowerCase();
        const matched = validCategories.find(cat => catAttr.includes(cat));
        if (matched) {
          return { category: matched, targetId: rawHash };
        }
        const parentGroup = targetCard.closest('.projects-editorial-group');
        if (parentGroup && validCategories.includes(parentGroup.id)) {
          return { category: parentGroup.id, targetId: rawHash };
        }
      }
    }

    // 3. History state
    if (history.state && history.state.category && validCategories.includes(history.state.category)) {
      return { category: history.state.category, targetId: null };
    }

    // 4. Session storage (preserves category across back/forward and navigation)
    try {
      const savedCategory = sessionStorage.getItem('tabd_active_project_category');
      if (savedCategory && validCategories.includes(savedCategory)) {
        return { category: savedCategory, targetId: null };
      }
    } catch (e) {}

    // 5. Default category: button with .active in HTML or first button
    const defaultActiveBtn = document.querySelector('.filter-btn.active') || filterBtns[0];
    const defaultCategory = defaultActiveBtn ? defaultActiveBtn.getAttribute('data-filter') : validCategories[0];
    return { category: defaultCategory, targetId: null };
  }

  function setActiveCategory(category, updateHistory = false, targetId = null) {
    if (!validCategories.includes(category)) return;

    // Update active state on filter buttons
    filterBtns.forEach(btn => {
      if (btn.getAttribute('data-filter') === category) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    // Apply card and group filtering
    applyFilter(category);

    // Save in sessionStorage
    try {
      sessionStorage.setItem('tabd_active_project_category', category);
    } catch (e) {}

    // Push new history state and update hash if this was a user interaction
    if (updateHistory) {
      const targetHash = '#' + category;
      if (window.location.hash !== targetHash) {
        history.pushState({ category: category }, '', targetHash);
      }
    }

    // If navigated via specific card hash (like #urbania), scroll to card smoothly
    if (targetId) {
      setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 100);
    }
  }

  // Filter button clicks
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filterValue = btn.getAttribute('data-filter');
      setActiveCategory(filterValue, true);
    });
  });

  // Remember active category when clicking any project link or card
  projectCards.forEach(card => {
    card.addEventListener('click', () => {
      const activeBtn = document.querySelector('.filter-btn.active');
      if (activeBtn) {
        const cat = activeBtn.getAttribute('data-filter');
        try {
          sessionStorage.setItem('tabd_active_project_category', cat);
        } catch (e) {}
      }
    });
  });

  // Listen to browser Back and Forward navigation
  window.addEventListener('popstate', () => {
    const { category, targetId } = resolveCategory();
    setActiveCategory(category, false, targetId);
  });

  window.addEventListener('hashchange', () => {
    const { category, targetId } = resolveCategory();
    setActiveCategory(category, false, targetId);
  });

  // Handle bfcache page restoration (common on mobile and desktop Back button)
  window.addEventListener('pageshow', () => {
    const { category, targetId } = resolveCategory();
    setActiveCategory(category, false, targetId);
  });

  // Initial category resolution on page load
  const initial = resolveCategory();
  if (!window.location.hash && initial.category) {
    history.replaceState({ category: initial.category }, '', '#' + initial.category);
  }
  setActiveCategory(initial.category, false, initial.targetId);
}

/* 7. Contact Form Validation and Simulation */
function initContactForm() {
  const form = document.getElementById('tabdContactForm');
  if (!form) return;

  const feedback = document.getElementById('formFeedback');

  // Clear error notice on typing
  form.querySelectorAll('input, select, textarea').forEach(field => {
    field.addEventListener('input', () => {
      if (feedback && feedback.classList.contains('error')) {
        feedback.style.display = 'none';
      }
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('contactName')?.value.trim();
    const phone = document.getElementById('contactPhone')?.value.trim();
    const email = document.getElementById('contactEmail')?.value.trim();

    if (!name || !phone || !email) {
      if (feedback) {
        feedback.className = 'form-feedback error';
        feedback.textContent = 'Please fill out all required fields before submitting.';
        feedback.style.display = 'block';
      }
      return;
    }

    const submitBtn = form.querySelector('button[type="submit"]');
    const originalContent = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span>SUBMITTING...</span>';

    setTimeout(() => {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalContent;

      if (feedback) {
        feedback.className = 'form-feedback success';
        feedback.innerHTML = `<strong>Thank you, ${name}!</strong> Your enquiry has been received. Our relationship managers will respond promptly.`;
        feedback.style.display = 'block';
      }
      form.reset();
    }, 700);
  });
}


/* 8. Facts & Figures Smooth Number Count-Up */
function initFactsCounter() {
  const counters = document.querySelectorAll('.fact-counter[data-target]');
  if (!counters.length) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const formatCounter = (val, decimals, suffix) => {
    const formatted = decimals > 0 ? val.toFixed(decimals) : Math.round(val).toString();
    return formatted + (suffix || '');
  };

  if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
    counters.forEach(el => {
      const target = parseFloat(el.getAttribute('data-target'));
      const decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
      const suffix = el.getAttribute('data-suffix') || '';
      if (!Number.isNaN(target)) {
        el.textContent = formatCounter(target, decimals, suffix);
      }
    });
    return;
  }

  const animateElement = (el) => {
    if (el.dataset.counted === 'true') return;
    el.dataset.counted = 'true';

    const target = parseFloat(el.getAttribute('data-target'));
    const decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
    const suffix = el.getAttribute('data-suffix') || '';
    if (Number.isNaN(target)) return;

    const duration = 1500;
    const startTime = performance.now();

    const step = (now) => {
      const elapsed = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - elapsed, 3);
      const current = target * eased;
      el.textContent = formatCounter(current, decimals, suffix);
      if (elapsed < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = formatCounter(target, decimals, suffix);
      }
    };

    requestAnimationFrame(step);
  };

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateElement(entry.target);
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  counters.forEach(counter => observer.observe(counter));
}

/* 9. Interactive Home Loan EMI Calculator (home-loan-calculator.html) */
function initHomeLoanCalculator() {
  const root = document.getElementById('homeLoanCalculator');
  if (!root) return;

  const DEFAULTS = {
    propertyValue: 8500000,
    downPaymentPct: 20,
    interestRate: 8.5,
    tenureYears: 20
  };

  const LIMITS = {
    minProperty: 500000,
    maxProperty: 500000000,
    sliderMaxProperty: 100000000,
    maxRate: 25,
    sliderMaxRate: 20,
    minTenure: 1,
    maxTenure: 30
  };

  const propInput = document.getElementById('propertyValueInput');
  const propRange = document.getElementById('propertyValueRange');
  const propScaleLabel = document.getElementById('propertyValueScaleLabel');
  const propError = document.getElementById('propertyValueError');

  const dpAmountInput = document.getElementById('downPaymentAmountInput');
  const dpPercentInput = document.getElementById('downPaymentPercentInput');
  const dpPercentRange = document.getElementById('downPaymentPercentRange');
  const dpSummaryLabel = document.getElementById('downPaymentSummaryLabel');
  const dpError = document.getElementById('downPaymentError');
  const pctPills = Array.from(root.querySelectorAll('.loan-pct-pill'));

  const rateInput = document.getElementById('interestRateInput');
  const rateRange = document.getElementById('interestRateRange');
  const interestTypeHint = document.getElementById('interestTypeHint');
  const rateError = document.getElementById('interestRateError');

  const tenureInput = document.getElementById('loanTenureInput');
  const tenureRange = document.getElementById('loanTenureRange');
  const monthsLabel = document.getElementById('loanMonthsLabel');
  const tenureError = document.getElementById('loanTenureError');

  const loanAmountEl = document.getElementById('calculatedLoanAmount');
  const loanLtvEl = document.getElementById('loanLtvLabel');
  const monthlyEmiEl = document.getElementById('monthlyEmiValue');
  const emiMetaEl = document.getElementById('emiMetaSummary');
  const totalLoanEl = document.getElementById('totalLoanValue');
  const totalInterestEl = document.getElementById('totalInterestValue');
  const totalPaymentEl = document.getElementById('totalPaymentValue');

  const donutPrincipalArc = document.getElementById('donutPrincipalArc');
  const donutInterestArc = document.getElementById('donutInterestArc');
  const donutCenterTotal = document.getElementById('donutCenterTotal');
  const donutSplitRatio = document.getElementById('donutSplitRatio');
  const principalSharePctEl = document.getElementById('principalSharePct');
  const interestSharePctEl = document.getElementById('interestSharePct');
  const breakdownPrincipalEl = document.getElementById('breakdownPrincipalVal');
  const breakdownInterestEl = document.getElementById('breakdownInterestVal');

  const resetBtn = document.getElementById('resetLoanCalculator');

  const state = {
    propertyValue: DEFAULTS.propertyValue,
    downPaymentMode: 'percent',
    downPaymentPct: DEFAULTS.downPaymentPct,
    downPaymentAmount: Math.round((DEFAULTS.propertyValue * DEFAULTS.downPaymentPct) / 100),
    interestRate: DEFAULTS.interestRate,
    tenureYears: DEFAULTS.tenureYears
  };

  const inrFormatter = new Intl.NumberFormat('en-IN', {
    maximumFractionDigits: 0
  });

  const formatINR = (amount) => `\u20B9 ${inrFormatter.format(Math.max(0, Math.round(amount)))}`;

  const formatCompactINR = (amount) => {
    const val = Math.max(0, Math.round(amount));
    if (val >= 10000000) {
      return `\u20B9 ${(val / 10000000).toFixed(2)} Cr`;
    }
    if (val >= 100000) {
      return `\u20B9 ${(val / 100000).toFixed(2)} Lakhs`;
    }
    return formatINR(val);
  };

  const parseNumericString = (raw) => {
    const trimmed = String(raw || '').trim();
    if (!trimmed) return NaN;
    const isNegative = trimmed.startsWith('-');
    const digits = trimmed.replace(/[^\d]/g, '');
    if (!digits) return NaN;
    const num = parseInt(digits, 10);
    return isNegative ? -num : num;
  };

  const setSliderTrack = (slider) => {
    if (!slider) return;
    const min = parseFloat(slider.min) || 0;
    const max = parseFloat(slider.max) || 100;
    const val = parseFloat(slider.value) || 0;
    const pct = max > min ? Math.min(100, Math.max(0, ((val - min) / (max - min)) * 100)) : 0;
    slider.style.setProperty('--slider-progress', `${pct.toFixed(2)}%`);
  };

  const setFieldError = (inputEl, errorEl, message) => {
    const box = inputEl ? inputEl.closest('.loan-input-box') : null;
    if (errorEl) errorEl.textContent = message || '';
    if (box) box.classList.toggle('has-error', Boolean(message));
  };

  const syncDownPaymentValues = () => {
    if (state.downPaymentMode === 'percent') {
      state.downPaymentPct = Math.min(90, Math.max(0, state.downPaymentPct));
      state.downPaymentAmount = Math.round((state.propertyValue * state.downPaymentPct) / 100);
    } else {
      state.downPaymentAmount = Math.min(state.propertyValue, Math.max(0, state.downPaymentAmount));
      state.downPaymentPct = state.propertyValue > 0
        ? (state.downPaymentAmount / state.propertyValue) * 100
        : 0;
    }
  };

  const updateDonutChart = (principal, totalInterest, totalPayment) => {
    const radius = 82;
    const circumference = 2 * Math.PI * radius;

    if (totalPayment <= 0 || principal <= 0) {
      donutPrincipalArc.style.strokeDasharray = `0 ${circumference}`;
      donutInterestArc.style.strokeDasharray = `0 ${circumference}`;
      donutInterestArc.style.strokeDashoffset = '0';
      principalSharePctEl.textContent = '0.0%';
      interestSharePctEl.textContent = '0.0%';
      donutSplitRatio.textContent = '0.0% / 0.0%';
      donutCenterTotal.textContent = formatINR(0);
      return;
    }

    const principalRatio = Math.min(1, Math.max(0, principal / totalPayment));
    const principalPct = parseFloat((principalRatio * 100).toFixed(1));
    const interestPct = parseFloat(Math.max(0, 100 - principalPct).toFixed(1));

    const principalArc = principalRatio * circumference;
    const interestArc = Math.max(0, circumference - principalArc);

    donutPrincipalArc.style.strokeDasharray = `${principalArc.toFixed(2)} ${circumference.toFixed(2)}`;
    donutInterestArc.style.strokeDasharray = `${interestArc.toFixed(2)} ${circumference.toFixed(2)}`;
    donutInterestArc.style.strokeDashoffset = `-${principalArc.toFixed(2)}`;

    principalSharePctEl.textContent = `${principalPct.toFixed(1)}%`;
    interestSharePctEl.textContent = `${interestPct.toFixed(1)}%`;
    donutSplitRatio.textContent = `${principalPct.toFixed(1)}% / ${interestPct.toFixed(1)}%`;
    donutCenterTotal.textContent = formatCompactINR(totalPayment);
  };

  const renderCalculation = () => {
    syncDownPaymentValues();

    const P = Math.max(0, state.propertyValue - state.downPaymentAmount);
    const annualRate = Math.max(0, state.interestRate);
    const tenureYears = Math.max(LIMITS.minTenure, Math.min(LIMITS.maxTenure, state.tenureYears));
    const r = annualRate / 12 / 100;
    const n = tenureYears * 12;

    let monthlyEmi = 0;
    let totalPayment = 0;
    let totalInterest = 0;

    if (P > 0 && n > 0) {
      if (r === 0) {
        const rawEmi = P / n;
        monthlyEmi = Math.round(rawEmi);
        totalPayment = P;
        totalInterest = 0;
      } else {
        const factor = Math.pow(1 + r, n);
        const rawEmi = (P * r * factor) / (factor - 1);
        monthlyEmi = Math.round(rawEmi);
        totalPayment = Math.round(rawEmi * n);
        totalInterest = Math.max(0, totalPayment - P);
      }
    }

    const ltvPct = state.propertyValue > 0 ? ((P / state.propertyValue) * 100).toFixed(1) : '0.0';
    const dpPctRounded = parseFloat(state.downPaymentPct.toFixed(1));

    propScaleLabel.textContent = formatCompactINR(state.propertyValue);
    dpSummaryLabel.textContent = `${formatINR(state.downPaymentAmount)} (${dpPctRounded.toFixed(1)}%)`;
    loanAmountEl.textContent = formatINR(P);
    loanLtvEl.textContent = `${ltvPct}% LTV`;

    interestTypeHint.textContent = annualRate === 0
      ? 'Zero-Interest Schedule Active'
      : 'Standard Reducing Balance';
    monthsLabel.textContent = `${n} Monthly Instalments`;

    monthlyEmiEl.textContent = formatINR(monthlyEmi);
    emiMetaEl.textContent = `${annualRate.toFixed(2)}% p.a. \u2022 ${tenureYears} ${tenureYears === 1 ? 'Yr' : 'Yrs'}`;
    totalLoanEl.textContent = formatINR(P);
    totalInterestEl.textContent = formatINR(totalInterest);
    totalPaymentEl.textContent = formatINR(totalPayment);

    breakdownPrincipalEl.textContent = formatINR(P);
    breakdownInterestEl.textContent = formatINR(totalInterest);

    updateDonutChart(P, totalInterest, totalPayment);

    // Sync sliders & pill highlights
    propRange.value = String(Math.min(LIMITS.sliderMaxProperty, Math.max(LIMITS.minProperty, state.propertyValue)));
    dpPercentRange.value = String(Math.min(90, Math.max(0, Math.round(state.downPaymentPct))));
    rateRange.value = String(Math.min(LIMITS.sliderMaxRate, Math.max(0, annualRate)));
    tenureRange.value = String(tenureYears);

    setSliderTrack(propRange);
    setSliderTrack(dpPercentRange);
    setSliderTrack(rateRange);
    setSliderTrack(tenureRange);

    pctPills.forEach(pill => {
      const targetPct = parseFloat(pill.getAttribute('data-pct'));
      const isMatch = Math.abs(state.downPaymentPct - targetPct) < 0.15;
      pill.classList.toggle('active', isMatch);
      pill.setAttribute('aria-pressed', isMatch ? 'true' : 'false');
    });
  };

  // A. Property Value events
  propInput.addEventListener('input', () => {
    const parsed = parseNumericString(propInput.value);
    if (Number.isNaN(parsed)) {
      setFieldError(propInput, propError, 'Please enter a valid property price.');
      return;
    }
    if (parsed < LIMITS.minProperty) {
      setFieldError(propInput, propError, `Minimum property value is ${formatINR(LIMITS.minProperty)}.`);
      state.propertyValue = LIMITS.minProperty;
    } else if (parsed > LIMITS.maxProperty) {
      setFieldError(propInput, propError, `Maximum supported property value is ${formatINR(LIMITS.maxProperty)}.`);
      state.propertyValue = LIMITS.maxProperty;
    } else {
      setFieldError(propInput, propError, '');
      state.propertyValue = parsed;
    }
    if (state.downPaymentMode === 'percent') {
      dpAmountInput.value = inrFormatter.format(Math.round((state.propertyValue * state.downPaymentPct) / 100));
    } else if (state.downPaymentAmount > state.propertyValue) {
      state.downPaymentAmount = state.propertyValue;
      dpAmountInput.value = inrFormatter.format(state.downPaymentAmount);
    }
    renderCalculation();
  });

  propInput.addEventListener('blur', () => {
    setFieldError(propInput, propError, '');
    propInput.value = inrFormatter.format(state.propertyValue);
    renderCalculation();
  });

  propRange.addEventListener('input', () => {
    setFieldError(propInput, propError, '');
    state.propertyValue = parseInt(propRange.value, 10) || DEFAULTS.propertyValue;
    propInput.value = inrFormatter.format(state.propertyValue);
    if (state.downPaymentMode === 'percent') {
      dpAmountInput.value = inrFormatter.format(Math.round((state.propertyValue * state.downPaymentPct) / 100));
    } else {
      if (state.downPaymentAmount > state.propertyValue) {
        state.downPaymentAmount = state.propertyValue;
        dpAmountInput.value = inrFormatter.format(state.downPaymentAmount);
      }
      dpPercentInput.value = ((state.downPaymentAmount / state.propertyValue) * 100).toFixed(1).replace(/\.0$/, '');
    }
    renderCalculation();
  });

  // B. Down Payment events (Amount, %, Slider, Pills)
  dpAmountInput.addEventListener('input', () => {
    state.downPaymentMode = 'amount';
    const parsed = parseNumericString(dpAmountInput.value);
    if (Number.isNaN(parsed)) {
      setFieldError(dpAmountInput, dpError, 'Please enter a valid down payment amount.');
      return;
    }
    if (parsed < 0) {
      setFieldError(dpAmountInput, dpError, 'Down payment cannot be negative.');
      state.downPaymentAmount = 0;
    } else if (parsed > state.propertyValue) {
      setFieldError(dpAmountInput, dpError, 'Down payment cannot exceed the property value.');
      state.downPaymentAmount = state.propertyValue;
    } else {
      setFieldError(dpAmountInput, dpError, '');
      state.downPaymentAmount = parsed;
    }
    const pct = state.propertyValue > 0 ? (state.downPaymentAmount / state.propertyValue) * 100 : 0;
    dpPercentInput.value = pct.toFixed(1).replace(/\.0$/, '');
    renderCalculation();
  });

  dpAmountInput.addEventListener('blur', () => {
    setFieldError(dpAmountInput, dpError, '');
    dpAmountInput.value = inrFormatter.format(state.downPaymentAmount);
    renderCalculation();
  });

  dpPercentInput.addEventListener('input', () => {
    state.downPaymentMode = 'percent';
    const val = parseFloat(dpPercentInput.value);
    if (Number.isNaN(val)) {
      setFieldError(dpPercentInput, dpError, 'Enter a percentage between 0% and 90%.');
      return;
    }
    if (val < 0 || val > 90) {
      setFieldError(dpPercentInput, dpError, 'Down payment percentage must be between 0% and 90%.');
      state.downPaymentPct = Math.min(90, Math.max(0, val));
    } else {
      setFieldError(dpPercentInput, dpError, '');
      state.downPaymentPct = val;
    }
    dpAmountInput.value = inrFormatter.format(Math.round((state.propertyValue * state.downPaymentPct) / 100));
    renderCalculation();
  });

  dpPercentInput.addEventListener('blur', () => {
    setFieldError(dpPercentInput, dpError, '');
    dpPercentInput.value = state.downPaymentPct.toFixed(1).replace(/\.0$/, '');
    dpAmountInput.value = inrFormatter.format(state.downPaymentAmount);
    renderCalculation();
  });

  dpPercentRange.addEventListener('input', () => {
    setFieldError(dpAmountInput, dpError, '');
    setFieldError(dpPercentInput, dpError, '');
    state.downPaymentMode = 'percent';
    state.downPaymentPct = parseFloat(dpPercentRange.value) || 0;
    dpPercentInput.value = String(state.downPaymentPct);
    dpAmountInput.value = inrFormatter.format(Math.round((state.propertyValue * state.downPaymentPct) / 100));
    renderCalculation();
  });

  pctPills.forEach(pill => {
    pill.addEventListener('click', () => {
      setFieldError(dpAmountInput, dpError, '');
      setFieldError(dpPercentInput, dpError, '');
      state.downPaymentMode = 'percent';
      state.downPaymentPct = parseFloat(pill.getAttribute('data-pct')) || 20;
      dpPercentInput.value = String(state.downPaymentPct);
      dpAmountInput.value = inrFormatter.format(Math.round((state.propertyValue * state.downPaymentPct) / 100));
      renderCalculation();
    });
  });

  // D. Interest Rate events
  rateInput.addEventListener('input', () => {
    const val = parseFloat(rateInput.value);
    if (Number.isNaN(val)) {
      setFieldError(rateInput, rateError, 'Enter an annual interest rate between 0% and 25%.');
      return;
    }
    if (val < 0 || val > LIMITS.maxRate) {
      setFieldError(rateInput, rateError, `Interest rate must be between 0% and ${LIMITS.maxRate}%.`);
      state.interestRate = Math.min(LIMITS.maxRate, Math.max(0, val));
    } else {
      setFieldError(rateInput, rateError, '');
      state.interestRate = val;
    }
    renderCalculation();
  });

  rateInput.addEventListener('blur', () => {
    setFieldError(rateInput, rateError, '');
    rateInput.value = String(state.interestRate);
    renderCalculation();
  });

  rateRange.addEventListener('input', () => {
    setFieldError(rateInput, rateError, '');
    state.interestRate = parseFloat(rateRange.value) || 0;
    rateInput.value = String(state.interestRate);
    renderCalculation();
  });

  // E. Loan Tenure events
  tenureInput.addEventListener('input', () => {
    const val = parseInt(tenureInput.value, 10);
    if (Number.isNaN(val)) {
      setFieldError(tenureInput, tenureError, `Enter a tenure between ${LIMITS.minTenure} and ${LIMITS.maxTenure} years.`);
      return;
    }
    if (val < LIMITS.minTenure || val > LIMITS.maxTenure) {
      setFieldError(tenureInput, tenureError, `Loan tenure must be between ${LIMITS.minTenure} and ${LIMITS.maxTenure} years.`);
      state.tenureYears = Math.min(LIMITS.maxTenure, Math.max(LIMITS.minTenure, val));
    } else {
      setFieldError(tenureInput, tenureError, '');
      state.tenureYears = val;
    }
    renderCalculation();
  });

  tenureInput.addEventListener('blur', () => {
    setFieldError(tenureInput, tenureError, '');
    tenureInput.value = String(state.tenureYears);
    renderCalculation();
  });

  tenureRange.addEventListener('input', () => {
    setFieldError(tenureInput, tenureError, '');
    state.tenureYears = parseInt(tenureRange.value, 10) || DEFAULTS.tenureYears;
    tenureInput.value = String(state.tenureYears);
    renderCalculation();
  });

  // Reset Calculator
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      state.propertyValue = DEFAULTS.propertyValue;
      state.downPaymentMode = 'percent';
      state.downPaymentPct = DEFAULTS.downPaymentPct;
      state.downPaymentAmount = Math.round((DEFAULTS.propertyValue * DEFAULTS.downPaymentPct) / 100);
      state.interestRate = DEFAULTS.interestRate;
      state.tenureYears = DEFAULTS.tenureYears;

      propInput.value = inrFormatter.format(state.propertyValue);
      dpAmountInput.value = inrFormatter.format(state.downPaymentAmount);
      dpPercentInput.value = String(state.downPaymentPct);
      rateInput.value = String(state.interestRate);
      tenureInput.value = String(state.tenureYears);

      setFieldError(propInput, propError, '');
      setFieldError(dpAmountInput, dpError, '');
      setFieldError(dpPercentInput, dpError, '');
      setFieldError(rateInput, rateError, '');
      setFieldError(tenureInput, tenureError, '');

      renderCalculation();
    });
  }

  // Initial sync render
  renderCalculation();
}

/* 10. Unified OTP-Verified Enquiry System (Homepage Section + Navbar Enquire Now Modal) */
function initEnquirySystem() {
  const PROJECT_OPTIONS = [
    'The Avenue Urbania (3 & 4 BHK)',
    'The Avenue Milestone',
    'The Avenue Classico',
    'The Avenue Aaryana',
    'Viraj Avenue',
    'The Avenue Aura',
    'The Avenue Bliss',
    'The Avenue Flora',
    'The Avenue Commercial',
    'Completed NA Plots (Pathardi / Indira Nagar)',
    'General Property Enquiry'
  ];

  const escapeAttr = (s) => String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  function normalizeTenDigits(raw) {
    const d = String(raw || '').replace(/\D/g, '');
    if (d.length === 10 && /^[6-9]\d{9}$/.test(d)) return d;
    if (d.length === 12 && d.startsWith('91') && /^[6-9]\d{9}$/.test(d.slice(2))) return d.slice(2);
    if (d.length === 11 && d.startsWith('0') && /^[6-9]\d{9}$/.test(d.slice(1))) return d.slice(1);
    return '';
  }

  function mountEnquiryForm(container, source) {
    if (!container || container.dataset.mounted === 'true') return null;
    container.dataset.mounted = 'true';
    const uid = `${source}-${Math.random().toString(36).slice(2, 7)}`;

    const projectOptionsHtml = [
      '<option value="">Select Interested Project / Option</option>',
      ...PROJECT_OPTIONS.map((p) => `<option value="${escapeAttr(p)}">${escapeAttr(p)}</option>`)
    ].join('');

    container.innerHTML = `
      <form class="ave-enquiry-form" novalidate autocomplete="on">
        <div class="ave-form-grid">
          <div class="ave-field">
            <label for="${uid}-name">Full Name <span class="ave-req">*</span></label>
            <input type="text" id="${uid}-name" name="fullName" class="ave-input" placeholder="Enter your full name" required maxlength="120" />
          </div>

          <div class="ave-field">
            <label for="${uid}-email">Email Address <span class="ave-req">*</span></label>
            <input type="email" id="${uid}-email" name="email" class="ave-input" placeholder="name@example.com" required maxlength="140" />
          </div>

          <div class="ave-field ave-field-full">
            <label for="${uid}-mobile">Mobile Number (OTP Verification Required) <span class="ave-req">*</span></label>
            <div class="ave-mobile-row">
              <div class="ave-phone-group">
                <span class="ave-phone-prefix">+91</span>
                <input type="tel" id="${uid}-mobile" name="mobile" inputmode="numeric" maxlength="14" placeholder="10-digit mobile number" required />
              </div>
              <button type="button" class="ave-verify-btn">Verify Mobile Number</button>
            </div>
          </div>

          <div class="ave-field ave-field-full ave-otp-panel" hidden>
            <div class="ave-otp-top">
              <span class="ave-otp-caption">Enter the 6-digit OTP sent to your mobile</span>
              <span class="ave-otp-timer">Valid for 05:00</span>
            </div>
            <div class="ave-otp-controls">
              <input type="text" class="ave-otp-input" inputmode="numeric" maxlength="6" placeholder="------" aria-label="Enter 6-digit OTP" autocomplete="one-time-code" />
              <button type="button" class="ave-otp-confirm-btn">Verify OTP</button>
              <button type="button" class="ave-resend-btn" disabled>Resend OTP (30s)</button>
            </div>
          </div>

          <div class="ave-field ave-field-full ave-verified-banner" hidden>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>
            <span class="ave-verified-text">Mobile number verified via SMS OTP</span>
          </div>

          <div class="ave-field">
            <label for="${uid}-project">Interested In <span class="ave-req">*</span></label>
            <select id="${uid}-project" name="interestedProject" class="ave-input" required>
              ${projectOptionsHtml}
            </select>
          </div>

          <div class="ave-field">
            <label>Property Type <span class="ave-req">*</span></label>
            <div class="ave-type-toggle" role="radiogroup" aria-label="Property Type">
              <div class="ave-type-option">
                <input type="radio" id="${uid}-res" name="${uid}-ptype" value="Residential" checked />
                <label for="${uid}-res">Residential</label>
              </div>
              <div class="ave-type-option">
                <input type="radio" id="${uid}-com" name="${uid}-ptype" value="Commercial" />
                <label for="${uid}-com">Commercial</label>
              </div>
            </div>
          </div>

          <div class="ave-field ave-field-full">
            <label for="${uid}-msg">Message</label>
            <textarea id="${uid}-msg" name="message" class="ave-input" rows="3" maxlength="1500" placeholder="Share preferred configuration, budget range, or preferred callback time..."></textarea>
          </div>
        </div>

        <div class="ave-status-msg" role="alert" aria-live="polite"></div>

        <button type="submit" class="ave-submit-btn" disabled>
          <span>Submit Enquiry</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
        </button>
      </form>

      <div class="ave-success-panel" hidden>
        <div class="ave-success-icon" aria-hidden="true">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>
        </div>
        <h3>Enquiry Received</h3>
        <p class="ave-success-copy">Thank you for verifying your mobile number and contacting The Avenue. Our relationship team will reach out shortly.</p>
        <div class="ave-success-ref">Reference: <span class="ave-ref-code">—</span></div>
        <div>
          <button type="button" class="ave-another-btn">Submit Another Enquiry</button>
        </div>
      </div>
    `;

    const form = container.querySelector('.ave-enquiry-form');
    const nameInput = form.querySelector(`#${uid}-name`);
    const emailInput = form.querySelector(`#${uid}-email`);
    const mobileInput = form.querySelector(`#${uid}-mobile`);
    const projectSelect = form.querySelector(`#${uid}-project`);
    const msgInput = form.querySelector(`#${uid}-msg`);

    const verifyTriggerBtn = form.querySelector('.ave-verify-btn');
    const otpPanel = form.querySelector('.ave-otp-panel');
    const otpCaption = form.querySelector('.ave-otp-caption');
    const otpTimerEl = form.querySelector('.ave-otp-timer');
    const otpInput = form.querySelector('.ave-otp-input');
    const otpConfirmBtn = form.querySelector('.ave-otp-confirm-btn');
    const resendBtn = form.querySelector('.ave-resend-btn');
    const verifiedBanner = form.querySelector('.ave-verified-banner');
    const verifiedText = form.querySelector('.ave-verified-text');
    const statusMsg = form.querySelector('.ave-status-msg');
    const submitBtn = form.querySelector('.ave-submit-btn');

    const successPanel = container.querySelector('.ave-success-panel');
    const refCodeEl = container.querySelector('.ave-ref-code');
    const anotherBtn = container.querySelector('.ave-another-btn');

    const otpState = {
      sessionId: '',
      verificationToken: '',
      verifiedMobile: '',
      verified: false,
      expiryHandle: null,
      cooldownHandle: null
    };

    const showStatus = (text, kind = 'error') => {
      if (!text) {
        statusMsg.textContent = '';
        statusMsg.className = 'ave-status-msg';
        return;
      }
      statusMsg.textContent = text;
      statusMsg.className = `ave-status-msg ${kind === 'info' ? 'is-info' : 'is-error'}`;
    };

    const clearTimers = () => {
      if (otpState.expiryHandle) {
        clearInterval(otpState.expiryHandle);
        otpState.expiryHandle = null;
      }
      if (otpState.cooldownHandle) {
        clearInterval(otpState.cooldownHandle);
        otpState.cooldownHandle = null;
      }
    };

    const resetVerification = () => {
      clearTimers();
      otpState.sessionId = '';
      otpState.verificationToken = '';
      otpState.verifiedMobile = '';
      otpState.verified = false;
      otpPanel.hidden = true;
      verifiedBanner.hidden = true;
      otpInput.value = '';
      verifyTriggerBtn.classList.remove('is-verified');
      verifyTriggerBtn.textContent = 'Verify Mobile Number';
      verifyTriggerBtn.disabled = false;
      submitBtn.disabled = true;
    };

    const startTimers = (expiresInSec, cooldownSec) => {
      clearTimers();
      let remainingExp = expiresInSec;
      const updateExpiry = () => {
        if (remainingExp <= 0) {
          clearInterval(otpState.expiryHandle);
          otpState.expiryHandle = null;
          otpTimerEl.textContent = 'OTP Expired';
          return;
        }
        const mm = String(Math.floor(remainingExp / 60)).padStart(2, '0');
        const ss = String(remainingExp % 60).padStart(2, '0');
        otpTimerEl.textContent = `Valid for ${mm}:${ss}`;
        remainingExp -= 1;
      };
      updateExpiry();
      otpState.expiryHandle = setInterval(updateExpiry, 1000);

      let remainingCd = cooldownSec;
      const updateCooldown = () => {
        if (remainingCd <= 0) {
          clearInterval(otpState.cooldownHandle);
          otpState.cooldownHandle = null;
          resendBtn.disabled = false;
          resendBtn.textContent = 'Resend OTP';
          return;
        }
        resendBtn.disabled = true;
        resendBtn.textContent = `Resend OTP (${remainingCd}s)`;
        remainingCd -= 1;
      };
      updateCooldown();
      otpState.cooldownHandle = setInterval(updateCooldown, 1000);
    };

    const requestOtp = async (isResend = false) => {
      showStatus('');
      const tenDigits = normalizeTenDigits(mobileInput.value);
      if (!tenDigits) {
        showStatus('Please enter a valid 10-digit Indian mobile number.');
        mobileInput.focus();
        return;
      }

      const activeBtn = isResend ? resendBtn : verifyTriggerBtn;
      const prevLabel = activeBtn.textContent;
      verifyTriggerBtn.disabled = true;
      resendBtn.disabled = true;
      activeBtn.textContent = isResend ? 'Sending...' : 'Sending OTP...';

      try {
        const res = await fetch('/api/otp/send', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            mobile: tenDigits,
            sessionId: isResend ? otpState.sessionId : ''
          })
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || !data.ok) {
          showStatus(data.error || 'Unable to send OTP right now.');
          verifyTriggerBtn.disabled = false;
          verifyTriggerBtn.textContent = 'Verify Mobile Number';
          if (data.retryAfterSeconds) {
            startTimers(300, data.retryAfterSeconds);
          } else if (isResend) {
            resendBtn.disabled = false;
            resendBtn.textContent = 'Resend OTP';
          }
          return;
        }

        otpState.sessionId = data.sessionId;
        otpState.verified = false;
        otpState.verificationToken = '';
        submitBtn.disabled = true;
        verifiedBanner.hidden = true;
        otpPanel.hidden = false;
        otpCaption.textContent = `Enter the 6-digit OTP sent to ${data.maskedMobile}`;
        otpInput.value = '';
        verifyTriggerBtn.disabled = false;
        verifyTriggerBtn.textContent = 'Change / Re-send';
        startTimers(data.expiresInSeconds || 300, data.cooldownSeconds || 30);
        otpInput.focus();
      } catch {
        showStatus('Network error while contacting OTP service. Please ensure the backend server is running.');
        verifyTriggerBtn.disabled = false;
        verifyTriggerBtn.textContent = prevLabel === 'Sending OTP...' ? 'Verify Mobile Number' : prevLabel;
        if (isResend) resendBtn.disabled = false;
      }
    };

    const verifyEnteredOtp = async () => {
      showStatus('');
      const tenDigits = normalizeTenDigits(mobileInput.value);
      const otpCode = String(otpInput.value || '').replace(/\D/g, '').slice(0, 6);
      if (!otpState.sessionId || !tenDigits) {
        showStatus('Please request an OTP first.');
        return;
      }
      if (!/^\d{6}$/.test(otpCode)) {
        showStatus('Please enter the 6-digit OTP.');
        otpInput.focus();
        return;
      }

      otpConfirmBtn.disabled = true;
      otpConfirmBtn.textContent = 'Verifying...';

      try {
        const res = await fetch('/api/otp/verify', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            sessionId: otpState.sessionId,
            mobile: tenDigits,
            otp: otpCode
          })
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || !data.ok) {
          showStatus(data.error || 'OTP verification failed.');
          otpConfirmBtn.disabled = false;
          otpConfirmBtn.textContent = 'Verify OTP';
          return;
        }

        clearTimers();
        otpState.verified = true;
        otpState.verifiedMobile = tenDigits;
        otpState.verificationToken = data.verificationToken;

        otpPanel.hidden = true;
        verifiedBanner.hidden = false;
        verifiedText.textContent = `Verified mobile number: ${data.verifiedMobile}`;
        verifyTriggerBtn.classList.add('is-verified');
        verifyTriggerBtn.textContent = 'Verified';
        verifyTriggerBtn.disabled = true;
        submitBtn.disabled = false;
        otpConfirmBtn.disabled = false;
        otpConfirmBtn.textContent = 'Verify OTP';
      } catch {
        showStatus('Unable to verify OTP due to a network error.');
        otpConfirmBtn.disabled = false;
        otpConfirmBtn.textContent = 'Verify OTP';
      }
    };

    mobileInput.addEventListener('input', () => {
      const currentDigits = normalizeTenDigits(mobileInput.value);
      if (otpState.sessionId && currentDigits !== otpState.verifiedMobile) {
        resetVerification();
      }
    });

    verifyTriggerBtn.addEventListener('click', () => requestOtp(false));
    resendBtn.addEventListener('click', () => requestOtp(true));
    otpConfirmBtn.addEventListener('click', verifyEnteredOtp);
    otpInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        verifyEnteredOtp();
      }
    });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      showStatus('');

      const fullName = nameInput.value.trim();
      const email = emailInput.value.trim();
      const tenDigits = normalizeTenDigits(mobileInput.value);
      const interestedProject = projectSelect.value;
      const checkedType = form.querySelector(`input[name="${uid}-ptype"]:checked`);
      const propertyType = checkedType ? checkedType.value : 'Residential';
      const message = msgInput.value.trim();

      if (fullName.length < 2) {
        showStatus('Please enter your full name.');
        nameInput.focus();
        return;
      }
      if (!tenDigits) {
        showStatus('Please enter a valid 10-digit Indian mobile number.');
        mobileInput.focus();
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
        showStatus('Please enter a valid email address.');
        emailInput.focus();
        return;
      }
      if (!interestedProject) {
        showStatus('Please select a project from the Interested In dropdown.');
        projectSelect.focus();
        return;
      }
      if (!otpState.verified || !otpState.verificationToken || tenDigits !== otpState.verifiedMobile) {
        showStatus('Please complete mobile OTP verification before submitting.');
        return;
      }

      const prevBtnHtml = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<span>Submitting Enquiry...</span>';

      try {
        const res = await fetch('/api/enquiries', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            fullName,
            mobile: tenDigits,
            email,
            interestedProject,
            propertyType,
            message,
            source,
            sessionId: otpState.sessionId,
            verificationToken: otpState.verificationToken
          })
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || !data.ok) {
          showStatus(data.error || 'Could not submit enquiry. Please verify again.');
          submitBtn.disabled = false;
          submitBtn.innerHTML = prevBtnHtml;
          return;
        }

        refCodeEl.textContent = data.referenceId;
        form.hidden = true;
        successPanel.hidden = false;
        submitBtn.innerHTML = prevBtnHtml;
      } catch {
        showStatus('Network error while submitting enquiry. Please try again.');
        submitBtn.disabled = false;
        submitBtn.innerHTML = prevBtnHtml;
      }
    });

    anotherBtn.addEventListener('click', () => {
      form.reset();
      resetVerification();
      showStatus('');
      form.hidden = false;
      successPanel.hidden = true;
    });

    return { reset: resetVerification };
  }

  // 1. Mount Homepage Enquiry Form if present
  const prefillEnquiryFields = (mountEl, projectValue) => {
    if (!mountEl || !projectValue) return;
    const sel = mountEl.querySelector('select[name="interestedProject"]');
    if (sel && Array.from(sel.options).some((o) => o.value === projectValue)) {
      sel.value = projectValue;
    }
    const isCommercial = /flora|commercial|viraj/i.test(projectValue);
    const radio = mountEl.querySelector(`input[type="radio"][value="${isCommercial ? 'Commercial' : 'Residential'}"]`);
    if (radio) radio.checked = true;
  };

  const homeMount = document.getElementById('homeEnquiryMount');
  if (homeMount) {
    mountEnquiryForm(homeMount, 'homepage');
  }

  // 2. Create & Bind Global Navbar "Enquire Now" Modal Popup
  let modalBackdrop = document.getElementById('enquireNowModal');
  if (!modalBackdrop) {
    modalBackdrop = document.createElement('div');
    modalBackdrop.id = 'enquireNowModal';
    modalBackdrop.className = 'ave-modal-backdrop';
    modalBackdrop.setAttribute('role', 'dialog');
    modalBackdrop.setAttribute('aria-modal', 'true');
    modalBackdrop.setAttribute('aria-labelledby', 'aveModalTitle');
    modalBackdrop.setAttribute('aria-hidden', 'true');
    modalBackdrop.innerHTML = `
      <div class="ave-modal-dialog">
        <div class="ave-modal-header">
          <div>
            <span class="ave-modal-eyebrow">Direct Property Advisory</span>
            <h2 id="aveModalTitle" class="ave-modal-title">Let&rsquo;s Find Your Perfect Space</h2>
            <p class="ave-modal-sub">Verify your mobile number via SMS OTP to register your priority enquiry.</p>
          </div>
          <button type="button" class="ave-modal-close" aria-label="Close Enquiry Modal">&times;</button>
        </div>
        <div id="modalEnquiryMount"></div>
      </div>
    `;
    document.body.appendChild(modalBackdrop);
  }

  const modalMount = modalBackdrop.querySelector('#modalEnquiryMount');
  mountEnquiryForm(modalMount, 'navbar-modal');
  const modalCloseBtn = modalBackdrop.querySelector('.ave-modal-close');
  let lastTriggerEl = null;

  const openModal = (triggerEl, preselectedProject) => {
    lastTriggerEl = triggerEl || document.activeElement;
    // Close mobile slide drawer if open
    const slideMenu = document.getElementById('headerMenuSlide');
    const overlaySlide = document.getElementById('overlaySlide');
    if (slideMenu && slideMenu.classList.contains('open')) {
      slideMenu.classList.remove('open');
      if (overlaySlide) overlaySlide.classList.remove('open');
      document.querySelectorAll('.menu-cta-menu-hamburger, .menu-trigger').forEach((b) => b.setAttribute('aria-expanded', 'false'));
      slideMenu.setAttribute('aria-hidden', 'true');
    }

    if (preselectedProject) {
      prefillEnquiryFields(modalMount, preselectedProject);
    }

    modalBackdrop.classList.add('is-open');
    modalBackdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    const firstInput = modalBackdrop.querySelector('input[name="fullName"]');
    if (firstInput) setTimeout(() => firstInput.focus(), 60);
  };

  window.openAvenueEnquiryModal = (preselectedProject = '') => {
    openModal(document.activeElement, preselectedProject);
  };

  // Handle cross-page redirects from brochures or chat assistant (?enquire=1&project=...)
  try {
    const params = new URLSearchParams(window.location.search);
    const paramProject = params.get('project') || '';
    if (paramProject && homeMount) {
      prefillEnquiryFields(homeMount, paramProject);
    }
    if (params.get('enquire') === 'modal') {
      setTimeout(() => openModal(null, paramProject), 150);
    }
  } catch {}

  const closeModal = () => {
    if (!modalBackdrop.classList.contains('is-open')) return;
    modalBackdrop.classList.remove('is-open');
    modalBackdrop.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      lastTriggerEl.focus();
    }
  };

  document.querySelectorAll('.btn-header-enquire').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openModal(btn);
    });
  });

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeModal);
  }

  modalBackdrop.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) {
      closeModal();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalBackdrop.classList.contains('is-open')) {
      closeModal();
    }
  });
}
