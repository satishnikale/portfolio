'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

/**
 * Single observer for scroll reveals and photographic clip-path curtains.
 * Keeps Server Components lightweight while ensuring content is visible without JS.
 */
export function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>(
      '[data-reveal]:not([data-visible]), [data-curtain]:not([data-visible])',
    );
    if (!('IntersectionObserver' in window)) {
      elements.forEach((el) => el.setAttribute('data-visible', ''));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-visible', '');
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.06 },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
