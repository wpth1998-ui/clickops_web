import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { SectionIntro } from '@/components/ui/SectionIntro';
import { home } from '@/data/home';
import { solutionPages } from '@/data/solutions';

export function Solutions() {
  return (
    <section id="solutions" className="section-y bg-surface-secondary">
      <Container>
        <SectionIntro
          eyebrow={home.solutionsIntro.eyebrow}
          title={home.solutionsIntro.title}
          lede="Four kinds of business. The same practice: one workflow, then the next."
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-12">
          {solutionPages.map((solution, index) => {
            const navy = index === 3;
            return (
              <Link
                key={solution.href}
                href={solution.href}
                className={
                  navy
                    ? 'surface-navy card-lift group flex min-h-64 flex-col justify-between p-7 text-on-navy sm:p-9'
                    : 'frame card-lift group flex min-h-64 flex-col justify-between p-7 sm:p-9'
                }
              >
                <span className="flex items-center justify-between">
                  <span className={navy ? 'font-mono text-xs tracking-[0.08em] text-on-navy-muted' : 'type-mono'}>
                    {solution.index}
                  </span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transform-none"
                    aria-hidden
                  />
                </span>
                <span>
                  <span className={navy ? 'type-panel block' : 'type-panel block text-text-primary'}>
                    {solution.title}
                  </span>
                  <span className={navy ? 'mt-3 block text-[0.9375rem] leading-relaxed text-on-navy-muted' : 'type-body mt-3 block'}>
                    {solution.description}
                  </span>
                </span>
              </Link>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
