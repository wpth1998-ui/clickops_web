import Image from 'next/image';
import { Container } from '@/components/ui/Container';

const clients = [
  {
    name: 'Maths For You',
    src: '/clients/maths-for-you.png',
    width: 258,
    height: 227,
    logoClass: 'h-9 w-auto sm:h-12',
  },
  {
    name: 'December Guitar Store',
    src: '/clients/december-guitar.png',
    width: 750,
    height: 750,
    logoClass: 'h-[2.125rem] w-[2.125rem] sm:h-11 sm:w-11',
  },
  {
    name: 'Light Computer',
    src: '/clients/light-computer.jpg',
    width: 900,
    height: 600,
    logoClass: 'h-[3.25rem] w-auto sm:h-[4.25rem]',
  },
] as const;

export function Clients() {
  return (
    <section className="bg-white" aria-label="Clients we've worked with">
      <Container>
        <div className="flex flex-col items-center gap-2.5 py-3 sm:flex-row sm:items-center sm:justify-start sm:gap-8 sm:py-3">
          <p className="type-eyebrow shrink-0">Clients we&apos;ve worked with</p>
          <ul className="flex items-center justify-center gap-6 sm:gap-10">
            {clients.map((client) => (
              <li key={client.name} className="flex items-center justify-center">
                <Image
                  src={client.src}
                  alt={`${client.name} logo`}
                  width={client.width}
                  height={client.height}
                  sizes="(min-width: 640px) 120px, 90px"
                  className={`client-logo object-contain ${client.logoClass}`}
                />
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
