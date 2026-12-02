import { Container } from '@/components/ui/Container';
import { SocialLinks } from '@/components/ui/SocialLinks';
import { CONTACT_EMAIL, navLinks } from '@/data/site';
import { home } from '@/data/home';

export function Footer() {
  return (
    <footer className="bg-white" role="contentinfo">
      <Container>
        <div className="rule grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-sm font-semibold text-text-primary">ClickOps</p>
            <p className="type-body mt-3 max-w-[18rem]">{home.footerNote}</p>
          </div>
          <div>
            <p className="type-eyebrow">Explore</p>
            <ul className="mt-3 space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-sm text-text-secondary hover:text-text-primary">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="type-eyebrow">Contact</p>
            <ul className="mt-3 space-y-2 text-sm text-text-secondary">
              <li>
                <a className="hover:text-text-primary" href={`mailto:${CONTACT_EMAIL}`}>
                  {CONTACT_EMAIL}
                </a>
              </li>
              <li>Yangon · Bangkok</li>
            </ul>
          </div>
          <div>
            <p className="type-eyebrow">Social</p>
            <SocialLinks className="mt-2" />
          </div>
        </div>
        <p className="border-t border-[rgba(20,33,61,0.12)] py-5 text-sm text-text-tertiary">© 2026 ClickOps</p>
      </Container>
    </footer>
  );
}
