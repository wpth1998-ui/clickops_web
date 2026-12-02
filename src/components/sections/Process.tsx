import { Container } from '@/components/ui/Container';
import { home } from '@/data/home';
import { processStages } from '@/data/process';

export function Process() {
  return (
    <section id="process" className="bg-white">
      <Container>
        <div className="section-y">
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="type-eyebrow">{home.processIntro.eyebrow}</p>
              <h2 className="type-section mt-3">{home.processIntro.title}</h2>
            </div>
            <p className="type-lede lg:col-span-5 lg:col-start-8 lg:pt-10">{home.processIntro.lede}</p>
          </div>
          <ol className="mt-14">
            {processStages.map((stage) => (
              <li key={stage.index} className="rule grid gap-3 py-8 lg:grid-cols-12 lg:gap-8">
                <p className="type-mono lg:col-span-2">{stage.index}</p>
                <h3 className="text-2xl font-semibold tracking-[-0.03em] text-text-primary lg:col-span-3">
                  {stage.title}
                </h3>
                <div className="lg:col-span-7">
                  <p className="type-body max-w-[48ch]">{stage.description}</p>
                  <p className="mt-3 text-sm text-text-primary">You get: {stage.youGet}</p>
                </div>
              </li>
            ))}
            <li className="rule" />
          </ol>
        </div>
      </Container>
    </section>
  );
}
