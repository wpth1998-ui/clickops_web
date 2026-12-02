import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { HeroParallax } from '@/components/ui/HeroParallax';

export function Hero() {
  return (
    <section id="top" className="bg-white pb-16 pt-28 sm:pb-20 sm:pt-32 lg:pb-24 lg:pt-36">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-12 xl:gap-16">
          <div className="max-w-[34rem]">
            <h1 className="type-hero hero-enter">
              Automation, Web & Apps for Growing Businesses
            </h1>
            <p className="type-lede hero-enter hero-delay-1 mt-5 max-w-[32rem]">
              We design and build the systems mid-sized teams use to run customers,
              sales, and operations, and we stay on to support them.
            </p>
            <div className="hero-enter hero-delay-2 mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button href="#contact" size="lg">
                Book a consultation
              </Button>
              <Button href="#work" variant="secondary" size="lg">
                See our work
              </Button>
            </div>
          </div>
          <HeroParallax>
            <div className="hero-enter hero-delay-3">
              <HeroVisual />
            </div>
          </HeroParallax>
        </div>
      </Container>
    </section>
  );
}

/**
 * Static product illustration. Space is reserved in normal flow so the
 * entrance does not move the layout. No live data, names, or figures.
 */
function HeroVisual() {
  return (
    <div
      role="img"
      aria-label="Illustration of a customer conversation with an automatic reply, beside a short inbox. Sample layout only, not live data."
      className="mx-auto w-full max-w-lg lg:mx-0 lg:max-w-none"
    >
      <div
        aria-hidden="true"
        className="grid grid-cols-[minmax(0,1.35fr)_minmax(7.5rem,0.85fr)] items-start gap-3 sm:gap-4"
      >
        <div className="rounded-lg border border-cta/15 bg-white p-3 shadow-[0_18px_40px_-28px_rgba(20,33,61,0.45)] sm:p-4">
          <div className="flex items-center justify-between gap-3 border-b border-cta/10 pb-3">
            <p className="text-xs font-medium tracking-[-0.01em] text-cta">Conversation</p>
            <p className="rounded-full bg-surface-secondary px-2 py-1 text-[11px] font-medium leading-none tracking-[-0.01em] text-cta">
              Auto-reply
            </p>
          </div>
          <div className="mt-4 space-y-3">
            <p className="ml-8 rounded-lg rounded-br-sm bg-cta px-3 py-2 text-xs leading-snug text-white sm:text-[13px]">
              What are your hours?
            </p>
            <p className="mr-6 rounded-lg rounded-bl-sm bg-surface-secondary px-3 py-2 text-xs leading-snug text-cta sm:text-[13px]">
              Weekdays. I can pass a message to the team when you need a person.
            </p>
            <p className="ml-8 rounded-lg rounded-br-sm bg-cta px-3 py-2 text-xs leading-snug text-white sm:text-[13px]">
              Please ask them to call me.
            </p>
            <p className="pt-1 text-[11px] font-medium tracking-[-0.01em] text-brand-blue">
              Passed to the team
            </p>
          </div>
        </div>

        <div className="mt-8 rounded-lg border border-cta/15 bg-surface-secondary p-3 sm:mt-10 sm:p-4">
          <p className="text-xs font-medium tracking-[-0.01em] text-cta">Inbox</p>
          <ul className="mt-3 space-y-2">
            <InboxRow topic="Hours" status="Replied" />
            <InboxRow topic="Callback" status="Waiting" />
            <InboxRow topic="Pricing" status="Replied" />
          </ul>
        </div>
      </div>
    </div>
  );
}

function InboxRow({ topic, status }: { topic: string; status: string }) {
  return (
    <li className="rounded-md border border-cta/10 bg-white px-2.5 py-2">
      <p className="text-[11px] font-medium leading-none tracking-[-0.01em] text-cta sm:text-xs">
        {topic}
      </p>
      <p className="mt-1 text-[10px] leading-none text-brand-blue sm:text-[11px]">{status}</p>
    </li>
  );
}
