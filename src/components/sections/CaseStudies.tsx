'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowRight, Bot } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { WindowChrome } from '@/components/ui/WindowChrome';
import { EnrollmentDashboardMock } from '@/components/ui/showcase-mocks';
import { caseStudies } from '@/data/case-studies';
import { cn } from '@/lib/utils';

export function CaseStudies() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section
      id="case-studies"
      className="overflow-x-clip bg-surface-secondary py-16 sm:py-24 lg:py-36"
      ref={ref}
    >
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <SectionHeading
            eyebrow="RECENT CASE STUDIES"
            title="From Manual Chaos to Streamlined Operations"
            description="Real transformations for Myanmar businesses — measurable results, not promises."
          />
        </motion.div>

        <div className="mt-10 space-y-12 sm:mt-16 sm:space-y-20">
          {caseStudies.map((study, index) => (
            <motion.div
              key={study.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.15 + 0.2 }}
            >
              <CaseStudyCard study={study} index={index} />
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}

function CaseStudyCard({
  study,
  index,
}: {
  study: (typeof caseStudies)[0];
  index: number;
}) {
  const isEven = index % 2 === 0;

  return (
    <div className="grid min-w-0 items-center gap-8 sm:gap-10 lg:grid-cols-2 lg:gap-16">
      {/* Content side */}
      <div className={cn('min-w-0', !isEven && 'lg:order-2')}>
        <span className="text-eyebrow text-brand-blue mb-4 block">
          {study.category}
        </span>
        <h3 className="text-card-heading text-text-primary mb-8">
          {study.title}
        </h3>

        {/* Before/After comparison */}
        <div className="grid sm:grid-cols-2 gap-6 mb-8">
          {/* Before */}
          <div className="bg-surface-secondary rounded-xl p-5 border border-border">
            <p className="text-xs font-semibold text-text-secondary uppercase tracking-wider mb-3">
              Before
            </p>
            <ul className="space-y-2.5">
              {study.before.map((item) => (
                <li
                  key={item.text}
                  className="flex items-start gap-2 text-sm text-text-secondary"
                >
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-text-secondary mt-1.5 shrink-0" />
                  {item.text}
                </li>
              ))}
            </ul>
          </div>

          {/* After */}
          <div className="bg-brand-blue-light rounded-xl p-5 border border-brand-blue/10">
            <p className="text-xs font-semibold text-brand-blue uppercase tracking-wider mb-3">
              After
            </p>
            <ul className="space-y-2.5">
              {study.after.map((item) => (
                <li
                  key={item.text}
                  className="flex items-start gap-2 text-sm text-text-primary"
                >
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-brand-blue mt-1.5 shrink-0" />
                  {item.text}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* CTAs */}
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-blue hover:underline underline-offset-4"
          >
            {study.primaryCta}
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
          <span className="hidden text-border sm:inline" aria-hidden>
            |
          </span>
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-text-secondary hover:text-text-primary transition-colors"
          >
            {study.secondaryCta}
          </a>
        </div>
      </div>

      {/* Product mockup side */}
      <div className={cn('min-w-0', !isEven && 'lg:order-1')}>
        <CaseStudyMockup index={index} />
      </div>
    </div>
  );
}

function CaseStudyMockup({ index }: { index: number }) {
  if (index === 0) {
    return (
      <motion.div className="interactive-lift">
        <EnrollmentDashboardMock />
      </motion.div>
    );
  }

  return (
    <motion.div className="interactive-lift">
      <WindowChrome title="Sale Pilot — Messenger + CRM">
        <div className="space-y-3 bg-surface p-4 sm:p-5">
          <div className="space-y-2.5">
            <div className="flex justify-end">
              <div className="max-w-[75%] rounded-2xl rounded-br-md bg-[#0084FF] px-3 py-2">
                <p className="text-xs text-white">ဈေးနှုန်းသိချင်ပါတယ်</p>
              </div>
            </div>
            <div className="flex gap-2">
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-border bg-surface-secondary">
                <Bot className="h-3.5 w-3.5 text-brand-blue" />
              </div>
              <div className="max-w-[85%] rounded-2xl rounded-bl-md bg-[#f0f2f5] px-3 py-2">
                <p className="text-xs text-text-primary leading-snug">
                  Product (3) ခုအတွက် ဈေးနှုန်းတွေ ပြပေးပါမယ်။ ဖုန်းနံပါတ် ထားပေးရင် sales team က
                  ဆက်သွယ်ပါမယ်။
                </p>
              </div>
            </div>
          </div>
          <div className="rounded-lg border border-brand-blue/15 bg-brand-blue-light p-3">
            <p className="text-xs font-medium text-brand-blue">Lead auto-captured</p>
            <p className="mt-0.5 text-[11px] text-text-secondary">
              CRM · Product interest: Category A · Source: Messenger
            </p>
          </div>
          <p className="text-center text-[10px] italic text-text-tertiary">
            Sample conversation — illustration only
          </p>
        </div>
      </WindowChrome>
    </motion.div>
  );
}
