import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { home } from '@/data/home';
import { solutionPages } from '@/data/solutions';

export function Proof() {
  return (
    <section className="border-y border-line bg-white" aria-label={home.proof.label}>
      <Container>
        <ul className="grid sm:grid-cols-2 lg:grid-cols-4">
          {solutionPages.map((page) => (
            <li key={page.href} className="border-line sm:odd:border-r lg:border-r lg:last:border-r-0">
              <Link href={page.href} className="group flex min-h-24 flex-col justify-between py-5 sm:px-5 lg:px-6">
                <span className="type-mono">{page.index}</span>
                <span className="mt-4 text-lg font-semibold tracking-[-0.02em] text-text-primary group-hover:text-brand-blue">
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
