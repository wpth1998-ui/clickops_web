import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { SiteFrame } from '@/components/layout/SiteFrame';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { Container } from '@/components/ui/Container';
import { CtaPair } from '@/components/ui/CtaPair';
import { getSolutionPage, solutionPages } from '@/data/solutions';

export function generateStaticParams() {
  return solutionPages.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = getSolutionPage(slug);
  if (!page) return {};

  return {
    title: page.seo.title,
    description: page.seo.description,
    alternates: { canonical: page.href },
    openGraph: {
      title: page.seo.title,
      description: page.seo.description,
      url: page.href,
    },
    twitter: {
      title: page.seo.title,
      description: page.seo.description,
    },
  };
}

export default async function SolutionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = getSolutionPage(slug);
  if (!page) notFound();

  const others = solutionPages.filter((item) => item.href !== page.href);

  return (
    <SiteFrame>
      <main id="main-content" className="flex-1 min-w-0 overflow-x-clip bg-white pb-20 pt-32 lg:pb-28 lg:pt-40">
        <Container>
          <Breadcrumbs
            items={[
              { name: 'Home', href: '/' },
              { name: 'Solutions', href: '/#solutions' },
              { name: page.title, href: page.href },
            ]}
          />
          <div className="mt-10 grid items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="type-eyebrow">Solutions · {page.index}</p>
              <h1 className="type-hero mt-3 max-w-[12em]">{page.h1}</h1>
              <p className="type-lede mt-6 max-w-[42ch]">{page.description}</p>
              <div className="mt-10 space-y-8">
                <section>
                  <h2 className="text-lg font-semibold tracking-[-0.02em] text-text-primary">The problem</h2>
                  <p className="type-body mt-3">{page.problem}</p>
                </section>
                <section>
                  <h2 className="text-lg font-semibold tracking-[-0.02em] text-text-primary">What we build</h2>
                  <p className="type-body mt-3">{page.build}</p>
                </section>
                <section>
                  <h2 className="text-lg font-semibold tracking-[-0.02em] text-text-primary">
                    How it works with Messenger
                  </h2>
                  <p className="type-body mt-3">{page.messenger}</p>
                </section>
              </div>
              <CtaPair className="mt-10" />
            </div>
            <aside className="frame p-1 lg:col-span-4 lg:col-start-9 lg:mt-16">
              <p className="type-mono border-b border-line px-5 py-3">On this page</p>
              <ol>
                {['The problem', 'What we build', 'Messenger'].map((item, index) => (
                  <li key={item} className="grid grid-cols-[2.5rem_1fr] gap-3 border-b border-line px-5 py-4 last:border-b-0">
                    <span className="type-mono">0{index + 1}</span>
                    <span className="text-sm font-semibold tracking-[-0.02em] text-text-primary">{item}</span>
                  </li>
                ))}
              </ol>
            </aside>
          </div>

          {page.relatedWork ? (
            <div className="rule mt-16 max-w-[40rem] pt-8">
              <p className="type-eyebrow">Published work</p>
              <p className="type-body mt-3">{page.relatedWork.note}</p>
              <Link
                href={page.relatedWork.href}
                className="mt-4 inline-block text-sm font-medium text-text-primary underline-offset-4 hover:underline"
              >
                {page.relatedWork.label}
              </Link>
            </div>
          ) : null}

          <div className="mt-16">
            <p className="type-eyebrow">Other solutions</p>
            <ul className="mt-4">
              {others.map((item) => (
                <li key={item.href} className="rule">
                  <Link
                    href={item.href}
                    className="flex items-baseline justify-between gap-6 py-4 text-text-primary"
                  >
                    <span className="font-semibold tracking-[-0.02em]">{item.title}</span>
                    <span className="type-mono">{item.index}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="rule" />
          </div>
        </Container>
      </main>
    </SiteFrame>
  );
}
