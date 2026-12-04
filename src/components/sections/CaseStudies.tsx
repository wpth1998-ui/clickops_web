import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { SectionIntro } from '@/components/ui/SectionIntro';
import { home } from '@/data/home';
import { caseStudies } from '@/data/case-studies';

export function CaseStudies() {
  return (
    <section id="work" className="section-y bg-surface-secondary">
      <Container>
        <SectionIntro
          eyebrow={home.workIntro.eyebrow}
          title={home.workIntro.title}
          lede={home.workIntro.lede}
        />

        <div className="mt-10 grid gap-4 lg:mt-12 lg:grid-cols-2">
          {caseStudies.map((study, index) => (
            <article
              key={study.id}
              className="frame card-lift flex flex-col p-7 sm:p-9"
            >
              <p className="type-mono">0{index + 1}</p>
              <h3 className="type-panel mt-4 text-text-primary">
                <Link href={study.href} className="hover:text-brand-blue">
                  {study.title}
                </Link>
              </h3>
              <p className="type-body mt-5">{study.solution}</p>
              <ol className="mt-8 grid border border-line sm:grid-cols-2">
                <li className="border-line p-5 sm:border-r">
                  <p className="type-mono">Before</p>
                  <p className="mt-2 text-sm leading-relaxed text-text-primary">{study.problem}</p>
                </li>
                <li className="border-t border-line p-5 sm:border-t-0">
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
