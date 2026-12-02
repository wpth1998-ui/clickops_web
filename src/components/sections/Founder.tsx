import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { Reveal } from '@/components/ui/Reveal';
import { SocialLinks } from '@/components/ui/SocialLinks';

const strengths = ['Automation', 'Web', 'Apps'] as const;

export function Founder() {
  return (
    <section id="founder" className="border-t border-border bg-white py-16 sm:py-20 lg:py-24">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-16">
          <Reveal>
            <div
              className="mx-auto flex aspect-[4/5] w-full max-w-[15rem] items-center justify-center rounded-lg border border-border bg-surface-secondary lg:mx-0"
              role="img"
              aria-label="Portrait placeholder"
            >
              <span className="type-kicker text-text-secondary">Portrait</span>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <h2 className="type-section">Wai Phyo Lin</h2>
            <p className="mt-2 text-sm font-medium tracking-[-0.011em] text-text-secondary">
              Founder, ClickOps
            </p>
            <p className="type-lede mt-4 max-w-[34rem]">
              A developer since 2019, starting in Yangon. Based in Bangkok since 2024.
              Founder of ClickOps and EduAutomate.
            </p>
            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
              {strengths.map((strength) => (
                <li key={strength} className="type-label flex items-center gap-2">
                  <span className="h-1 w-1 rounded-full bg-brand-blue" aria-hidden="true" />
                  {strength}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <Button href="#contact">Book a consultation</Button>
              <SocialLinks />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
