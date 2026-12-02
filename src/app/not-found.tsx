import Link from 'next/link';
import { Container } from '@/components/ui/Container';

export default function NotFound() {
  return (
    <main className="flex flex-1 items-center bg-white py-24">
      <Container>
        <p className="type-eyebrow">404</p>
        <h1 className="type-section mt-3">This page is not on the site.</h1>
        <p className="type-lede mt-4 max-w-[36ch]">The address may have changed. The work is still on the homepage.</p>
        <div className="mt-8 flex flex-wrap gap-6 text-sm font-medium">
          <Link href="/" className="text-text-primary underline-offset-4 hover:underline">
            Home
          </Link>
          <Link href="/#services" className="text-text-primary underline-offset-4 hover:underline">
            Services
          </Link>
          <Link href="/#contact" className="text-text-primary underline-offset-4 hover:underline">
            Book a consultation
          </Link>
        </div>
      </Container>
    </main>
  );
}
