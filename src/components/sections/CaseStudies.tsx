import Image from 'next/image';
import { Container } from '@/components/ui/Container';
import { caseStudies } from '@/data/case-studies';

export function CaseStudies() {
  return (
    <section id="work" className="fade-in border-t border-[#E3E6EE] bg-white py-20 sm:py-28 lg:py-36">
      <Container>
        <div className="max-w-2xl">
          <h2 className="text-balance text-3xl font-semibold tracking-[-0.02em] text-[#26251E] sm:text-4xl">
            Selected work
          </h2>
          <p className="mt-4 text-pretty text-base leading-relaxed text-[#3f3d36] sm:text-lg">
            Two client systems. The problem, and what we built.
          </p>
        </div>

        <div className="mt-14 divide-y divide-[#E3E6EE] border-y border-[#E3E6EE] sm:mt-16">
          {caseStudies.map((study) => (
            <article
              key={study.id}
              className="grid gap-8 py-10 sm:py-12 lg:grid-cols-[12rem_1fr] lg:gap-16 lg:py-14"
            >
              <div className="flex h-16 items-center sm:h-20">
                <Image
                  src={study.logo}
                  alt={`${study.client} logo`}
                  width={study.logoWidth}
                  height={study.logoHeight}
                  sizes="180px"
                  className="h-14 w-auto max-w-[9rem] object-contain object-left sm:h-16 sm:max-w-[11rem]"
                />
              </div>
              <div className="min-w-0 max-w-2xl">
                <p className="text-sm text-[#2E4A73]">{study.client}</p>
                <h3 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-[#26251E]">
                  {study.title}
                </h3>
                <div className="mt-6 grid gap-6 sm:grid-cols-2">
                  <div>
                    <p className="text-sm font-medium text-[#26251E]">Problem</p>
                    <p className="mt-2 text-sm leading-relaxed text-[#3f3d36]">
                      {study.problem}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[#26251E]">What we built</p>
                    <p className="mt-2 text-sm leading-relaxed text-[#3f3d36]">
                      {study.solution}
                    </p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
