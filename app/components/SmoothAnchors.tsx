'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

/**
 * Smooth scrolling for same-page anchor links, handled in JS so that keyboard focus
 * moves (which must be instant) are not affected by CSS smooth scrolling.
 */
export default function SmoothAnchors() {
  const pathname = usePathname();

  useEffect(() => {
    function onClick(event: MouseEvent) {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const element = event.target instanceof Element ? event.target : null;
      const anchor = element?.closest<HTMLAnchorElement>('a[href]');
      if (!anchor) return;
      if (anchor.target && anchor.target !== '_self') return;
      if (anchor.hasAttribute('download')) return;

      const url = new URL(anchor.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.pathname !== window.location.pathname) return;
      if (!url.hash) return;

      const target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
      if (!target) return;

      event.preventDefault();
      event.stopPropagation();

      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const isSkipLink = anchor.classList.contains('sr-only');

      if (isSkipLink) {
        target.focus({ preventScroll: true });
        window.history.replaceState(null, '', url.hash);
        return;
      }

      target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
      window.history.replaceState(null, '', url.hash);
    }

    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, [pathname]);

  return null;
}
