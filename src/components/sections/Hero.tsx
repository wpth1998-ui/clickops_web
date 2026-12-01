import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';

export function Hero() {
  return (
    <section id="top" className="fade-in bg-white pb-20 pt-28 sm:pb-28 sm:pt-36 lg:pb-36 lg:pt-44">
      <Container>
        <div className="max-w-3xl">
          <h1 className="text-balance text-[2.35rem] font-semibold leading-[1.08] tracking-[-0.03em] text-[#26251E] sm:text-5xl lg:text-[3.5rem]">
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
      </Container>
    </section>
  );
}
