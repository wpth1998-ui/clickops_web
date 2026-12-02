'use client';

import { useEffect, useRef, type ReactNode } from 'react';

const MAX_SHIFT = 14;

/**
 * A few pixels of lag on the hero illustration. Transform only, clamped,
 * and skipped on small screens and reduced motion.
 */
export function HeroParallax({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;

    const update = () => {
      frame = 0;
      if (media.matches || window.innerWidth < 1024) {
        node.style.transform = '';
        return;
      }
      const shift = Math.max(-MAX_SHIFT, Math.min(MAX_SHIFT, window.scrollY * 0.035));
      node.style.transform = `translate3d(0, ${shift}px, 0)`;
    };

    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    media.addEventListener('change', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      media.removeEventListener('change', onScroll);
      node.style.transform = '';
    };
  }, []);

  return <div ref={ref}>{children}</div>;
}
