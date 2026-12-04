import { Container } from '@/components/ui/Container';
import { SectionIntro } from '@/components/ui/SectionIntro';
import { home } from '@/data/home';
import { processStages } from '@/data/process';

export function Process() {
  return (
    <section id="process" className="section-y bg-white">
      <Container>
        <SectionIntro
          eyebrow={home.processIntro.eyebrow}
          title={home.processIntro.title}
          lede={home.processIntro.lede}
        />
        <ol className="mt-10 grid gap-4 lg:mt-12 lg:grid-cols-3">
          {processStages.map((stage) => (
            <li
              key={stage.index}
              className="frame card-lift flex flex-col p-7 sm:p-9"
            >
              <span className="flex h-11 w-11 items-center justify-center border border-line text-sm font-semibold tracking-[-0.02em] text-text-primary">
                {stage.index}
              </span>
              <h3 className="type-panel mt-8 text-text-primary">{stage.title}</h3>
              <p className="type-body mt-3 flex-1">{stage.description}</p>
              <p className="mt-8 border-t border-line pt-4 text-sm font-medium text-text-primary">
                You get {stage.youGet}
              </p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
