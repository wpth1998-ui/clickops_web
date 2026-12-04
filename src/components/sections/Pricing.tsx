import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { home } from '@/data/home';
import { monthlyCare, pricingPlans } from '@/data/pricing';
import { BOOK_HREF, MESSENGER_URL } from '@/data/site';
import { cn } from '@/lib/utils';

export function Pricing() {
  return (
    <section id="pricing" className="section-y bg-surface-secondary">
      <Container>
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="type-eyebrow">{home.pricingIntro.eyebrow}</p>
            <h2 className="type-section mt-3 max-w-[12ch]">{home.pricingIntro.title}</h2>
          </div>
          <p className="type-lede lg:col-span-5">{home.pricingIntro.lede}</p>
        </div>

        <div className="mt-12 grid items-stretch gap-4 lg:grid-cols-3">
          {pricingPlans.map((plan) => (
            <article
              key={plan.id}
              className={cn(
                'card-lift flex flex-col p-7 sm:p-9',
                plan.recommended ? 'surface-navy text-on-navy' : 'frame'
              )}
            >
              <p className={plan.recommended ? 'text-xs font-semibold tracking-[0.08em] text-on-navy uppercase' : 'type-eyebrow'}>
                {plan.label}
              </p>
              <h3 className={cn('mt-3 text-[1.75rem] font-semibold tracking-[-0.03em]', plan.recommended ? 'text-on-navy' : 'text-text-primary')}>
                {plan.name}
              </h3>
              <p className={plan.recommended ? 'mt-3 text-[0.9375rem] leading-relaxed text-on-navy-muted' : 'type-body mt-3'}>
                {plan.summary}
              </p>
              <p className="mt-8">
                <span className={plan.recommended ? 'block text-xs font-medium tracking-[0.04em] text-on-navy-muted uppercase' : 'type-mono block'}>
                  Starting from
                </span>
                <span className={cn('mt-1 block text-4xl font-semibold tracking-[-0.04em]', plan.recommended ? 'text-on-navy' : 'text-text-primary')}>
                  {plan.price}
                </span>
                <span className={plan.recommended ? 'mt-1 block text-sm text-on-navy-muted' : 'type-body mt-1 block'}>
                  {plan.period}
                </span>
              </p>
              <p className={plan.recommended ? 'mt-4 text-sm text-on-navy' : 'mt-4 text-sm font-medium text-text-primary'}>
                {plan.timeline}
              </p>
              <ul className={cn('mt-6 flex-1 space-y-3 border-t pt-6', plan.recommended ? 'border-white/15' : 'border-line')}>
                {plan.included.map((item) => (
                  <li key={item} className={plan.recommended ? 'text-sm leading-relaxed text-on-navy' : 'type-body'}>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-col items-start gap-3">
                <Button href={BOOK_HREF} variant={plan.recommended ? 'inverted' : 'primary'}>
                  {plan.cta}
                </Button>
                <a
                  href={MESSENGER_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    'text-sm font-medium underline-offset-4 hover:underline',
                    plan.recommended ? 'text-on-navy' : 'text-text-primary'
                  )}
                >
                  Message on Messenger
                </a>
              </div>
            </article>
          ))}
        </div>

        <article className="frame mt-4 flex flex-col gap-6 p-7 sm:flex-row sm:items-center sm:justify-between sm:p-9">
          <div className="max-w-[36rem]">
            <p className="type-eyebrow">Add-on</p>
            <h3 className="mt-2 text-2xl font-semibold tracking-[-0.03em] text-text-primary">{monthlyCare.name}</h3>
            <p className="type-body mt-3">{monthlyCare.summary}</p>
          </div>
          <p className="sm:text-right">
            <span className="type-mono block">{monthlyCare.from}</span>
            <span className="mt-1 block text-4xl font-semibold tracking-[-0.04em] text-text-primary">{monthlyCare.price}</span>
            <span className="type-body mt-1 block">{monthlyCare.period}</span>
          </p>
        </article>
      </Container>
    </section>
  );
}
