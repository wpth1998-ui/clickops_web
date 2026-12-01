import { Container } from '@/components/ui/Container';
import { services } from '@/data/services';

export function Services() {
  return (
    <section id="services" className="fade-in border-t border-[#E3E6EE] bg-white py-20 sm:py-28 lg:py-36">
      <Container>
        <div className="max-w-2xl">
          <h2 className="text-balance text-3xl font-semibold tracking-[-0.02em] text-[#26251E] sm:text-4xl">
            Three practices
          </h2>
          <p className="mt-4 text-pretty text-base leading-relaxed text-[#3f3d36] sm:text-lg">
            Each one starts from a problem and ends with something your team can run.
          </p>
        </div>

        <ol className="mt-14 grid list-none gap-12 p-0 sm:mt-16 lg:mt-20 lg:grid-cols-3 lg:gap-16">
          {services.map((service) => (
            <li key={service.index} className="min-w-0">
              <p className="text-sm font-medium tracking-[-0.01em] text-[#2E4A73]">
                {service.index}
              </p>
              <h3 className="mt-3 text-xl font-semibold tracking-[-0.02em] text-[#26251E]">
                {service.title}
              </h3>
              <p className="mt-4 text-sm font-medium text-[#26251E]">The problem</p>
              <p className="mt-1 text-sm leading-relaxed text-[#3f3d36]">{service.problem}</p>
              <p className="mt-4 text-sm font-medium text-[#26251E]">The outcome</p>
              <p className="mt-1 text-sm leading-relaxed text-[#3f3d36]">{service.outcome}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
