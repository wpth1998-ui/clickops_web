import Image from 'next/image';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { home } from '@/data/home';
import { caseStudies } from '@/data/case-studies';

export function CaseStudies() {
  return (
    <section id="work" className="section-y bg-white">
      <Container>
        <p className="type-eyebrow">{home.workIntro.eyebrow}</p>
        <h2 className="type-section mt-3">{home.workIntro.title}</h2>
        <p className="type-lede mt-4 max-w-[42ch]">{home.workIntro.lede}</p>

        <div className="mt-16 space-y-20">
          {caseStudies.map((study, index) => {
            const flip = index % 2 === 1;
            return (
              <article
                id={study.id}
                key={study.id}
                className="work-row grid items-center gap-8 lg:grid-cols-12 lg:gap-10"
              >
                <div className={flip ? 'lg:order-2 lg:col-span-5' : 'lg:col-span-4'}>
                  <p className="type-mono">{study.client}</p>
                  <h3 className="mt-2 text-2xl font-semibold tracking-[-0.03em] text-text-primary">
                    <Link href={study.href} className="hover:underline hover:underline-offset-4">
                      {study.title}
                    </Link>
                  </h3>
                  <p className="type-body mt-5">{study.problem}</p>
                  <p className="type-body mt-3">{study.solution}</p>
                </div>
                <div className={flip ? 'lg:order-1 lg:col-span-7 lg:-ml-[6vw]' : 'lg:col-span-8 lg:-mr-[8vw]'}>
                  {study.screenshot ? (
                    <Link href={study.href} className="block">
                      <Image
                        src={study.screenshot}
                        alt={study.screenshotAlt}
                        width={1600}
                        height={854}
                        sizes="(min-width: 1024px) 68vw, 100vw"
                        className="work-shot h-auto w-full border border-[rgba(20,33,61,0.12)]"
                      />
                    </Link>
                  ) : null}
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
