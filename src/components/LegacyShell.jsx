import { useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import legacyCss from '../styles/legacy-main.css?inline';

const FONT = 'https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500;600;700;800&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Philosopher:ital,wght@0,400;0,700;1,400;1,700&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap';

// The nine project brochure pages keep their original design. They need the original site stylesheet and fonts,
// so those are mounted only while one of these pages is shown and removed afterwards (no leakage into the new design).
export default function LegacyShell() {
  useEffect(() => {
    const link = document.createElement('link');
    link.rel = 'stylesheet'; link.href = FONT;
    document.head.appendChild(link);
    return () => link.remove();
  }, []);
  return (<><style>{legacyCss}</style><Outlet /></>);
}
