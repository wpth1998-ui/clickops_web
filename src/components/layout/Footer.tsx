import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { SocialLinks } from '@/components/ui/SocialLinks';
import { caseStudies } from '@/data/case-studies';
import { home } from '@/data/home';
import { CONTACT_EMAIL } from '@/data/site';
import { solutionPages } from '@/data/solutions';

const linkClass = 'text-sm text-text-secondary hover:text-text-primary';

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
            <p className="type-eyebrow">Solutions</p>
            <ul className="mt-3 space-y-2">
              {solutionPages.map((page) => (
                <li key={page.href}>
                  <Link href={page.href} className={linkClass}>
                    {page.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="type-eyebrow">Work</p>
            <ul className="mt-3 space-y-2">
              {caseStudies.map((study) => (
                <li key={study.href}>
                  <Link href={study.href} className={linkClass}>
                    {study.client}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/#services" className={linkClass}>
                  Services
                </Link>
              </li>
              <li>
                <Link href="/#founder" className={linkClass}>
                  About
                </Link>
              </li>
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
            <SocialLinks className="mt-4" />
          </div>
        </div>
        <p className="border-t border-[rgba(20,33,61,0.12)] py-5 text-sm text-text-tertiary">© 2026 ClickOps</p>
      </Container>
    </footer>
  );
}
