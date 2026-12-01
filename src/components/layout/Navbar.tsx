'use client';

import { useState, useEffect, useRef, useCallback, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { Logo } from '@/components/ui/Logo';
import { navItems, products } from '@/data/navigation';
import { cn } from '@/lib/utils';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const canPortal = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
  const dropdownRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout>>(undefined);

  const closeMobile = useCallback(() => {
    setMobileOpen(false);
    setMobileProductsOpen(false);
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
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
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeMobile();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [closeMobile, mobileOpen]);

  const handleDropdownEnter = useCallback(() => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setDropdownOpen(true);
  }, []);

  const handleDropdownLeave = useCallback(() => {
    timeoutRef.current = setTimeout(() => setDropdownOpen(false), 150);
  }, []);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === 'Escape' && dropdownOpen) {
        setDropdownOpen(false);
      }
    },
    [dropdownOpen]
  );

  const desktopLinks = (
    <>
      {navItems.map((item) => {
        if (item.label === 'Products') {
          return (
            <div
              key={item.label}
              ref={dropdownRef}
              className="relative inline-flex shrink-0"
              onMouseEnter={handleDropdownEnter}
              onMouseLeave={handleDropdownLeave}
              onKeyDown={handleKeyDown}
            >
              <button
                type="button"
                className="nav-btn shrink-0"
                onClick={() => setDropdownOpen(!dropdownOpen)}
                aria-expanded={dropdownOpen}
                aria-haspopup="true"
              >
                {item.label}
                <ChevronDown
                  className={cn(
                    'h-3.5 w-3.5 opacity-60 transition-transform duration-200',
                    dropdownOpen && 'rotate-180'
                  )}
                />
              </button>

              <AnimatePresence>
                {dropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.15 }}
                    className="absolute top-full left-1/2 z-50 mt-1 w-72 max-w-[calc(100vw-2rem)] -translate-x-1/2 rounded-xl border border-border bg-surface p-1.5 shadow-lg"
                  >
                    {products.map((product) => (
                      <a
                        key={product.name}
                        href={product.href}
                        {...(product.href.startsWith('http')
                          ? {
                              target: '_blank',
                              rel: 'noopener noreferrer',
                            }
                          : {})}
                        className="block rounded-lg px-3 py-2.5 transition-colors hover:bg-surface-secondary"
                        onClick={() => setDropdownOpen(false)}
                      >
                        <p className="site-chrome-text text-theme-text">
                          {product.name}
                        </p>
                        <p className="type-xs text-theme-text-sec mt-0.5 leading-snug font-normal">
                          {product.description}
                        </p>
                      </a>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        }

        return (
          <a key={item.label} href={item.href} className="nav-btn shrink-0">
            {item.label}
          </a>
        );
      })}
    </>
  );

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-[background-color,border-color,box-shadow] motion-micro',
          scrolled
            ? 'bg-surface/95 backdrop-blur-md border-b border-border shadow-soft'
            : 'bg-surface/90 backdrop-blur-sm border-b border-border/60'
        )}
      >
        <Container className="max-w-full">
          <nav
            className="grid h-14 min-w-0 grid-cols-[minmax(0,1fr)_auto] items-center gap-2 font-sans sm:h-[52px] lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:gap-x-4"
            role="navigation"
            aria-label="Main navigation"
          >
            <a
              href="#"
              className="col-start-1 row-start-1 min-w-0 max-w-[calc(100%-3rem)] shrink-0 justify-self-start"
              aria-label="ClickOps home"
            >
              <Logo priority />
            </a>

            <div className="col-start-2 row-start-1 hidden min-w-0 items-center justify-center justify-self-center gap-x-0.5 lg:col-start-2 lg:flex lg:flex-wrap">
              {desktopLinks}
            </div>

            <div className="col-start-2 row-start-1 flex items-center justify-end justify-self-end gap-2 lg:col-start-3">
              <Button
                variant="primary"
                size="sm"
                href="#contact"
                className="hidden lg:inline-flex"
              >
                Book a call
              </Button>

              <IconButton
                className="lg:hidden"
                open={mobileOpen}
                onToggle={() => {
                  if (mobileOpen) closeMobile();
                  else setMobileOpen(true);
                }}
              />
            </div>
          </nav>
        </Container>
      </header>

      {canPortal
        ? createPortal(
            <AnimatePresence>
              {mobileOpen ? (
                <>
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="fixed inset-0 z-[80] bg-black/30 backdrop-blur-[2px] lg:hidden"
                    onClick={() => closeMobile()}
                    aria-hidden
                  />

                  <motion.div
                    initial={{ x: '100%' }}
                    animate={{ x: 0 }}
                    exit={{ x: '100%' }}
                    transition={{ type: 'spring', damping: 32, stiffness: 320 }}
                    id="mobile-site-menu"
                    className="fixed inset-y-0 right-0 z-[90] flex w-full max-w-none flex-col bg-surface shadow-2xl sm:w-[min(100%,20rem)] lg:hidden"
                    style={{ height: '100dvh', maxHeight: '100dvh' }}
                    role="dialog"
                    aria-modal="true"
                    aria-label="Site menu"
                  >
                    <div className="flex h-14 shrink-0 items-center justify-between border-b border-border px-4 sm:px-5">
                      <Logo />
                      <button
                        type="button"
                        onClick={() => closeMobile()}
                        className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-text-primary hover:bg-surface-secondary"
                        aria-label="Close menu"
                      >
                        <X className="h-5 w-5" />
                      </button>
                    </div>

                    <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 py-3 sm:px-4">
                      <ul className="m-0 list-none space-y-1 p-0">
                        {navItems.map((item) => {
                          if (item.label === 'Products') {
                            return (
                              <li key={item.label}>
                                <button
                                  type="button"
                                  className={mobileNavItemClass}
                                  onClick={() =>
                                    setMobileProductsOpen(!mobileProductsOpen)
                                  }
                                  aria-expanded={mobileProductsOpen}
                                >
                                  <span>{item.label}</span>
                                  <ChevronDown
                                    className={cn(
                                      'h-4 w-4 shrink-0 opacity-60 transition-transform duration-200',
                                      mobileProductsOpen && 'rotate-180'
                                    )}
                                  />
                                </button>
                                <AnimatePresence initial={false}>
                                  {mobileProductsOpen ? (
                                    <motion.ul
                                      initial={{ height: 0, opacity: 0 }}
                                      animate={{ height: 'auto', opacity: 1 }}
                                      exit={{ height: 0, opacity: 0 }}
                                      transition={{ duration: 0.2 }}
                                      className="m-0 list-none overflow-hidden p-0"
                                    >
                                      {products.map((product) => (
                                        <li key={product.name}>
                                          <a
                                            href={product.href}
                                            {...(product.href.startsWith('http')
                                              ? {
                                                  target: '_blank',
                                                  rel: 'noopener noreferrer',
                                                }
                                              : {})}
                                            className={mobileNavSubItemClass}
                                            onClick={() => closeMobile()}
                                          >
                                            {product.name}
                                          </a>
                                        </li>
                                      ))}
                                    </motion.ul>
                                  ) : null}
                                </AnimatePresence>
                              </li>
                            );
                          }

                          return (
                            <li key={item.label}>
                              <a
                                href={item.href}
                                className={mobileNavLinkClass}
                                onClick={() => closeMobile()}
                              >
                                {item.label}
                              </a>
                            </li>
                          );
                        })}
                      </ul>
                    </div>

                    <div
                      className="shrink-0 border-t border-border px-4 py-4 pb-[max(1rem,env(safe-area-inset-bottom))] [&_a]:w-full [&_a]:justify-center"
                      onClick={() => closeMobile()}
                    >
                      <Button variant="primary" size="md" href="#contact">
                        Book a call
                      </Button>
                    </div>
                  </motion.div>
                </>
              ) : null}
            </AnimatePresence>,
            document.body
          )
        : null}
    </>
  );
}

const mobileNavItemClass = cn(
  'flex w-full min-h-11 items-center justify-between gap-2 rounded-lg px-3 py-2.5',
  'text-base font-medium text-text-primary transition-colors',
  'hover:bg-surface-secondary active:bg-surface-secondary'
);

const mobileNavLinkClass = cn(
  mobileNavItemClass,
  'text-left whitespace-normal'
);

const mobileNavSubItemClass = cn(
  'flex min-h-10 w-full items-center rounded-lg py-2 pl-6 pr-3',
  'text-sm text-text-secondary transition-colors',
  'hover:bg-surface-secondary hover:text-text-primary'
);

function IconButton({
  className,
  open,
  onToggle,
}: {
  className?: string;
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      className={cn(
        'inline-flex h-10 w-10 items-center justify-center rounded-lg text-text-primary shrink-0',
        'hover:bg-surface-secondary active:bg-surface-secondary',
        className
      )}
      onClick={onToggle}
      aria-expanded={open}
      aria-controls="mobile-site-menu"
      aria-label={open ? 'Close menu' : 'Open menu'}
    >
      {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
    </button>
  );
}