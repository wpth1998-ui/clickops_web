import { ArrowRight, FileSpreadsheet, Inbox, Sparkles, UserRound } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { HeroParallax } from '@/components/ui/HeroParallax';

const chips = [
  { label: 'Business automation', href: '#services' },
  { label: 'Web', href: '#services' },
  { label: 'Apps', href: '#services' },
] as const;

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-white pb-16 pt-24 lg:pb-24 lg:pt-28">
      <div className="hairline-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <PlusMarkers />
      <Container className="relative">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <p className="type-eyebrow hero-enter">AI automation · Web · Apps</p>
            <h1 className="type-hero hero-enter hero-delay-1 mt-4">
              Automation, Web & Apps for Growing Businesses
            </h1>
            <p className="type-lede hero-enter hero-delay-2 mt-5 max-w-[46ch]">
              We design and build the systems mid-sized teams use to run customers,
              sales, and operations, and we stay on to support them.
            </p>
            <div className="hero-enter hero-delay-3 mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <Button href="#contact" size="lg" className="group">
                Book a consultation
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transform-none" />
              </Button>
              <a
                href="#work"
                className="group inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-text-primary"
              >
                See our work
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transform-none" />
              </a>
            </div>
            <p className="type-mono hero-enter hero-delay-3 mt-6">
              Based in Bangkok and Yangon · Myanmar and English
            </p>
          </div>

          <div className="lg:col-span-7 lg:-mr-8">
            <HeroParallax>
              <WorkspaceMock />
            </HeroParallax>
          </div>
        </div>

        <ul className="mt-12 flex flex-wrap gap-2 border-t border-[rgba(20,33,61,0.08)] pt-6">
          {chips.map((chip) => (
            <li key={chip.label}>
              <a
                href={chip.href}
                className="inline-flex min-h-10 items-center rounded-md border border-[rgba(20,33,61,0.08)] bg-white px-3 text-sm font-medium text-text-primary transition-colors duration-200 hover:bg-surface-secondary"
              >
                {chip.label}
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

function PlusMarkers() {
  const spots = ['left-[160px] top-[80px]', 'left-[320px] top-[240px]', 'right-[120px] top-[160px]', 'right-[280px] bottom-[120px]'];
  return (
    <div className="pointer-events-none absolute inset-0 hidden lg:block" aria-hidden="true">
      {spots.map((spot) => (
        <span key={spot} className={`absolute text-[11px] leading-none text-[rgba(20,33,61,0.28)] ${spot}`}>
          +
        </span>
      ))}
    </div>
  );
}

function WorkspaceMock() {
  return (
    <div className="hero-enter hero-delay-2 relative">
      <div className="surface-s2 relative overflow-hidden bg-white">
        <div className="flex h-7 items-center gap-2 border-b border-[rgba(20,33,61,0.08)] px-3">
          <span className="h-1.5 w-1.5 rounded-full bg-[#E2E8F0]" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#E2E8F0]" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#E2E8F0]" />
          <span className="type-mono ml-2">ClickOps · Automation</span>
          <span className="type-mono ml-auto">Illustrative</span>
        </div>
        <div className="grid gap-3 p-3 sm:grid-cols-[9rem_minmax(0,1fr)] sm:p-4" aria-hidden="true">
          <ul className="space-y-2">
            <InboxItem topic="Hours" status="Replied" />
            <InboxItem topic="Callback" status="Waiting" />
            <InboxItem topic="Pricing" status="Passed" />
          </ul>
          <div className="space-y-2">
            <p className="msg-in ml-8 rounded-lg rounded-br-sm bg-cta px-3 py-2 text-xs leading-snug text-white">
              What are your hours?
            </p>
            <p className="msg-in msg-d1 mr-6 rounded-lg rounded-bl-sm bg-surface-secondary px-3 py-2 text-xs leading-snug text-cta">
              Weekdays. I can pass a message to the team when you need a person.
            </p>
            <p className="msg-in msg-d2 ml-8 rounded-lg rounded-br-sm bg-cta px-3 py-2 text-xs leading-snug text-white">
              Please ask them to call me.
            </p>
          </div>
        </div>
        <ol className="flow-track relative mx-3 mb-3 grid grid-cols-2 gap-2 border-t border-[rgba(20,33,61,0.08)] pt-3 sm:mx-4 sm:mb-4 sm:grid-cols-4">
          <span className="flow-dot pointer-events-none absolute left-0 top-3 hidden h-1.5 w-1.5 rounded-full bg-brand-blue sm:block" />
          <FlowStep icon={Inbox} label="Message received" />
          <FlowStep icon={Sparkles} label="AI answers" />
          <FlowStep icon={UserRound} label="Handed to a person" />
          <FlowStep icon={FileSpreadsheet} label="Logged" />
        </ol>
      </div>
      <p className="surface-s2 float-card absolute -left-3 top-10 hidden max-w-[11rem] rounded-xl px-3 py-2 text-xs font-medium text-text-primary lg:block">
        New booking
      </p>
      <p className="surface-s2 float-card-b absolute -right-2 bottom-8 hidden max-w-[12rem] rounded-xl px-3 py-2 text-xs font-medium text-text-primary lg:block">
        Follow-up scheduled
      </p>
      <p className="sr-only">
        Illustration of an inbox, a short conversation, and a workflow from a message to an answer, a person, and a log. Sample layout only.
      </p>
    </div>
  );
}

function InboxItem({ topic, status }: { topic: string; status: string }) {
  return (
    <li className="rounded-md border border-[rgba(20,33,61,0.08)] bg-surface-secondary px-2 py-1.5">
      <p className="text-[11px] font-medium text-text-primary">{topic}</p>
      <p className="text-[10px] text-brand-blue">{status}</p>
    </li>
  );
}

function FlowStep({ icon: Icon, label }: { icon: typeof Inbox; label: string }) {
  return (
    <li className="flex items-start gap-1.5">
      <Icon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-text-primary" strokeWidth={1.5} />
      <span className="text-[10px] leading-snug text-text-secondary">{label}</span>
    </li>
  );
}
