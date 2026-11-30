'use client';

import { Container } from '@/components/ui/Container';
import { DemoFrame } from '@/components/ui/DemoFrame';
import { serviceShowcases } from '@/data/service-showcases';
import { cn } from '@/lib/utils';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import {
  EnrollmentDashboardMock,
  FieldCheckInPhoneMock,
  MessengerInboxMock,
  WorkflowPipelineMock,
} from '@/components/ui/showcase-mocks';

export function ServiceShowcases() {
  return (
    <div id="services">
      {serviceShowcases.map((showcase, index) => (
        <ServiceShowcaseBlock key={showcase.id} showcase={showcase} index={index} />
      ))}
    </div>
  );
}

function ServiceShowcaseBlock({
  showcase,
  index,
}: {
  showcase: (typeof serviceShowcases)[number];
  index: number;
}) {
  return (
    <section
      className={cn(
        'overflow-x-clip border-t border-border py-16 sm:py-20 lg:py-28',
        index % 2 === 0 ? 'bg-surface' : 'bg-surface-secondary'
      )}
    >
      <Container>
        <ScrollReveal className="text-center max-w-3xl mx-auto mb-10 lg:mb-12">
          <h2 className="text-section-heading text-text-primary text-balance mb-3">
            {showcase.title}
          </h2>
          <p className="copy max-w-xl mx-auto">{showcase.description}</p>
        </ScrollReveal>

        <ScrollReveal delay={0.08} y={32}>
          <DemoFrame
            className={
              showcase.visual === 'mobile'
                ? 'border-0 bg-footer-bg shadow-none'
                : undefined
            }
            innerClassName={showcase.visual === 'mobile' ? 'py-6 sm:py-8' : undefined}
          >
            <div className="w-full max-w-3xl mx-auto">
              <ShowcaseVisual type={showcase.visual} />
            </div>
          </DemoFrame>
        </ScrollReveal>

        <div className="text-center mt-8">
          <a
            href={showcase.href}
            className="type-sm text-text-primary hover:text-brand-blue transition-colors"
          >
            {showcase.ctaLabel}
          </a>
        </div>
      </Container>
    </section>
  );
}

function ShowcaseVisual({
  type,
}: {
  type: ServiceShowcase['visual'];
}) {
  return (
    <div className="relative w-full">
      {type === 'messenger' && <MessengerInboxMock />}
      {type === 'workflow' && <WorkflowPipelineMock />}
      {type === 'web' && <EnrollmentDashboardMock />}
      {type === 'mobile' && <FieldCheckInPhoneMock />}
    </div>
  );
}

type ServiceShowcase = (typeof serviceShowcases)[number];