import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { SiteFrame } from '@/components/layout/SiteFrame';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { JsonLd } from '@/components/seo/JsonLd';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { caseStudies, getCaseStudy } from '@/data/case-studies';
import { absoluteUrl, BOOK_HREF, SITE_UPDATED } from '@/data/site';
import { solutionPages } from '@/data/solutions';

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return {};

  return {
    title: study.seoTitle,
    description: study.seoDescription,
    alternates: { canonical: study.href },
    openGraph: {
      title: study.seoTitle,
      description: study.seoDescription,
      url: study.href,
    },
    twitter: {
      title: study.seoTitle,
      description: study.seoDescription,
    },
  };
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  const others = caseStudies.filter((item) => item.href !== study.href);
  const pageUrl = absoluteUrl(study.href);
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': ['Article', 'CreativeWork'],
    headline: `${study.client} — ${study.title}`,
    name: study.client,
    description: study.seoDescription,
    image: absoluteUrl(study.screenshot),
    url: pageUrl,
    mainEntityOfPage: pageUrl,
    author: { '@type': 'Organization', name: 'ClickOps', url: absoluteUrl('/') },
    publisher: { '@type': 'Organization', name: 'ClickOps', url: absoluteUrl('/') },
    datePublished: SITE_UPDATED,
    dateModified: SITE_UPDATED,
  };

  return (
    <SiteFrame>
      <JsonLd data={jsonLd} />
      <main id="main-content" className="flex-1 min-w-0 overflow-x-clip bg-white pb-20 pt-28 lg:pb-28 lg:pt-32">
        <Container>
          <Breadcrumbs
            items={[
              { name: 'Home', href: '/' },
              { name: 'Work', href: '/#work' },
              { name: study.client, href: study.href },
            ]}
          />
          <p className="type-eyebrow mt-10">Work</p>
          <h1 className="type-hero mt-3 max-w-[16em]">{study.client}</h1>
          <p className="type-lede mt-6 max-w-[42ch]">{study.title}</p>

          <div className="mt-14 grid max-w-[40rem] gap-10">
            <section>
              <h2 className="text-lg font-semibold tracking-[-0.02em] text-text-primary">The old process</h2>
              <p className="type-body mt-3">{study.problem}</p>
            </section>
            <section>
              <h2 className="text-lg font-semibold tracking-[-0.02em] text-text-primary">What we built</h2>
              <p className="type-body mt-3">{study.solution}</p>
            </section>
          </div>

          <Image
            src={study.screenshot}
            alt={study.screenshotAlt}
            width={1600}
            height={854}
            priority
            sizes="(min-width: 1024px) 960px, 100vw"
            className="mt-12 h-auto w-full border border-[rgba(20,33,61,0.12)]"
          />

          <section className="mt-12 max-w-[40rem]">
            <h2 className="text-lg font-semibold tracking-[-0.02em] text-text-primary">Outcome</h2>
            <p className="type-body mt-3">{study.outcome}</p>
          </section>

          <div className="mt-10">
            <Button href={BOOK_HREF}>Book a consultation</Button>
          </div>

          <div className="mt-16 grid gap-12 lg:grid-cols-2">
            <div>
              <p className="type-eyebrow">Also</p>
              <ul className="mt-4">
                {others.map((item) => (
                  <li key={item.href} className="rule">
                    <Link href={item.href} className="block py-4 font-semibold tracking-[-0.02em] text-text-primary">
                      {item.client}
                    </Link>
                  </li>
                ))}
                {study.relatedSolution ? (
                  <li className="rule">
                    <Link
                      href={study.relatedSolution.href}
                      className="block py-4 text-text-primary"
                    >
                      <span className="font-semibold tracking-[-0.02em]">{study.relatedSolution.label}</span>
                      <span className="type-body mt-1 block">{study.relatedSolution.note}</span>
                    </Link>
                  </li>
                ) : null}
              </ul>
              <div className="rule" />
            </div>
            <div>
              <p className="type-eyebrow">Solutions</p>
              <ul className="mt-4">
                {solutionPages.map((page) => (
                  <li key={page.href} className="rule">
                    <Link href={page.href} className="block py-4 font-semibold tracking-[-0.02em] text-text-primary">
                      {page.title}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="rule" />
            </div>
          </div>
        </Container>
      </main>
    </SiteFrame>
  );
}
