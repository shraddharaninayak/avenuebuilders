import { useCallback, useEffect, useRef, useState } from 'react';

const NO_MODAL = { open: false, src: '', title: '', download: undefined };

// Shared behaviour of the digital-brochure pages: mobile sidebar, scroll-spy + back-to-top,
// floor-plan lightbox, plan tab filter and the (simulated) inquiry form.
export default function useBrochure(o) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState(o.initialSection);
  const [backVisible, setBackVisible] = useState(false);
  const [modal, setModal] = useState(NO_MODAL);
  const [planFilter, setPlanFilter] = useState('all');
  const [feedback, setFeedback] = useState({ text: '' });
  const feedbackTimer = useRef(0);

  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const toggleMenu = useCallback(() => setMenuOpen((v) => !v), []);

  // Scroll-spy + back-to-top. Section geometry is read from the DOM at scroll time.
  useEffect(() => {
    const sections = document.querySelectorAll(o.sectionSelector);
    const update = () => {
      setBackVisible(window.scrollY > 400);
      const pos = window.scrollY + o.offset;
      sections.forEach((s) => {
        if (pos >= s.offsetTop && pos < s.offsetTop + s.offsetHeight && s.id) setActiveSection(s.id);
      });
    };
    window.addEventListener('scroll', update, { passive: true });
    if (o.spyOnMount) update();
    return () => window.removeEventListener('scroll', update);
  }, [o.sectionSelector, o.offset, o.spyOnMount]);

  // Body scroll lock (modal always; sidebar only on pages that did so originally) and Escape-to-close.
  useEffect(() => {
    const locked = modal.open || (o.lockBodyOnMenu && menuOpen);
    document.body.style.overflow = locked ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [modal.open, menuOpen, o.lockBodyOnMenu]);

  const closeModal = useCallback(() => setModal(NO_MODAL), []);
  useEffect(() => {
    if (!modal.open) return undefined;
    const onKey = (e) => e.key === 'Escape' && closeModal();
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [modal.open, closeModal]);

  const openModal = useCallback((src, title) => {
    setModal({
      open: true,
      src,
      title: title || o.defaultTitle,
      download: o.planModal ? `${(title || '').replace(/\s+/g, '_')}.jpg` : undefined,
    });
  }, [o.defaultTitle, o.planModal]);

  const onModalBackdropClick = useCallback((e) => { if (e.target === e.currentTarget) closeModal(); }, [closeModal]);

  const onNavClick = useCallback((e) => {
    const href = e.currentTarget.getAttribute('href');
    if (o.smoothNav && href?.startsWith('#')) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) { closeMenu(); target.scrollIntoView({ behavior: 'smooth' }); }
    } else closeMenu();
  }, [o.smoothNav, closeMenu]);

  const onPlanImageClick = useCallback((e) => {
    e.currentTarget.closest(`.${o.p}-plan-card`)?.querySelector(`.${o.p}-enlarge-btn`)?.click();
  }, [o.p]);

  useEffect(() => () => clearTimeout(feedbackTimer.current), []);
  const onSubmit = useCallback((e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const raw = form.elements[`${o.p}Name`].value;
    const name = o.formKind === 'A' ? raw.trim() : raw;
    setFeedback({ text: `Thank you, ${name}! ${o.message}` });
    form.reset();
    if (o.formKind === 'A') {
      clearTimeout(feedbackTimer.current);
      feedbackTimer.current = setTimeout(() => setFeedback({ text: '' }), 6000);
    }
  }, [o.p, o.formKind, o.message]);

  return {
    menuOpen, toggleMenu, closeMenu, activeSection, backVisible, modal, openModal, closeModal, onModalBackdropClick,
    onNavClick, onPlanImageClick, planFilter, setPlanFilter, feedback, onSubmit,
  };
}
