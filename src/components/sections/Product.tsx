import { ArrowRight } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { home } from '@/data/home';
import { product } from '@/data/product';

export function Product() {
  return (
    <section id="product" className="bg-white">
      <Container>
        <div className="rule grid gap-8 py-16 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-8">
            <p className="type-eyebrow">{home.productIntro.eyebrow}</p>
            <h2 className="type-section mt-3">{home.productIntro.title}</h2>
            <p className="type-lede mt-4 max-w-[46ch]">{home.productIntro.lede}</p>
          </div>
          <div className="lg:col-span-4 lg:pt-16">
            <a
              href={product.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 text-sm font-medium text-text-primary"
            >
              {home.productIntro.cta}
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transform-none" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
