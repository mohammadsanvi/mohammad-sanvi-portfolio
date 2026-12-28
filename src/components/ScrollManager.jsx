import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

export default function ScrollManager() {
  const { pathname } = useLocation();
  const isFirstRender = useRef(true);

  useEffect(() => {
    // `instant` ignores the smooth scroll-behavior set on <html>, so a new
    // route always opens at the top instead of scrolling past the old page.
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });

    if (isFirstRender.current) {
      isFirstRender.current = false;
      return undefined;
    }

    const timer = window.setTimeout(() => {
      const main = document.getElementById('main-content');
      main?.focus({ preventScroll: true });
    }, 80);

    return () => window.clearTimeout(timer);
  }, [pathname]);

  return null;
}
