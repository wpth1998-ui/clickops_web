import { Container } from '@/components/ui/Container';
import { home } from '@/data/home';
import { services } from '@/data/services';

export function Services() {
  return (
    <section id="services" className="section-y bg-white">
      <Container>
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="type-eyebrow">{home.servicesIntro.eyebrow}</p>
            <h2 className="type-section mt-3 max-w-[12ch]">{home.servicesIntro.title}</h2>
          </div>
          <p className="type-lede lg:col-span-5">{home.servicesIntro.lede}</p>
        </div>

        <div className="mt-12 grid border border-line lg:grid-cols-3">
          {services.map((service, index) => (
            <article
              key={service.index}
              className={
                index === 0
                  ? 'bg-cta p-6 text-on-navy sm:p-8 lg:border-r lg:border-line'
                  : 'border-t border-line p-6 sm:p-8 lg:border-t-0 lg:border-r lg:border-line lg:last:border-r-0'
              }
            >
              <ServiceMark name={service.title} onNavy={index === 0} />
              <p className={index === 0 ? 'mt-8 font-mono text-xs tracking-[0.08em] text-on-navy-muted' : 'type-mono mt-8'}>
                {service.index}
              </p>
              <h3
                className={
                  index === 0
                    ? 'mt-3 text-[1.65rem] font-semibold tracking-[-0.03em] text-on-navy'
                    : 'type-card mt-3'
                }
              >
                {service.title}
              </h3>
              <p className={index === 0 ? 'mt-4 text-[0.9375rem] leading-relaxed text-on-navy-muted' : 'type-body mt-4'}>
                {service.problem}
              </p>
              <p className={index === 0 ? 'mt-3 text-[0.9375rem] leading-relaxed text-on-navy' : 'type-body mt-3 text-text-primary'}>
                {service.outcome}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

function ServiceMark({ name, onNavy }: { name: string; onNavy: boolean }) {
  const stroke = onNavy ? '#F3F5F8' : '#14213D';
  return (
    <svg viewBox="0 0 48 48" className="h-12 w-12" aria-hidden="true">
      <rect x="0.5" y="0.5" width="47" height="47" fill="none" stroke={stroke} />
      {name.startsWith('Business') ? (
        <>
          <circle cx="14" cy="24" r="3" fill="none" stroke={stroke} />
          <circle cx="34" cy="14" r="3" fill="none" stroke={stroke} />
          <circle cx="34" cy="34" r="3" fill="none" stroke={stroke} />
          <path d="M17 22.5 31 15.5M17 25.5 31 32.5" stroke={stroke} />
        </>
      ) : null}
      {name.startsWith('Web') ? (
        <>
          <rect x="12" y="12" width="24" height="24" fill="none" stroke={stroke} />
          <path d="M12 18h24M18 18v18" stroke={stroke} />
        </>
      ) : null}
      {name.startsWith('App') ? (
        <>
          <rect x="16" y="10" width="16" height="28" rx="2" fill="none" stroke={stroke} />
          <path d="M21 14h6" stroke={stroke} />
        </>
      ) : null}
    </svg>
  );
}
