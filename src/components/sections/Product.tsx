import { ArrowRight, Check } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { Reveal } from '@/components/ui/Reveal';
import { product } from '@/data/product';

export function Product() {
  return (
    <section id="product" className="section-y bg-white">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <p className="type-eyebrow">Our product</p>
            <h2 className="type-section mt-3">{product.name}</h2>
            <p className="type-lede mt-4">{product.description}</p>
            <ul className="mt-6 space-y-3">
              {product.benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-2 text-sm text-text-secondary">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue" strokeWidth={1.5} aria-hidden />
                  {benefit}
                </li>
              ))}
            </ul>
            <Button
              href={product.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-8"
            >
              Visit EduAutomate
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transform-none" />
              <span className="sr-only"> (opens in a new tab)</span>
            </Button>
          </Reveal>

          <Reveal delay={80}>
            <div className="surface-s2 overflow-hidden">
              <div className="flex h-8 items-center justify-between border-b border-[rgba(20,33,61,0.08)] px-3">
                <span className="type-mono">EduAutomate</span>
                <span className="type-mono">Illustrative</span>
              </div>
              <div className="grid grid-cols-[6.5rem_minmax(0,1fr)]" aria-hidden="true">
                <ul className="space-y-1 border-r border-[rgba(20,33,61,0.08)] bg-surface-secondary p-2 text-[11px] text-text-secondary">
                  <li className="rounded bg-white px-2 py-1 font-medium text-text-primary">Students</li>
                  <li className="px-2 py-1">Courses</li>
                  <li className="px-2 py-1">Payments</li>
                </ul>
                <div className="p-3">
                  {[
                    ['Student A', 'Paid'],
                    ['Student B', 'Owes'],
                    ['Student C', 'Paid'],
                  ].map(([name, status]) => (
                    <div
                      key={name}
                      className="flex items-center justify-between border-b border-[rgba(20,33,61,0.06)] py-2 text-xs last:border-0"
                    >
                      <span className="text-text-primary">{name}</span>
                      <span className="rounded-md bg-surface-secondary px-2 py-0.5 text-[10px] font-medium">{status}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <p className="sr-only">
              Illustration of a school dashboard with students and payment status. Sample layout only.
            </p>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
