import type { Metadata } from 'next';

const robots: Metadata['robots'] = {
  index: false,
  follow: false,
  googleBot: { index: false, follow: false, noimageindex: true },
};

export const demoLayoutMeta: Metadata = {
  title: { absolute: 'Myanmar Agent Desk' },
  description: 'Sample desk for Myanmar real estate agents in Bangkok. Mock data only.',
  keywords: ['Myanmar Agent Desk'],
  robots,
  openGraph: {
    title: 'Myanmar Agent Desk',
    description: 'Sample desk for Myanmar real estate agents in Bangkok. Mock data only.',
  },
  twitter: {
    card: 'summary',
    title: 'Myanmar Agent Desk',
    description: 'Sample desk for Myanmar real estate agents in Bangkok. Mock data only.',
  },
};

export function demoMeta(title: string): Metadata {
  const full = title === 'Myanmar Agent Desk' ? title : `${title} · Myanmar Agent Desk`;
  return {
    title: { absolute: full },
    robots,
  };
}
