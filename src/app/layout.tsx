import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { SITE_URL } from '@/data/site';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-clickops',
  display: 'swap',
});

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'ClickOps — Automation, Web & Apps for Growing Businesses',
    template: '%s | ClickOps',
  },
  description:
    'ClickOps builds automation, websites and apps for growing businesses, including real estate agencies, schools, clinics and shops.',
  keywords: [
    'ClickOps',
    'business automation',
    'web development',
    'app development',
    'AI automation',
    'workflow automation',
  ],
  authors: [{ name: 'ClickOps' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    siteName: 'ClickOps',
    title: 'ClickOps — Automation, Web & Apps for Growing Businesses',
    description:
      'Automation, websites and apps for growing businesses, including real estate agencies, schools, clinics and shops.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ClickOps — Automation, Web & Apps for Growing Businesses',
    description:
      'Automation, websites and apps for growing businesses, including real estate agencies, schools, clinics and shops.',
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: 'XfAiKMs2ho8H1N2hzOAsnpC1qK_QKN8-1B6ObwETQXM',
  },
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={`h-full antialiased ${inter.variable}`}>
      <body className="min-h-full flex flex-col font-sans type-base text-theme-text">
        <a
          href="#main-content"
          className="sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-cta focus:text-white focus:rounded-full focus:w-auto focus:h-auto focus:overflow-visible focus:whitespace-normal"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}