import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { services } from '@/data/services';

export function Services() {
  return (
    <section id="services" className="border-t border-border bg-white py-16 sm:py-20 lg:py-24">
      <Container>
        <Reveal>
          <div className="max-w-[34rem]">
            <h2 className="type-section">Three practices</h2>
            <p className="type-lede mt-3">
              Each one starts from a problem and ends with something your team can run.
            </p>
          </div>
        </Reveal>

        <ol className="mt-10 grid list-none gap-8 p-0 sm:mt-12 lg:mt-14 lg:grid-cols-3 lg:gap-10">
          {services.map((service, index) => (
            <Reveal
              as="li"
              key={service.index}
              delay={index * 70}
              className="group min-w-0 border-t border-border pt-5"
            >
              <p className="type-kicker transition-colors duration-200 group-hover:text-cta">
                {service.index}
              </p>
              <h3 className="type-card mt-2">{service.title}</h3>
              <p className="type-label mt-5">The problem</p>
              <p className="type-body mt-1.5">{service.problem}</p>
              <p className="type-label mt-4">The outcome</p>
              <p className="type-body mt-1.5">{service.outcome}</p>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}
