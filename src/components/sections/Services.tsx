import { Check, Monitor, Smartphone, Workflow } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { services } from '@/data/services';

const extras = {
  '01': {
    icon: Workflow,
    includes: ['The tools you already use', 'Routine replies', 'Records that move with the work'],
  },
  '02': {
    icon: Monitor,
    includes: ['A site customers can use', 'Matched to how you sell', 'Something the team can run'],
  },
  '03': {
    icon: Smartphone,
    includes: ['One repeated job', 'Phones and computers people have', 'Out of chats and spreadsheets'],
  },
} as const;

export function Services() {
  return (
    <section id="services" className="section-y bg-surface-secondary">
      <Container>
        <div className="grid items-end gap-6 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <p className="type-eyebrow">Services</p>
            <h2 className="type-section mt-3">Three practices, one team</h2>
          </Reveal>
          <Reveal delay={60}>
            <p className="type-lede lg:text-right">
              Each one starts from a problem and ends with something your team can run.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 lg:grid-cols-12">
          {services.map((service, index) => {
            const extra = extras[service.index as keyof typeof extras];
            const Icon = extra.icon;
            const wide = service.index === '01';
            return (
              <Reveal
                key={service.index}
                delay={index * 60}
                className={
                  wide
                    ? 'surface-s1 flex flex-col p-7 transition-transform duration-200 hover:-translate-y-0.5 motion-reduce:transform-none lg:col-span-7 lg:row-span-2'
                    : 'surface-s1 flex flex-col p-7 transition-transform duration-200 hover:-translate-y-0.5 motion-reduce:transform-none lg:col-span-5'
                }
              >
                <span className="icon-tile">
                  <Icon className="h-[18px] w-[18px]" strokeWidth={1.5} aria-hidden />
                </span>
                <h3 className="type-card mt-4">{service.title}</h3>
                <p className="type-body mt-2">{service.outcome}</p>
                <ul className="mt-4 space-y-2">
                  {extra.includes.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-text-secondary">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue" strokeWidth={1.5} aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 min-h-[148px] flex-1 overflow-hidden rounded-lg border border-[rgba(20,33,61,0.08)] bg-surface-secondary" aria-hidden="true">
                  {service.index === '01' ? <AutoMock /> : service.index === '02' ? <WebMock /> : <AppMock />}
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

function AutoMock() {
  const nodes = ['Enquiry', 'Reply', 'Task', 'Report'];
  return (
    <div className="flex h-full min-h-[148px] items-center justify-between gap-1 px-4">
      {nodes.map((node, i) => (
        <div key={node} className="flex flex-1 items-center">
          <span className="rounded-md bg-white px-2 py-1 text-[11px] font-medium text-text-primary shadow-[0_1px_2px_rgba(20,33,61,0.06)]">
            {node}
          </span>
          {i < nodes.length - 1 ? <span className="mx-1 h-px flex-1 bg-[rgba(20,33,61,0.16)]" /> : null}
        </div>
      ))}
    </div>
  );
}

function WebMock() {
  return (
    <div className="h-[148px] p-3">
      <div className="h-full rounded-md border border-[rgba(20,33,61,0.08)] bg-white p-2">
        <div className="h-6 rounded bg-surface-secondary" />
        <div className="mt-2 grid grid-cols-3 gap-1.5">
          <div className="h-10 rounded bg-surface-secondary" />
          <div className="h-10 rounded bg-surface-secondary" />
          <div className="h-10 rounded bg-surface-secondary" />
        </div>
        <p className="mt-3 text-center text-[10px] font-medium text-text-tertiary">Fast · Mobile-first · SEO-ready</p>
      </div>
    </div>
  );
}

function AppMock() {
  return (
    <div className="flex h-[148px] items-center justify-center">
      <div className="h-[120px] w-[72px] rounded-xl border border-[rgba(20,33,61,0.12)] bg-white p-1.5">
        <div className="h-8 rounded bg-surface-secondary" />
        <div className="mt-1.5 h-8 rounded bg-surface-secondary" />
        <div className="mt-2 h-1.5 rounded-full bg-[rgba(20,33,61,0.12)]" />
      </div>
    </div>
  );
}
