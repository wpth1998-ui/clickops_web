'use client';

import { useEffect, useState } from 'react';

const phrases = [
  'growing businesses',
  'real estate agencies',
  'schools',
  'clinics',
  'shops',
] as const;

const holdMs = 2900;

/**
 * The first phrase is in the server HTML. Later phrases swap only after
 * hydration, and only when motion is allowed and the tab is visible.
 */
export function HeroPhrase({ suffix = '' }: { suffix?: string }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motion.matches) return;

    let timer = 0;
    const stop = () => window.clearInterval(timer);
    const start = () => {
      stop();
      if (document.hidden || motion.matches) return;
      timer = window.setInterval(() => {
        if (document.hidden || motion.matches) return;
        setIndex((current) => (current + 1) % phrases.length);
      }, holdMs);
    };

    start();
    document.addEventListener('visibilitychange', start);
    return () => {
      stop();
      document.removeEventListener('visibilitychange', start);
    };
  }, []);

  return (
    <span className="hero-rotator">
      {phrases.map((phrase, phraseIndex) => (
        <span key={phrase} className={phraseIndex === index ? 'is-on' : undefined}>
          {phrase}
          {suffix}
        </span>
      ))}
    </span>
  );
}
