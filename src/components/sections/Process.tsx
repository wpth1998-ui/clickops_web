import { Container } from '@/components/ui/Container';
import { processStages } from '@/data/process';

export function Process() {
  return (
    <section id="process" className="fade-in bg-white py-20 sm:py-28 lg:py-36">
      <Container>
        <div className="max-w-2xl">
          <h2 className="text-balance text-3xl font-semibold tracking-[-0.02em] text-[#26251E] sm:text-4xl">
            How we work
          </h2>
          <p className="mt-4 text-pretty text-base leading-relaxed text-[#3f3d36] sm:text-lg">
            Four steps, from the first conversation to the work after launch.
          </p>
        </div>

        <ol className="mt-14 grid list-none gap-10 p-0 sm:mt-16 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4 lg:gap-8">
          {processStages.map((stage) => (
            <li key={stage.index} className="min-w-0 border-t border-[#E3E6EE] pt-6">
              <p className="text-sm font-medium text-[#2E4A73]">{stage.index}</p>
              <h3 className="mt-3 text-xl font-semibold tracking-[-0.02em] text-[#26251E]">
                {stage.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#3f3d36]">{stage.description}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
