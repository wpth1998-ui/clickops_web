import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';

export function Hero() {
  return (
    <section id="top" className="fade-in bg-white pb-20 pt-28 sm:pb-28 sm:pt-36 lg:pb-32 lg:pt-40">
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-16 xl:gap-20">
          <div className="max-w-xl">
            <h1 className="text-balance text-[2.35rem] font-semibold leading-[1.08] tracking-[-0.03em] text-[#26251E] sm:text-5xl lg:text-[3.25rem] xl:text-[3.5rem]">
              Automation, Web & Apps for Growing Businesses
            </h1>
            <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-[#3f3d36] sm:text-lg">
              We design and build the systems mid-sized teams use to run customers,
              sales, and operations, and we stay on to support them.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button href="#contact" size="lg">
                Book a consultation
              </Button>
              <Button href="#work" variant="secondary" size="lg">
                See our work
              </Button>
            </div>
          </div>
          <HeroVisual />
        </div>
      </Container>
    </section>
  );
}

/**
 * Static product illustration. Space is reserved in normal flow so the
 * fade does not move the layout. No live data, names, or figures.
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
        <div className="rounded-lg border border-[#2E4A73]/15 bg-white p-3 shadow-[0_18px_40px_-28px_rgba(46,74,115,0.55)] sm:p-4">
          <div className="flex items-center justify-between gap-3 border-b border-[#2E4A73]/10 pb-3">
            <p className="text-xs font-medium text-[#2E4A73]">Conversation</p>
            <p className="rounded-full bg-[#EEF1F6] px-2 py-1 text-[11px] font-medium leading-none text-[#2E4A73]">
              Auto-reply
            </p>
          </div>
          <div className="mt-4 space-y-3">
            <p className="ml-8 rounded-lg rounded-br-sm bg-[#2E4A73] px-3 py-2 text-xs leading-relaxed text-white sm:text-[13px]">
              What are your hours?
            </p>
            <p className="mr-6 rounded-lg rounded-bl-sm bg-[#EEF1F6] px-3 py-2 text-xs leading-relaxed text-[#2E4A73] sm:text-[13px]">
              Weekdays. I can pass a message to the team when you need a person.
            </p>
            <p className="ml-8 rounded-lg rounded-br-sm bg-[#2E4A73] px-3 py-2 text-xs leading-relaxed text-white sm:text-[13px]">
              Please ask them to call me.
            </p>
            <p className="pt-1 text-[11px] font-medium text-[#3D5F94]">Passed to the team</p>
          </div>
        </div>

        <div className="mt-8 rounded-lg border border-[#2E4A73]/15 bg-[#EEF1F6] p-3 sm:mt-10 sm:p-4">
          <p className="text-xs font-medium text-[#2E4A73]">Inbox</p>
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
    <li className="rounded-md border border-[#2E4A73]/10 bg-white px-2.5 py-2">
      <p className="text-[11px] font-medium leading-none text-[#2E4A73] sm:text-xs">{topic}</p>
      <p className="mt-1 text-[10px] leading-none text-[#3D5F94] sm:text-[11px]">{status}</p>
    </li>
  );
}
