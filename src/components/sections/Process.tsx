'use client';

import { useEffect, useRef, useState } from 'react';
import { Container } from '@/components/ui/Container';
import { processStages } from '@/data/process';

export function Process() {
  const ref = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        setProgress(1);
        return;
      }
      const rect = node.getBoundingClientRect();
      const total = rect.height - window.innerHeight * 0.4;
      const seen = Math.min(Math.max(-rect.top + window.innerHeight * 0.25, 0), Math.max(total, 1));
      setProgress(total > 0 ? seen / total : 1);
    };
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(update);
    };
    frame = requestAnimationFrame(update);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <section id="process" ref={ref} className="section-y bg-white">
      <Container>
        <h2 className="type-section">How we work</h2>
        <p className="type-lede mt-3 max-w-xl">
          Four steps, from the first conversation to the work after launch.
        </p>

        <div className="relative mt-12">
          <div className="absolute top-3 right-0 left-0 hidden h-px bg-[rgba(20,33,61,0.12)] lg:block" aria-hidden="true">
            <div className="h-full origin-left bg-brand-blue" style={{ transform: `scaleX(${progress})` }} />
          </div>
          <div className="absolute top-0 bottom-0 left-3 w-px bg-[rgba(20,33,61,0.12)] lg:hidden" aria-hidden="true">
            <div className="w-full origin-top bg-brand-blue" style={{ transform: `scaleY(${progress})`, height: '100%' }} />
          </div>

          <ol className="grid gap-8 lg:grid-cols-4 lg:gap-6">
            {processStages.map((stage, index) => {
              const active = progress >= index / (processStages.length - 1) - 0.05;
              return (
                <li key={stage.index} className="relative pl-10 lg:pl-0 lg:pt-8">
                  <span
                    className={`absolute top-0 left-0 flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-semibold lg:left-0 ${
                      active ? 'bg-brand-blue text-white' : 'bg-surface-secondary text-text-primary'
                    }`}
                  >
                    {stage.index}
                  </span>
                  <h3 className="type-card">{stage.title}</h3>
                  <p className="type-body mt-2">{stage.description}</p>
                  <p className="mt-3 inline-flex rounded-md bg-surface-secondary px-2 py-1 text-xs font-medium text-text-primary">
                    You get: {stage.youGet}
                  </p>
                </li>
              );
            })}
          </ol>
        </div>
      </Container>
    </section>
  );
}
