import Image from 'next/image';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { caseStudies } from '@/data/case-studies';

export function CaseStudies() {
  return (
    <section id="work" className="border-t border-border bg-white py-16 sm:py-20 lg:py-24">
      <Container>
        <Reveal>
          <div className="max-w-[34rem]">
            <h2 className="type-section">Selected work</h2>
            <p className="type-lede mt-3">Two client systems. The problem, and what we built.</p>
          </div>
        </Reveal>

        <div className="mt-10 divide-y divide-border border-y border-border sm:mt-12">
          {caseStudies.map((study, index) => (
            <Reveal
              as="article"
              key={study.id}
              delay={index * 80}
              className="grid gap-5 py-8 sm:gap-6 sm:py-10 lg:grid-cols-[9.5rem_minmax(0,1fr)] lg:items-center lg:gap-12 lg:py-11"
            >
              <div className="flex h-14 items-center sm:h-16">
                <Image
                  src={study.logo}
                  alt={`${study.client} logo`}
                  width={study.logoWidth}
                  height={study.logoHeight}
                  sizes="160px"
                  className="h-12 w-auto max-w-[8.5rem] object-contain object-left sm:h-14 sm:max-w-[9.5rem]"
                />
              </div>
              <div className="min-w-0 max-w-3xl">
                <p className="type-meta">{study.client}</p>
                <h3 className="type-title mt-1.5">{study.title}</h3>
                <div className="mt-5 grid gap-5 sm:grid-cols-2 sm:gap-8">
                  <div>
                    <p className="type-label">Problem</p>
                    <p className="type-body mt-1.5">{study.problem}</p>
                  </div>
                  <div>
                    <p className="type-label">What we built</p>
                    <p className="type-body mt-1.5">{study.solution}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
