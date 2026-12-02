import { Container } from '@/components/ui/Container';
import { home } from '@/data/home';
import { services } from '@/data/services';

export function Services() {
  const [primary, ...rest] = services;

  return (
    <section id="services" className="section-y bg-white">
      <Container>
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="type-eyebrow">{home.servicesIntro.eyebrow}</p>
            <h2 className="type-section mt-3">{home.servicesIntro.title}</h2>
          </div>
          <p className="type-lede lg:col-span-5 lg:pt-10">{home.servicesIntro.lede}</p>
        </div>

        <div className="rule mt-12 grid gap-8 py-10 lg:grid-cols-12 lg:gap-12">
          <p className="type-mono lg:col-span-2">{primary.index}</p>
          <div className="lg:col-span-5">
            <h3 className="text-[1.75rem] font-semibold tracking-[-0.03em] text-text-primary lg:text-[2.25rem]">
              {primary.title}
            </h3>
          </div>
          <div className="lg:col-span-5">
            <p className="type-body">{primary.problem}</p>
            <p className="type-body mt-3">{primary.outcome}</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-12">
          {rest.map((service) => (
            <article key={service.index} className="rule py-8 lg:col-span-6 lg:odd:pr-10 lg:even:pl-10">
              <p className="type-mono">{service.index}</p>
              <h3 className="type-card mt-3">{service.title}</h3>
              <p className="type-body mt-3 max-w-[42ch]">{service.outcome}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
