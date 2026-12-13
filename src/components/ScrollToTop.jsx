import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Full page loads started at the top; reproduce that on every route change.
export default function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}
