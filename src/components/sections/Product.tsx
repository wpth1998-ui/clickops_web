import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { Reveal } from '@/components/ui/Reveal';
import { product } from '@/data/product';

export function Product() {
  return (
    <section id="product" className="border-t border-border bg-white py-16 sm:py-20 lg:py-24">
      <Container>
        <Reveal>
          <div className="max-w-[34rem]">
            <p className="type-kicker">Product</p>
            <h2 className="type-section mt-3">{product.name}</h2>
            <p className="type-lede mt-3">{product.description}</p>
          </div>
          <Button
            href={product.href}
            target="_blank"
            rel="noopener noreferrer"
            variant="secondary"
            className="mt-8"
          >
            Visit EduAutomate
            <span className="sr-only"> (opens in a new tab)</span>
          </Button>
        </Reveal>

        <ol className="mt-10 grid list-none gap-8 p-0 sm:mt-12 lg:mt-14 lg:grid-cols-3 lg:gap-10">
          {product.benefits.map((benefit, index) => (
            <Reveal
              as="li"
              key={benefit}
              delay={index * 70}
              className="min-w-0 border-t border-border pt-5"
            >
              <p className="type-kicker">{String(index + 1).padStart(2, '0')}</p>
              <p className="type-body mt-2">{benefit}</p>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}
