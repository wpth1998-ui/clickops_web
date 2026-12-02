'use client';

import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';

export function StickyCta() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById('top');
    const contact = document.getElementById('contact');
    if (!hero || !contact) return;

    const update = () => {
      const heroGone = hero.getBoundingClientRect().bottom < 80;
      const contactNear = contact.getBoundingClientRect().top < window.innerHeight * 0.85;
      setVisible(heroGone && !contactNear);
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <a
      href="#contact"
      className={`fixed right-4 bottom-4 z-40 inline-flex h-10 items-center gap-1.5 rounded-full bg-cta px-4 text-sm font-medium text-white shadow-[var(--shadow-s2)] transition-opacity duration-200 ${
        visible ? 'opacity-100' : 'pointer-events-none opacity-0'
      }`}
    >
      Book a consultation
      <ArrowRight className="h-4 w-4" aria-hidden />
    </a>
  );
}
