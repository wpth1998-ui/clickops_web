import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { solutions } from '@/data/solutions';

export function Solutions() {
  return (
    <section id="solutions" className="border-t border-border bg-white py-16 sm:py-20 lg:py-24">
      <Container>
        <Reveal>
          <div className="max-w-[34rem]">
            <h2 className="type-section">Solutions</h2>
            <p className="type-lede mt-3">
              Automation, web, and apps for three kinds of business.
            </p>
          </div>
        </Reveal>

        <ol className="mt-10 grid list-none gap-8 p-0 sm:mt-12 lg:mt-14 lg:grid-cols-3 lg:gap-10">
          {solutions.map((solution, index) => (
            <Reveal
              as="li"
              key={solution.index}
              delay={index * 70}
              className="group min-w-0 border-t border-border pt-5"
            >
              <p className="type-kicker transition-colors duration-200 group-hover:text-cta">
                {solution.index}
              </p>
              <h3 className="type-card mt-2">{solution.title}</h3>
              <p className="type-body mt-3">{solution.description}</p>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}
