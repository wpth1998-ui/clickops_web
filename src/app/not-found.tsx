import Link from 'next/link';
import { SiteFrame } from '@/components/layout/SiteFrame';
import { Container } from '@/components/ui/Container';
import { BOOK_HREF } from '@/data/site';

export default function NotFound() {
  return (
    <SiteFrame>
      <main id="main-content" className="flex flex-1 items-center bg-white py-28">
        <Container>
          <p className="type-eyebrow">404</p>
          <h1 className="type-section mt-3">This page is not on the site.</h1>
          <p className="type-lede mt-4 max-w-[36ch]">The address may have changed.</p>
          <div className="mt-8 flex flex-wrap gap-6 text-sm font-medium">
            <Link href="/" className="text-text-primary underline-offset-4 hover:underline">
              Home
            </Link>
            <Link href="/solutions/clinics" className="text-text-primary underline-offset-4 hover:underline">
              Clinics
            </Link>
            <Link href="/work/maths-for-you" className="text-text-primary underline-offset-4 hover:underline">
              Work
            </Link>
            <Link href={BOOK_HREF} className="text-text-primary underline-offset-4 hover:underline">
              Book a consultation
            </Link>
          </div>
        </Container>
      </main>
    </SiteFrame>
  );
}
