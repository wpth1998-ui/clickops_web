import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { SiteFrame } from '@/components/layout/SiteFrame';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { JsonLd } from '@/components/seo/JsonLd';
import { Container } from '@/components/ui/Container';
import { CtaPair } from '@/components/ui/CtaPair';
import { WorkflowFrame } from '@/components/ui/WorkflowFrame';
import { caseStudies, getCaseStudy } from '@/data/case-studies';
import { absoluteUrl, SITE_UPDATED } from '@/data/site';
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
      <main id="main-content" className="flex-1 min-w-0 overflow-x-clip bg-white pb-20 pt-32 lg:pb-28 lg:pt-40">
        <Container>
          <Breadcrumbs
            items={[
              { name: 'Home', href: '/' },
              { name: 'Work', href: '/#work' },
              { name: study.navLabel, href: study.href },
            ]}
          />
          <div className="mt-10 grid items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="type-eyebrow">Selected work</p>
              <h1 className="type-hero mt-3 max-w-[12em]">{study.title}</h1>
              <p className="type-lede mt-6 max-w-[42ch]">{study.outcome}</p>
              <CtaPair className="mt-8" />
            </div>
            <WorkflowFrame
              className="lg:col-span-5"
              label="The note"
              rows={[
                { index: '01', title: 'The old process', note: study.problem },
                { index: '02', title: 'What we built', note: study.solution },
                { index: '03', title: 'Outcome', note: study.outcome },
              ]}
            />
          </div>

          <div className="mt-16 grid gap-12 lg:grid-cols-2">
            <div>
              <p className="type-eyebrow">Also</p>
              <ul className="mt-4">
                {others.map((item) => (
                  <li key={item.href} className="rule">
                    <Link href={item.href} className="block py-4 font-semibold tracking-[-0.02em] text-text-primary">
                      {item.navLabel}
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
