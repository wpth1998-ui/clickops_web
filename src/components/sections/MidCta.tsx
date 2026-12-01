import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';

export function MidCta() {
  return (
    <section className="fade-in bg-[#EEF1F6] py-16 sm:py-20 lg:py-24" aria-labelledby="mid-cta-heading">
      <Container>
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <h2
              id="mid-cta-heading"
              className="text-balance text-3xl font-semibold tracking-[-0.02em] text-[#26251E] sm:text-4xl"
            >
              Start with a consultation.
            </h2>
            <p className="mt-4 text-pretty text-base leading-relaxed text-[#3f3d36]">
              Thirty minutes to understand the work. A written scope after that.
            </p>
          </div>
          <Button href="#contact" size="lg">
            Book a consultation
          </Button>
        </div>
      </Container>
    </section>
  );
}
