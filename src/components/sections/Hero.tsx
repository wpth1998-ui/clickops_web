import Image from 'next/image';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { home } from '@/data/home';
import { BOOK_HREF } from '@/data/site';

export function Hero() {
  return (
    <section id="top" className="bg-white pb-20 pt-32 lg:pb-28 lg:pt-40">
      <Container>
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <h1 className="type-hero max-w-[18em]">{home.hero.headline}</h1>
            <p className="type-lede mt-6 max-w-[38ch]">{home.hero.lede}</p>
            <div className="mt-8">
              <Button href={BOOK_HREF}>{home.hero.cta}</Button>
            </div>
          </div>
          <div className="relative lg:col-span-6 lg:pt-2">
            <Image
              src="/work/maths-for-you.webp"
              alt="Maths For You dashboard for courses, FAQs and leads"
              width={1600}
              height={854}
              priority
              sizes="(min-width: 1024px) 46vw, 100vw"
              className="h-auto w-full border border-[rgba(20,33,61,0.12)]"
            />
            <div className="relative z-10 mt-4 ml-6 w-[72%] border border-[rgba(20,33,61,0.12)] bg-white sm:ml-10 sm:w-[62%]">
              <Image
                src="/work/light-computer.webp"
                alt="Light Computer dashboard for inquiries and the assistant"
                width={1600}
                height={854}
                sizes="(min-width: 1024px) 26vw, 62vw"
                className="h-auto w-full"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
