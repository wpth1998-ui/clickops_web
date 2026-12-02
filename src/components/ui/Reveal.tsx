'use client';

import { useEffect, useRef, type CSSProperties, type ReactNode, type RefObject } from 'react';
import { cn } from '@/lib/utils';

type RevealTag = 'div' | 'li' | 'article';

type RevealProps = {
  as?: RevealTag;
  className?: string;
  /** Stagger, in milliseconds. Transform delay only — does not move layout. */
  delay?: number;
  children: ReactNode;
};

export function Reveal({ as = 'div', className, delay = 0, children }: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const show = () => el.classList.add('is-in');

    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      typeof IntersectionObserver === 'undefined'
    ) {
      show();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          show();
          observer.disconnect();
        }
      },
      { rootMargin: '0px 0px -32px 0px', threshold: 0.01 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const style: CSSProperties | undefined =
    delay > 0 ? { transitionDelay: `${delay}ms` } : undefined;
  const classes = cn('reveal', className);

  if (as === 'li') {
    return (
      <li ref={ref as RefObject<HTMLLIElement>} className={classes} style={style}>
        {children}
      </li>
    );
  }

  if (as === 'article') {
    return (
      <article ref={ref as RefObject<HTMLElement>} className={classes} style={style}>
        {children}
      </article>
    );
  }

  return (
    <div ref={ref as RefObject<HTMLDivElement>} className={classes} style={style}>
      {children}
    </div>
  );
}
