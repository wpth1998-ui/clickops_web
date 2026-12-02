import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { Logo } from '@/components/ui/Logo';
import { CONTACT_EMAIL, MESSENGER_URL, navLinks } from '@/data/site';

export function Footer() {
  return (
    <footer className="border-t border-border bg-white" role="contentinfo">
      <Container>
        <div className="flex flex-col gap-10 py-14 sm:py-16 lg:flex-row lg:items-start lg:justify-between lg:gap-16">
          <div className="max-w-sm">
            <a href="#top" aria-label="ClickOps home">
              <Logo />
            </a>
            <p className="type-body mt-4 max-w-[18rem]">
              Automation, web, and apps for growing businesses.
            </p>
            <div className="mt-6 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
              <Button href="#contact">Book a consultation</Button>
              <a
                href={MESSENGER_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center text-sm font-medium tracking-[-0.011em] text-brand-blue underline-offset-4 transition-colors duration-200 hover:text-brand-blue-hover hover:underline"
              >
                Message on Messenger
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:gap-16">
            <div>
              <p className="type-label">Explore</p>
              <ul className="mt-3 space-y-1.5">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-sm tracking-[-0.011em] text-text-secondary transition-colors duration-200 hover:text-text-primary"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href="#contact"
                    className="text-sm tracking-[-0.011em] text-text-secondary transition-colors duration-200 hover:text-text-primary"
                  >
                    Consultation
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <p className="type-label">Contact</p>
              <ul className="mt-3 space-y-1.5 text-sm tracking-[-0.011em] text-text-secondary">
                <li>
                  <a className="transition-colors duration-200 hover:text-text-primary" href={`mailto:${CONTACT_EMAIL}`}>
                    {CONTACT_EMAIL}
                  </a>
                </li>
                <li>Yangon · Bangkok</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="border-t border-border py-5">
          <p className="text-sm tracking-[-0.011em] text-text-secondary">© 2026 ClickOps</p>
        </div>
      </Container>
    </footer>
  );
}
