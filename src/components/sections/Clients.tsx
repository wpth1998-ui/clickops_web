import Image from 'next/image';
import { Container } from '@/components/ui/Container';

const clients = [
  {
    name: 'Maths For You',
    src: '/clients/maths-for-you.png',
    width: 258,
    height: 227,
    logoClass: 'h-12 w-auto sm:h-[4.5rem]',
  },
  {
    name: 'December Guitar Store',
    src: '/clients/december-guitar.png',
    width: 750,
    height: 750,
    logoClass: 'h-11 w-11 sm:h-16 sm:w-16',
  },
  {
    name: 'Light Computer',
    src: '/clients/light-computer.jpg',
    width: 900,
    height: 600,
    logoClass: 'h-[4.75rem] w-auto sm:h-24',
  },
] as const;

export function Clients() {
  return (
    <section className="bg-surface-secondary" aria-label="Clients we've worked with">
      <Container>
        <div className="border-b border-line py-6 lg:py-8">
          <p className="type-eyebrow">Clients we&apos;ve worked with</p>
          <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
            {clients.map((client) => (
              <li key={client.name} className="client-card frame card-lift flex flex-col items-center px-4 py-4 sm:px-5 sm:py-5">
                <div className="flex h-[4.75rem] items-center justify-center sm:h-24">
                  <Image
                    src={client.src}
                    alt={`${client.name} logo`}
                    width={client.width}
                    height={client.height}
                    sizes="(min-width: 640px) 200px, 240px"
                    className={`client-logo object-contain ${client.logoClass}`}
                  />
                </div>
                <p className="mt-2 text-center text-xs font-medium leading-snug text-balance text-text-secondary">
                  {client.name}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
