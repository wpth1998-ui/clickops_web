import Image from 'next/image';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { SocialLinks } from '@/components/ui/SocialLinks';
import { home } from '@/data/home';

export function Founder() {
  return (
    <section id="founder" className="section-y bg-surface-secondary">
      <Container>
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4 lg:mt-6">
            <Image
              src="/founder.png"
              alt="Wai Phyo Lin, Founder of ClickOps"
              width={400}
              height={400}
              quality={90}
              sizes="320px"
              className="aspect-[4/5] w-full max-w-[320px] object-cover object-[center_18%]"
            />
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <p className="type-eyebrow">{home.founderIntro.eyebrow}</p>
            <h2 className="type-section mt-3">Wai Phyo Lin</h2>
            <p className="mt-2 text-sm text-text-secondary">{home.founderIntro.role}</p>
            <div className="mt-6 max-w-[46ch] space-y-4">
              {home.founderIntro.paragraphs.map((paragraph) => (
                <p key={paragraph} className="type-lede">
                  {paragraph}
                </p>
              ))}
            </div>
            <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <Button href="#contact">Book a consultation</Button>
              <SocialLinks />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
