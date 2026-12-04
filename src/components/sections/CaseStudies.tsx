import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { home } from '@/data/home';
import { caseStudies } from '@/data/case-studies';

export function CaseStudies() {
  return (
    <section id="work" className="section-y bg-white">
      <Container>
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="type-eyebrow">{home.workIntro.eyebrow}</p>
            <h2 className="type-section mt-3">{home.workIntro.title}</h2>
          </div>
          <p className="type-lede lg:col-span-5">{home.workIntro.lede}</p>
        </div>

        <div className="mt-12 grid border border-line lg:grid-cols-2">
          {caseStudies.map((study, index) => (
            <article
              key={study.id}
              className="flex flex-col border-line p-6 sm:p-8 lg:border-r lg:last:border-r-0 max-lg:border-b max-lg:last:border-b-0"
            >
              <p className="type-mono">0{index + 1}</p>
              <h3 className="mt-4 text-[1.75rem] font-semibold tracking-[-0.03em] text-text-primary">
                <Link href={study.href} className="hover:text-brand-blue">
                  {study.title}
                </Link>
              </h3>
              <p className="type-body mt-5">{study.solution}</p>
              <ol className="mt-8 grid border border-line sm:grid-cols-2">
                <li className="border-line p-4 sm:border-r">
                  <p className="type-mono">Before</p>
                  <p className="mt-2 text-sm leading-relaxed text-text-primary">{study.problem}</p>
                </li>
                <li className="border-t border-line p-4 sm:border-t-0">
                  <p className="type-mono">After</p>
                  <p className="mt-2 text-sm leading-relaxed text-text-primary">{study.outcome}</p>
                </li>
              </ol>
              <Link
                href={study.href}
                className="mt-6 text-sm font-medium text-text-primary underline-offset-4 hover:underline"
              >
                Read the note
              </Link>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
