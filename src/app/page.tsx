import type { Metadata } from 'next';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Hero } from '@/components/sections/Hero';
import { Proof } from '@/components/sections/Proof';
import { Services } from '@/components/sections/Services';
import { Solutions } from '@/components/sections/Solutions';
import { CaseStudies } from '@/components/sections/CaseStudies';
import { Process } from '@/components/sections/Process';
import { Founder } from '@/components/sections/Founder';
import { Product } from '@/components/sections/Product';
import { Contact } from '@/components/sections/Contact';
import { ScrollProgress } from '@/components/ui/ScrollProgress';
import { home } from '@/data/home';
import { CONTACT_EMAIL, FACEBOOK_URL, LINKEDIN_URL } from '@/data/site';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://clickops.chat';

export const metadata: Metadata = {
  title: home.seo.title,
  description: home.seo.description,
  alternates: { canonical: '/' },
  openGraph: {
    title: home.seo.title,
    description: home.seo.description,
    url: '/',
  },
};

export default function Home() {
  const sameAs = [FACEBOOK_URL, LINKEDIN_URL.trim()].filter(Boolean);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        name: 'ClickOps',
        url: siteUrl,
        email: CONTACT_EMAIL,
        sameAs,
      },
      {
        '@type': 'WebSite',
        name: 'ClickOps',
        url: siteUrl,
      },
      {
        '@type': 'ProfessionalService',
        name: 'ClickOps',
        url: siteUrl,
        email: CONTACT_EMAIL,
        description: home.seo.description,
        areaServed: ['Thailand', 'Myanmar'],
        knowsAbout: [
          'Business automation',
          'Websites',
          'Apps',
          'Real estate agencies',
          'Schools',
          'Clinics',
          'Shops',
        ],
        knowsLanguage: ['en', 'my'],
      },
      {
        '@type': 'Person',
        name: 'Wai Phyo Lin',
        jobTitle: 'Founder',
        url: siteUrl,
        worksFor: { '@type': 'Organization', name: 'ClickOps' },
        homeLocation: 'Bangkok',
        sameAs,
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ScrollProgress />
      <Navbar />
      <main id="main-content" className="flex-1 min-w-0 overflow-x-clip">
        <Hero />
        <Proof />
        <Services />
        <Solutions />
        <CaseStudies />
        <Process />
        <Founder />
        <Product />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
