'use client';

import { useCallback, useEffect, useState, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import { Menu, X } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { Logo } from '@/components/ui/Logo';
import { navLinks } from '@/data/site';
import { cn } from '@/lib/utils';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);
  const canPortal = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  const closeMobile = useCallback(() => setMobileOpen(false), []);

  useEffect(() => {
    const nodes = navLinks
      .map((link) => document.getElementById(link.href.slice(1)))
      .filter((node): node is HTMLElement => Boolean(node));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActiveHref(`#${visible.target.id}`);
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: [0.15, 0.4] }
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 8);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeMobile();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [closeMobile, mobileOpen]);

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 border-b transition-colors duration-200',
          scrolled ? 'border-border bg-white/80' : 'border-transparent bg-white/80'
        )}
      >
        <Container>
          <nav
            className="flex h-14 items-center justify-between gap-3"
            aria-label="Main"
          >
            <a href="#top" className="min-w-0 shrink" aria-label="ClickOps home">
              <Logo priority />
            </a>

            <div className="hidden items-center gap-6 lg:flex xl:gap-7">
              {navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'text-sm font-medium tracking-[-0.011em] transition-colors duration-200',
                    activeHref === item.href
                      ? 'text-text-primary shadow-[inset_0_-2px_0_#2563EB]'
                      : 'text-text-secondary hover:text-text-primary'
                  )}
                >
                  {item.label}
                </a>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <Button href="#contact" size="sm" className="px-3 sm:px-3.5">
                Book a consultation
              </Button>
              <button
                type="button"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md text-text-primary transition-colors duration-200 hover:bg-surface-secondary lg:hidden"
                aria-expanded={mobileOpen}
                aria-controls="mobile-site-menu"
                aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
                onClick={() => setMobileOpen((open) => !open)}
              >
                {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </nav>
        </Container>
      </header>

      {canPortal
        ? createPortal(
            <div
              className={cn(
                'fixed inset-0 z-[80] lg:hidden',
                mobileOpen ? 'visible' : 'invisible'
              )}
              {...(!mobileOpen ? { inert: true } : {})}
            >
              <button
                type="button"
                className={cn(
                  'absolute inset-0 bg-cta/30 transition-opacity duration-200',
                  mobileOpen ? 'opacity-100' : 'opacity-0'
                )}
                aria-label="Close menu"
                tabIndex={mobileOpen ? 0 : -1}
                onClick={closeMobile}
              />
              <div
                id="mobile-site-menu"
                role="dialog"
                aria-modal="true"
                aria-label="Site menu"
                className={cn(
                  'absolute inset-y-0 right-0 flex w-[min(100%,20rem)] flex-col bg-white shadow-xl transition-opacity duration-200',
                  mobileOpen ? 'opacity-100' : 'opacity-0'
                )}
                hidden={!mobileOpen}
              >
                <div className="flex h-16 items-center justify-between border-b border-border px-4">
                  <Logo />
                  <button
                    type="button"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-md hover:bg-surface-secondary"
                    aria-label="Close menu"
                    onClick={closeMobile}
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
                <ul className="flex flex-1 flex-col gap-1 px-3 py-4">
                  {navLinks.map((item) => (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        className="flex min-h-11 items-center rounded-md px-3 text-base text-text-primary hover:bg-surface-secondary"
                        onClick={closeMobile}
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
                <div className="border-t border-border p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
                  <Button href="#contact" className="w-full" onClick={closeMobile}>
                    Book a consultation
                  </Button>
                </div>
              </div>
            </div>,
            document.body
          )
        : null}
    </>
  );
}
