import { ArrowRight } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { SocialLinks } from '@/components/ui/SocialLinks';
import { CONTACT_EMAIL, navLinks } from '@/data/site';

export function Footer() {
  const services = navLinks.filter((link) => link.href === '#services' || link.href === '#solutions');
  const company = navLinks.filter((link) => ['#work', '#product', '#founder', '#process'].includes(link.href));

  return (
    <footer className="relative z-10 -mt-6 rounded-t-3xl bg-cta text-white" role="contentinfo">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 border-b border-white/12 py-12 sm:flex-row sm:items-end">
          <div>
            <p className="text-2xl font-semibold tracking-[-0.03em]">ClickOps</p>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-[#CBD5E1]">
              Ready to automate the repetitive work?
            </p>
          </div>
          <Button href="#contact" variant="inverted" className="group">
            Book a consultation
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transform-none" />
          </Button>
        </div>

        <div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
          <LinkColumn title="Services" links={services} />
          <LinkColumn title="Company" links={company} />
          <div>
            <p className="text-sm font-semibold">Contact</p>
            <ul className="mt-3 space-y-2 text-sm text-[#CBD5E1]">
              <li>
                <a className="hover:text-white" href={`mailto:${CONTACT_EMAIL}`}>
                  {CONTACT_EMAIL}
                </a>
              </li>
              <li>Yangon · Bangkok</li>
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold">Social</p>
            <SocialLinks className="mt-3 [&_a]:text-[#CBD5E1] [&_a]:hover:bg-white/10 [&_a]:hover:text-white" />
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-white/12 py-5 text-sm text-[#CBD5E1] sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 ClickOps</p>
          <p>Yangon · Bangkok</p>
        </div>
      </Container>
    </footer>
  );
}

function LinkColumn({
  title,
  links,
}: {
  title: string;
  links: readonly { label: string; href: string }[];
}) {
  return (
    <div>
      <p className="text-sm font-semibold">{title}</p>
      <ul className="mt-3 space-y-2">
        {links.map((link) => (
          <li key={link.href}>
            <a href={link.href} className="text-sm text-[#CBD5E1] hover:text-white">
              {link.label}
            </a>
          </li>
        ))}
        {title === 'Company' ? (
          <li>
            <a href="#contact" className="text-sm text-[#CBD5E1] hover:text-white">
              Consultation
            </a>
          </li>
        ) : null}
      </ul>
    </div>
  );
}
