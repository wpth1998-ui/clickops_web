import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { home } from '@/data/home';
import { solutionPages } from '@/data/solutions';

export function Proof() {
  return (
    <section className="bg-surface-secondary py-8 lg:py-10" aria-label={home.proof.label}>
      <Container>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {solutionPages.map((page) => (
            <li key={page.href}>
              <Link href={page.href} className="frame card-lift group flex min-h-28 flex-col justify-between p-7 sm:p-9">
                <span className="type-mono">{page.index}</span>
                <span className="mt-4 text-lg font-semibold leading-tight tracking-[-0.02em] text-balance text-text-primary group-hover:text-brand-blue">
                  {page.title}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
