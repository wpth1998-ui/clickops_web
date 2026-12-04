import { Container } from '@/components/ui/Container';
import { CtaPair } from '@/components/ui/CtaPair';
import { WorkflowFrame } from '@/components/ui/WorkflowFrame';
import { HeroPhrase } from '@/components/sections/HeroPhrase';
import { home } from '@/data/home';

const rotatingPhrase = 'growing businesses';
const headline = home.hero.headline;
const phraseAt = headline.indexOf(rotatingPhrase);
const headlineBefore = phraseAt === -1 ? headline : headline.slice(0, phraseAt);
const headlineAfter = phraseAt === -1 ? '' : headline.slice(phraseAt + rotatingPhrase.length);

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
            <p className="type-eyebrow hero-fade">ClickOps · Bangkok</p>
            <h1 className="type-hero hero-fade hero-d1 mt-4 max-w-[12em]">
              <span className="sr-only">{headline}</span>
              <span aria-hidden="true">
                {phraseAt === -1 ? (
                  headline
                ) : (
                  <>
                    {headlineBefore}
                    <HeroPhrase suffix={headlineAfter} />
                  </>
                )}
              </span>
            </h1>
            <p className="hero-fade hero-d2 mt-5 max-w-[36ch] text-base leading-relaxed text-text-secondary">
              {home.hero.examples}
            </p>
            <p className="type-lede hero-fade hero-d3 mt-4 max-w-[36ch]">{home.hero.lede}</p>
            <CtaPair className="hero-fade hero-d4 mt-8" />
          </div>
          <div className="hero-draw lg:col-span-5 lg:pt-6">
            <WorkflowFrame label="One workflow" rows={rows} draw />
            <div className="frame hero-draw-late mt-4 grid grid-cols-3">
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
