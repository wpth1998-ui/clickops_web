import { Container } from '@/components/ui/Container';
import { home } from '@/data/home';
import { processStages } from '@/data/process';

export function Process() {
  return (
    <section id="process" className="section-y bg-surface-secondary">
      <Container>
        <div className="grid items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="type-eyebrow">{home.processIntro.eyebrow}</p>
            <h2 className="type-section mt-3">{home.processIntro.title}</h2>
          </div>
          <p className="type-lede lg:col-span-5 lg:col-start-8">{home.processIntro.lede}</p>
        </div>
        <ol className="mt-12 grid border border-line bg-white lg:grid-cols-3">
          {processStages.map((stage) => (
            <li
              key={stage.index}
              className="flex flex-col border-line p-6 sm:p-8 max-lg:border-b max-lg:last:border-b-0 lg:border-r lg:last:border-r-0"
            >
              <span className="flex h-11 w-11 items-center justify-center border border-line text-sm font-semibold tracking-[-0.02em] text-text-primary">
                {stage.index}
              </span>
              <h3 className="mt-8 text-2xl font-semibold tracking-[-0.03em] text-text-primary">{stage.title}</h3>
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
