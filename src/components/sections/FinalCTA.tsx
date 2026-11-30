'use client';

import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { ArrowRight } from 'lucide-react';

export function FinalCTA() {
  return (
    <section className="overflow-x-clip border-t border-border bg-footer-bg py-16 sm:py-24 lg:py-32">
      <Container className="text-center">
        <ScrollReveal y={20}>
          <h2 className="text-section-heading text-text-primary mx-auto mb-6 max-w-2xl text-balance sm:mb-8">
            Ready to scope a solution for your business?
          </h2>
          <Button
            variant="primary"
            size="lg"
            href="#contact"
            className="w-full max-w-sm justify-center sm:w-auto sm:max-w-none"
          >
            Book a discovery call
            <ArrowRight className="h-4 w-4" />
          </Button>
        </ScrollReveal>
      </Container>
    </section>
  );
}