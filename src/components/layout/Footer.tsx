import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { SocialLinks } from '@/components/ui/SocialLinks';
import { caseStudies } from '@/data/case-studies';
import { home } from '@/data/home';
import { CONTACT_EMAIL, MESSENGER_URL } from '@/data/site';
import { solutionPages } from '@/data/solutions';

const linkClass = 'inline-flex min-h-11 items-center text-sm text-on-navy-muted hover:text-on-navy';

export function Footer() {
  return (
    <footer className="bg-cta text-on-navy" role="contentinfo">
      <Container>
        <div className="grid gap-10 border-b border-white/15 py-14 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-sm font-semibold">ClickOps</p>
            <p className="mt-3 max-w-[18rem] text-sm leading-relaxed text-on-navy-muted">{home.footerNote}</p>
          </div>
          <div>
            <p className="text-xs font-semibold tracking-[0.08em] text-on-navy uppercase">Solutions</p>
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
            <p className="text-xs font-semibold tracking-[0.08em] text-on-navy uppercase">Work</p>
            <ul className="mt-3 space-y-2">
              {caseStudies.map((study) => (
                <li key={study.href}>
                  <Link href={study.href} className={linkClass}>
                    {study.navLabel}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/#services" className={linkClass}>
                  Services
                </Link>
              </li>
              <li>
                <Link href="/#pricing" className={linkClass}>
                  Pricing
                </Link>
              </li>
              <li>
                <Link href="/#founder" className={linkClass}>
                  About
                </Link>
              </li>
              <li>
                <a href={MESSENGER_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  Messenger
                </a>
              </li>
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold tracking-[0.08em] text-on-navy uppercase">Contact</p>
            <ul className="mt-3 space-y-2 text-sm text-on-navy-muted">
              <li>
                <a className="hover:text-on-navy" href={`mailto:${CONTACT_EMAIL}`}>
                  {CONTACT_EMAIL}
                </a>
              </li>
              <li>Yangon · Bangkok</li>
            </ul>
            <SocialLinks className="mt-4 [&_a]:text-on-navy [&_a]:hover:bg-white/10 [&_a]:hover:text-white" />
          </div>
        </div>
        <p className="py-5 text-sm text-on-navy-muted">© 2026 ClickOps</p>
      </Container>
    </footer>
  );
}