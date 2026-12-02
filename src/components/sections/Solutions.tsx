import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { home } from '@/data/home';
import { solutionPages } from '@/data/solutions';

export function Solutions() {
  return (
    <section id="solutions" className="bg-surface-secondary">
      <Container>
        <div className="section-y">
          <p className="type-eyebrow">{home.solutionsIntro.eyebrow}</p>
          <h2 className="type-section mt-3 max-w-[14ch]">{home.solutionsIntro.title}</h2>
          <div className="mt-12">
            {solutionPages.map((solution) => (
              <Link
                key={solution.index}
                href={solution.href}
                className="rule group grid grid-cols-[3rem_minmax(0,1fr)_auto] items-baseline gap-4 py-6 sm:grid-cols-[4rem_14rem_minmax(0,1fr)_auto]"
              >
                <span className="type-mono">{solution.index}</span>
                <span className="text-lg font-semibold tracking-[-0.02em] text-text-primary">
                  {solution.title}
                </span>
                <span className="col-span-2 type-body sm:col-span-1">{solution.description}</span>
                <ArrowRight
                  className="h-4 w-4 text-text-tertiary transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transform-none"
                  aria-hidden
                />
              </Link>
            ))}
            <div className="rule" />
          </div>
        </div>
      </Container>
    </section>
  );
}
