import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { processStages } from '@/data/process';

export function Process() {
  return (
    <section id="process" className="bg-white py-16 sm:py-20 lg:py-24">
      <Container>
        <Reveal>
          <div className="max-w-[34rem]">
            <h2 className="type-section">How we work</h2>
            <p className="type-lede mt-3">
              Four steps, from the first conversation to the work after launch.
            </p>
          </div>
        </Reveal>

        <ol className="mt-10 grid list-none gap-8 p-0 sm:mt-12 sm:grid-cols-2 lg:mt-14 xl:grid-cols-4 xl:gap-8">
          {processStages.map((stage, index) => (
            <Reveal
              as="li"
              key={stage.index}
              delay={index * 70}
              className="group min-w-0 border-t border-border pt-5"
            >
              <p className="type-kicker transition-colors duration-200 group-hover:text-cta">
                {stage.index}
              </p>
              <h3 className="type-card mt-2">{stage.title}</h3>
              <p className="type-body mt-3">{stage.description}</p>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}
