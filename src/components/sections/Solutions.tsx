import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { home } from '@/data/home';
import { solutionPages } from '@/data/solutions';

export function Solutions() {
  return (
    <section id="solutions" className="section-y bg-surface-secondary">
      <Container>
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="type-eyebrow">{home.solutionsIntro.eyebrow}</p>
            <h2 className="type-section mt-3 max-w-[10ch]">{home.solutionsIntro.title}</h2>
          </div>
          <p className="type-lede lg:col-span-5">
            Four kinds of business. The same practice: one workflow, then the next.
          </p>
        </div>
        <div className="mt-12 grid border border-line bg-white sm:grid-cols-2">
          {solutionPages.map((solution, index) => {
            const navy = index === 3;
            return (
              <Link
                key={solution.href}
                href={solution.href}
                className={
                  navy
                    ? 'group flex min-h-64 flex-col justify-between bg-cta p-6 text-on-navy sm:p-8'
                    : `group flex min-h-64 flex-col justify-between border-line p-6 sm:p-8 ${
                        index % 2 === 0 ? 'sm:border-r' : ''
                      } ${index < 2 ? 'border-b' : 'max-sm:border-b'}`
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
                  <span
                    className={
                      navy
                        ? 'block text-[1.75rem] font-semibold tracking-[-0.03em]'
                        : 'block text-[1.75rem] font-semibold tracking-[-0.03em] text-text-primary'
                    }
                  >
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
