import { useEffect } from 'react';

// Loads a third-party live chat widget (the provider supplies the launcher and chat window) once configured:
//   VITE_CHAT_PROVIDER = tawk | crisp | tidio | livechat
//   VITE_CHAT_ID       = tawk: "<propertyId>/<widgetId>"; crisp: website id; tidio: public key; livechat: license number
// Unconfigured => renders nothing. No placeholder chat UI is shown. Script URLs follow each vendor's published embed
// pattern as understood at build time and MUST be checked against the vendor dashboard snippet before launch.
const PROVIDERS = {
  tawk: (id) => ({ src: `https://embed.tawk.to/${id}` }),
  crisp: (id) => ({ before: () => { window.$crisp = []; window.CRISP_WEBSITE_ID = id; }, src: 'https://client.crisp.chat/l.js' }),
  tidio: (id) => ({ src: `//code.tidio.co/${id}.js` }),
  livechat: (id) => ({ before: () => { window.__lc = { license: Number(id) }; }, src: 'https://cdn.livechatinc.com/tracking.js' }),
};

export default function LiveChat() {
  const provider = import.meta.env.VITE_CHAT_PROVIDER;
  const id = import.meta.env.VITE_CHAT_ID;
  useEffect(() => {
    if (!provider || !id || !PROVIDERS[provider]) return undefined;
    const cfg = PROVIDERS[provider](id);
    let script;
    const load = () => {
      cfg.before?.();
      script = document.createElement('script');
      script.async = true; script.src = cfg.src; script.charset = 'UTF-8'; script.setAttribute('crossorigin', '*');
      document.body.appendChild(script);
    };
    // Defer so the widget never competes with first paint / LCP.
    const handle = 'requestIdleCallback' in window ? window.requestIdleCallback(load, { timeout: 4000 }) : setTimeout(load, 2500);
    return () => { ('cancelIdleCallback' in window ? window.cancelIdleCallback : clearTimeout)(handle); };
  }, [provider, id]);
  return null;
}
