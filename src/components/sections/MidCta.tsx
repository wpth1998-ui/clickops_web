import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { Reveal } from '@/components/ui/Reveal';

export function MidCta() {
  return (
    <section className="bg-surface-secondary py-14 sm:py-16 lg:py-20" aria-labelledby="mid-cta-heading">
      <Container>
        <Reveal className="flex flex-col items-start justify-between gap-6 sm:gap-8 lg:flex-row lg:items-center">
          <div className="max-w-[32rem]">
            <h2 id="mid-cta-heading" className="type-section">
              Start with a consultation.
            </h2>
            <p className="type-lede mt-3">
              Thirty minutes to understand the work. A written scope after that.
            </p>
          </div>
          <Button href="#contact" size="lg">
            Book a consultation
          </Button>
        </Reveal>
      </Container>
    </section>
  );
}
