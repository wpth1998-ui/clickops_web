import Image from 'next/image';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { caseStudies } from '@/data/case-studies';

export function CaseStudies() {
  return (
    <section id="work" className="section-y bg-cta text-white">
      <Container>
        <Reveal>
          <h2 className="type-section !text-white">Selected work</h2>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-[#CBD5E1]">
            Two client systems. The problem, and what we built.
          </p>
        </Reveal>

        <div className="mt-12 space-y-6">
          {caseStudies.map((study, index) => {
            const flip = index % 2 === 1;
            return (
              <Reveal
                key={study.id}
                delay={index * 80}
                className="grid items-center gap-8 rounded-2xl bg-white p-6 text-text-primary sm:p-8 lg:grid-cols-12 lg:gap-10"
              >
                <div className={flip ? 'lg:order-2 lg:col-span-5' : 'lg:col-span-5'}>
                  <div className="inline-flex h-14 items-center rounded-lg border border-[rgba(20,33,61,0.08)] bg-white px-3">
                    <Image
                      src={study.logo}
                      alt={`${study.client} logo`}
                      width={study.logoWidth}
                      height={study.logoHeight}
                      sizes="140px"
                      className="h-8 w-auto max-w-[8rem] object-contain"
                    />
                  </div>
                  <p className="type-meta mt-4">{study.client}</p>
                  <h3 className="type-title mt-1">{study.title}</h3>
                  <p className="type-label mt-5">Problem</p>
                  <p className="type-body mt-1.5">{study.problem}</p>
                  <p className="type-label mt-4">What we built</p>
                  <p className="type-body mt-1.5">{study.solution}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {study.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-md bg-surface-secondary px-2 py-1 text-xs font-medium text-text-primary"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className={flip ? 'lg:order-1 lg:col-span-7' : 'lg:col-span-7'}>
                  <DeviceFrame
                    screenshot={study.screenshot}
                    label={`${study.client} system`}
                  />
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

function DeviceFrame({ screenshot, label }: { screenshot: string; label: string }) {
  return (
    <div className="surface-s1 overflow-hidden bg-surface-secondary">
      <div className="flex h-8 items-center gap-1.5 border-b border-[rgba(20,33,61,0.08)] bg-white px-3">
        <span className="h-1.5 w-1.5 rounded-full bg-[#E2E8F0]" />
        <span className="h-1.5 w-1.5 rounded-full bg-[#E2E8F0]" />
        <span className="h-1.5 w-1.5 rounded-full bg-[#E2E8F0]" />
        <span className="type-mono ml-2">Illustration of the system</span>
      </div>
      {screenshot ? (
        <Image
          src={screenshot}
          alt=""
          width={960}
          height={600}
          sizes="(min-width: 1024px) 640px, 100vw"
          className="h-auto w-full object-cover"
        />
      ) : (
        <div className="flex h-52 flex-col justify-end gap-2 p-4 sm:h-64" aria-hidden="true">
          <div className="ml-auto max-w-[70%] rounded-lg rounded-br-sm bg-cta px-3 py-2 text-xs text-white">
            A customer question
          </div>
          <div className="max-w-[75%] rounded-lg rounded-bl-sm bg-white px-3 py-2 text-xs text-text-secondary">
            An automatic reply, then a handoff when a person is needed.
          </div>
          <p className="text-[11px] font-medium text-brand-blue">Passed to the team · {label}</p>
        </div>
      )}
    </div>
  );
}
