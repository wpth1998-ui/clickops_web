import Image from 'next/image';
import { Container } from '@/components/ui/Container';
import { CtaPair } from '@/components/ui/CtaPair';
import { SocialLinks } from '@/components/ui/SocialLinks';
import { home } from '@/data/home';

const facts = [
  { index: '01', label: 'Writing software since 2019' },
  { index: '02', label: 'Yangon, then Bangkok' },
  { index: '03', label: 'EduAutomate is our own product' },
] as const;

export function Founder() {
  return (
    <section id="founder" className="section-y bg-surface-secondary">
      <Container>
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="frame lg:col-span-5">
            <div className="p-7 sm:p-9">
              <Image
                src="/founder.webp"
                alt="Wai Phyo Lin, Founder of ClickOps"
                width={1600}
                height={1600}
                quality={90}
                sizes="(min-width: 1024px) min(800px, 42vw), 100vw"
                className="aspect-square h-auto w-full max-w-[800px] rounded-full border border-line object-cover object-[center_38%]"
              />
            </div>
            <p className="border-t border-line px-4 py-3 text-sm font-medium text-text-primary">
              Wai Phyo Lin · Founder
            </p>
          </div>
          <div className="lg:col-span-7 lg:pl-6">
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
            <ul className="frame mt-8">
              {facts.map((fact) => (
                <li key={fact.index} className="grid grid-cols-[3rem_1fr] items-baseline gap-4 border-b border-line px-5 py-4 last:border-b-0">
                  <span className="type-mono">{fact.index}</span>
                  <span className="text-sm font-medium text-text-primary">{fact.label}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <CtaPair />
              <SocialLinks />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
