import type { MetadataRoute } from 'next';
import { caseStudies } from '@/data/case-studies';
import { SITE_UPDATED, absoluteUrl } from '@/data/site';
import { solutionPages } from '@/data/solutions';

const lastModified = new Date(SITE_UPDATED);

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [
    {
      url: absoluteUrl('/'),
      lastModified,
      changeFrequency: 'monthly',
      priority: 1,
    },
    ...solutionPages.map((page) => ({
      url: absoluteUrl(page.href),
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    ...caseStudies.map((study) => ({
      url: absoluteUrl(study.href),
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
  ];

  return entries.filter((entry) => {
    try {
      const path = new URL(entry.url).pathname;
      return path !== '/demo' && !path.startsWith('/demo/');
    } catch {
      return true;
    }
  });
}
