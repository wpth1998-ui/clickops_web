import Image from 'next/image';
import { ArrowRight, Globe, MapPin, MessageCircle } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { Reveal } from '@/components/ui/Reveal';
import { SocialLinks } from '@/components/ui/SocialLinks';

const facts = [
  { icon: MapPin, text: 'Based in Bangkok' },
  { icon: Globe, text: 'Works in Myanmar and English' },
  { icon: MessageCircle, text: 'A direct line with the founder on every project' },
] as const;

export function Founder() {
  return (
    <section id="founder" className="section-y bg-surface-secondary">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-4">
            <div className="relative mx-auto w-full max-w-[320px] lg:mx-0">
              <div
                className="absolute left-3 top-3 h-full w-full rounded-2xl border border-[rgba(20,33,61,0.16)]"
                aria-hidden="true"
              />
              <Image
                src="/founder.png"
                alt="Wai Phyo Lin, Founder of ClickOps"
                width={400}
                height={400}
                quality={90}
                sizes="320px"
                className="relative aspect-[4/5] w-full rounded-2xl object-cover object-[center_22%]"
              />
            </div>
          </Reveal>

          <Reveal delay={80} className="lg:col-span-8">
            <p className="type-eyebrow">Founder</p>
            <h2 className="type-section mt-3">Wai Phyo Lin</h2>
            <p className="mt-2 text-sm font-medium text-text-secondary">Founder, ClickOps</p>
            <div className="type-lede mt-5 max-w-xl space-y-3">
              <p>
                We build the systems a team actually runs: automation, websites, and focused apps.
                Wai has been a developer since 2019, starting in Yangon.
              </p>
              <p>
                Based in Bangkok since 2024. Founder of ClickOps and of EduAutomate, the school
                management product.
              </p>
            </div>
            <ul className="mt-6 space-y-3">
              {facts.map((fact) => {
                const Icon = fact.icon;
                return (
                  <li key={fact.text} className="flex items-center gap-3 text-sm text-text-primary">
                    <span className="icon-tile">
                      <Icon className="h-[18px] w-[18px]" strokeWidth={1.5} aria-hidden />
                    </span>
                    {fact.text}
                  </li>
                );
              })}
            </ul>
            <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <Button href="#contact" className="group">
                Book a consultation
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transform-none" />
              </Button>
              <SocialLinks />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
