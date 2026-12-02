import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { home } from '@/data/home';
import { product } from '@/data/product';

export function Product() {
  return (
    <section id="product" className="bg-white">
      <Container>
        <div className="rule grid items-center gap-10 py-16 lg:grid-cols-12 lg:gap-12 lg:py-24">
          <div className="lg:col-span-5">
            <p className="type-eyebrow">{home.productIntro.eyebrow}</p>
            <h2 className="type-section mt-3">{home.productIntro.title}</h2>
            <p className="type-lede mt-4 max-w-[42ch]">{home.productIntro.lede}</p>
            <a
              href={product.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-8 inline-flex items-center gap-2 text-sm font-medium text-text-primary"
            >
              {home.productIntro.cta}
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transform-none" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
          <div className="lg:col-span-7 lg:-mr-[8vw]">
            <Image
              src={product.screenshot}
              alt={product.screenshotAlt}
              width={product.screenshotWidth}
              height={product.screenshotHeight}
              sizes="(min-width: 1024px) 68vw, 100vw"
              className="h-auto w-full border border-[rgba(20,33,61,0.12)]"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
