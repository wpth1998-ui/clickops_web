import Image from 'next/image';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { home } from '@/data/home';

export function Hero() {
  return (
    <section id="top" className="bg-white pb-16 pt-24 lg:pb-28 lg:pt-32">
      <Container>
        <div className="grid items-end gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <h1 className="type-hero">{home.hero.headline}</h1>
            <p className="type-lede mt-6 max-w-[38ch]">{home.hero.lede}</p>
            <div className="mt-8">
              <Button href="#contact">{home.hero.cta}</Button>
            </div>
          </div>
          <div className="relative lg:col-span-7">
            <div className="lg:-mr-[10vw]">
              <Image
                src="/work/maths-for-you.webp"
                alt="Maths For You dashboard for courses, FAQs and leads"
                width={1600}
                height={854}
                priority
                sizes="(min-width: 1024px) 70vw, 100vw"
                className="h-auto w-full border border-[rgba(20,33,61,0.12)]"
              />
            </div>
            <div className="mt-4 ml-8 w-[78%] border border-[rgba(20,33,61,0.12)] bg-white sm:absolute sm:bottom-8 sm:left-0 sm:mt-0 sm:ml-0 sm:w-[46%]">
              <Image
                src="/work/light-computer.webp"
                alt="Light Computer dashboard for inquiries and the assistant"
                width={1600}
                height={854}
                sizes="(min-width: 1024px) 32vw, 80vw"
                className="h-auto w-full"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
