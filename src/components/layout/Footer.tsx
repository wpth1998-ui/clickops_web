import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { Logo } from '@/components/ui/Logo';
import { CONTACT_EMAIL, MESSENGER_URL, navLinks } from '@/data/site';

export function Footer() {
  return (
    <footer className="border-t border-[#E3E6EE] bg-white" role="contentinfo">
      <Container>
        <div className="flex flex-col gap-10 py-16 sm:py-20 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-sm">
            <a href="#top" aria-label="ClickOps home">
              <Logo />
            </a>
            <p className="mt-5 text-sm leading-relaxed text-[#3f3d36]">
              Automation, web, and apps for growing businesses.
            </p>
            <div className="mt-6 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
              <Button href="#contact">Book a consultation</Button>
              <a
                href={MESSENGER_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center text-sm font-medium text-[#2E4A73] underline-offset-4 hover:underline"
              >
                Message on Messenger
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:gap-16">
            <div>
              <p className="text-sm font-medium text-[#26251E]">Explore</p>
              <ul className="mt-4 space-y-2">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-sm text-[#3f3d36] transition-colors duration-200 hover:text-[#26251E]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href="#contact"
                    className="text-sm text-[#3f3d36] transition-colors duration-200 hover:text-[#26251E]"
                  >
                    Consultation
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <p className="text-sm font-medium text-[#26251E]">Contact</p>
              <ul className="mt-4 space-y-2 text-sm text-[#3f3d36]">
                <li>
                  <a
                    className="hover:text-[#26251E]"
                    href={`mailto:${CONTACT_EMAIL}`}
                  >
                    {CONTACT_EMAIL}
                  </a>
                </li>
                <li>Yangon · Bangkok</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="border-t border-[#E3E6EE] py-6">
          <p className="text-sm text-[#3f3d36]">© 2026 ClickOps</p>
        </div>
      </Container>
    </footer>
  );
}
