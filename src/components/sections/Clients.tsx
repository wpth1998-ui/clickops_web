import Image from 'next/image';
import { Container } from '@/components/ui/Container';

const clients = [
  {
    name: 'Maths For You',
    src: '/clients/maths-for-you.png',
    width: 258,
    height: 227,
  },
  {
    name: 'December Guitar Store',
    src: '/clients/december-guitar.png',
    width: 750,
    height: 750,
  },
  {
    name: 'Light Computer',
    src: '/clients/light-computer.jpg',
    width: 900,
    height: 600,
  },
] as const;

export function Clients() {
  return (
    <section className="bg-white" aria-label="Clients we've worked with">
      <Container>
        <div className="border-y border-line py-8 lg:py-10">
          <p className="type-eyebrow">Clients we&apos;ve worked with</p>
          <ul className="mt-6 grid grid-cols-1 sm:grid-cols-3">
            {clients.map((client, index) => (
              <li
                key={client.name}
                className={`client-logo flex h-24 items-center justify-center px-6 ${
                  index > 0 ? 'border-t border-line sm:border-t-0 sm:border-l' : ''
                }`}
              >
                <Image
                  src={client.src}
                  alt={`${client.name} logo`}
                  width={client.width}
                  height={client.height}
                  sizes="(min-width: 640px) 180px, 70vw"
                  className="h-12 w-auto max-w-[11rem] object-contain"
                />
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
