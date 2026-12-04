import { Container } from '@/components/ui/Container';
import { CtaPair } from '@/components/ui/CtaPair';
import { WorkflowFrame } from '@/components/ui/WorkflowFrame';
import { home } from '@/data/home';

const rows = [
  { index: '01', title: 'Enquiry', note: 'A question arrives in the channel the team already uses.' },
  { index: '02', title: 'Reply', note: 'The first answer goes back without a second inbox.' },
  { index: '03', title: 'Record', note: 'The next step stays with the person who owns it.' },
] as const;

export function Hero() {
  return (
    <section id="top" className="bg-white pb-16 pt-32 lg:pb-20 lg:pt-40">
      <Container>
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <p className="type-eyebrow">ClickOps · Bangkok</p>
            <h1 className="type-hero mt-4 max-w-[12em]">{home.hero.headline}</h1>
            <p className="mt-5 max-w-[36ch] text-base leading-relaxed text-text-secondary">{home.hero.examples}</p>
            <p className="type-lede mt-4 max-w-[36ch]">{home.hero.lede}</p>
            <CtaPair className="mt-8" />
          </div>
          <div className="lg:col-span-5 lg:pt-6">
            <WorkflowFrame label="One workflow" rows={rows} />
            <div className="frame mt-4 grid grid-cols-3">
              {['Automation', 'Web', 'Apps'].map((item, index) => (
                <p
                  key={item}
                  className={`px-3 py-4 text-sm font-semibold tracking-[-0.02em] text-text-primary ${
                    index > 0 ? 'border-l border-line' : ''
                  }`}
                >
                  <span className="type-mono mb-2 block">0{index + 1}</span>
                  {item}
                </p>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
