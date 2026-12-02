import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { home } from '@/data/home';
import { caseStudies } from '@/data/case-studies';

export function Proof() {
  return (
    <section id="proof" className="bg-white" aria-label={home.proof.label}>
      <Container>
        <div className="rule flex flex-col gap-4 py-6 sm:flex-row sm:items-baseline sm:justify-between">
          <p className="type-eyebrow">{home.proof.label}</p>
          <ul className="flex flex-wrap gap-x-8 gap-y-2">
            {caseStudies.map((study) => (
              <li key={study.id}>
                <Link href={study.href} className="text-sm text-text-primary hover:text-brand-blue">
                  {study.client}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
