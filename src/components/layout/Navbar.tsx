'use client';

import { useCallback, useEffect, useState, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { Logo } from '@/components/ui/Logo';
import { caseStudies } from '@/data/case-studies';
import { BOOK_HREF, MESSENGER_URL, navLinks } from '@/data/site';
import { solutionPages } from '@/data/solutions';
import { cn } from '@/lib/utils';

const menuLinkClass =
  'block px-4 py-2 text-sm text-text-secondary hover:text-text-primary';

export function Navbar() {
  const [activeHref, setActiveHref] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);
  const canPortal = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  const closeMobile = useCallback(() => setMobileOpen(false), []);
  const pathname = usePathname();

  useEffect(() => {
    const ids = navLinks.map((link) => link.href.split('#')[1]).filter(Boolean);
    const update = () => {
      if (window.location.pathname !== '/') {
        setActiveHref('');
        return;
      }
      const marker = window.scrollY + 88;
      let current = '';
      for (const id of ids) {
        const section = document.getElementById(id);
        if (section && section.offsetTop <= marker) current = `#${id}`;
      }
      setActiveHref(current);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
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
          'fixed inset-x-0 top-0 z-50 border-b border-line bg-white'
        )}
      >
        <Container>
          <nav
            className="flex h-16 items-center justify-between gap-3"
            aria-label="Main"
          >
            <Link href="/" className="min-w-0 shrink" aria-label="ClickOps home">
              <Logo priority />
            </Link>

            <div className="hidden items-center gap-6 lg:flex xl:gap-7">
              <SectionLink href="/#services" active={pathname === '/' && activeHref === '#services'}>
                Services
              </SectionLink>
              <NavMenu
                label="Solutions"
                active={pathname.startsWith('/solutions') || (pathname === '/' && activeHref === '#solutions')}
              >
                <Link href="/#solutions" className={menuLinkClass}>
                  Overview
                </Link>
                {solutionPages.map((page) => (
                  <Link
                    key={page.href}
                    href={page.href}
                    className={menuLinkClass}
                    aria-current={pathname === page.href ? 'page' : undefined}
                  >
                    {page.title}
                  </Link>
                ))}
              </NavMenu>
              <SectionLink href="/#pricing" active={pathname === '/' && activeHref === '#pricing'}>
                Pricing
              </SectionLink>
              <NavMenu
                label="Work"
                active={pathname.startsWith('/work') || (pathname === '/' && activeHref === '#work')}
              >
                <Link href="/#work" className={menuLinkClass}>
                  Overview
                </Link>
                {caseStudies.map((study) => (
                  <Link
                    key={study.href}
                    href={study.href}
                    className={menuLinkClass}
                    aria-current={pathname === study.href ? 'page' : undefined}
                  >
                    {study.navLabel}
                  </Link>
                ))}
              </NavMenu>
              <SectionLink href="/#founder" active={pathname === '/' && activeHref === '#founder'}>
                About
              </SectionLink>
            </div>

            <div className="flex items-center gap-2">
              <Button href={BOOK_HREF} size="sm" className="px-3 sm:px-3.5">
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
                <ul className="flex flex-1 flex-col gap-1 overflow-y-auto px-3 py-4">
                  <MobileLink href="/#services" onClick={closeMobile}>
                    Services
                  </MobileLink>
                  <li className="px-3 pt-4">
                    <p className="type-eyebrow">Solutions</p>
                  </li>
                  {solutionPages.map((page) => (
                    <MobileLink key={page.href} href={page.href} onClick={closeMobile}>
                      {page.title}
                    </MobileLink>
                  ))}
                  <MobileLink href="/#pricing" onClick={closeMobile}>
                    Pricing
                  </MobileLink>
                  <li className="px-3 pt-4">
                    <p className="type-eyebrow">Work</p>
                  </li>
                  {caseStudies.map((study) => (
                    <MobileLink key={study.href} href={study.href} onClick={closeMobile}>
                      {study.navLabel}
                    </MobileLink>
                  ))}
                  <MobileLink href="/#founder" onClick={closeMobile}>
                    About
                  </MobileLink>
                </ul>
                <div className="space-y-2 border-t border-border p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
                  <Button href={BOOK_HREF} className="w-full" onClick={closeMobile}>
                    Book a consultation
                  </Button>
                  <Button href={MESSENGER_URL} target="_blank" variant="secondary" className="w-full" onClick={closeMobile}>
                    Message on Messenger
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

function SectionLink({
  href,
  active,
  children,
}: {
  href: string;
  active: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className={cn(
        'inline-flex min-h-11 items-center text-sm font-medium tracking-[-0.011em] text-text-secondary transition-colors duration-200 hover:text-text-primary hover:shadow-[inset_0_-2px_0_#2563EB]',
        active && 'text-text-primary shadow-[inset_0_-2px_0_#2563EB]'
      )}
    >
      {children}
    </Link>
  );
}

function NavMenu({
  label,
  active,
  children,
}: {
  label: string;
  active: boolean;
  children: React.ReactNode;
}) {
  return (
    <details className="relative">
      <summary
        className={cn(
          'inline-flex min-h-11 cursor-pointer list-none items-center text-sm font-medium tracking-[-0.011em] text-text-secondary transition-colors duration-200 hover:text-text-primary hover:shadow-[inset_0_-2px_0_#2563EB] [&::-webkit-details-marker]:hidden',
          active && 'text-text-primary shadow-[inset_0_-2px_0_#2563EB]'
        )}
      >
        {label}
      </summary>
      <div className="frame absolute left-0 top-full z-50 mt-3 min-w-56 py-2">
        {children}
      </div>
    </details>
  );
}

function MobileLink({
  href,
  onClick,
  children,
}: {
  href: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <li>
      <Link
        href={href}
        className="flex min-h-11 items-center rounded-md px-3 text-base text-text-primary hover:bg-surface-secondary"
        onClick={onClick}
      >
        {children}
      </Link>
    </li>
  );
}
