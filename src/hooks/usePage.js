import { useEffect } from 'react';

const SITE = import.meta.env.VITE_SITE_URL || '';

function setMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!content) { el?.remove(); return; }
  if (!el) { el = document.createElement('meta'); el.setAttribute(attr, key); document.head.appendChild(el); }
  el.setAttribute('content', content);
}

// Per-route <title>, description, Open Graph / Twitter tags and (legacy brochure pages) <body> class.
// Note: client-side only. Social crawlers that don't run JS see the defaults in index.html; see docs for prerendering.
export default function usePage({ title, description = '', bodyClass = '', image = '/assets/25-scaled.jpg', type = 'website' }) {
  useEffect(() => {
    const origin = SITE || window.location.origin;
    const url = origin + window.location.pathname;
    document.title = title;
    setMeta('name', 'description', description);
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:type', type);
    setMeta('property', 'og:url', url);
    setMeta('property', 'og:image', image.startsWith('http') ? image : origin + image);
    setMeta('property', 'og:site_name', 'The Avenue Builders & Developers');
    setMeta('name', 'twitter:card', 'summary_large_image');
    const classes = bodyClass.split(/\s+/).filter(Boolean);
    if (classes.length) document.body.classList.add(...classes);
    return () => { if (classes.length) document.body.classList.remove(...classes); };
  }, [title, description, bodyClass, image, type]);
}
