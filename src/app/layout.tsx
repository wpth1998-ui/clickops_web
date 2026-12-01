import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-clickops',
  display: 'swap',
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://clickops.chat';

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'ClickOps — Automation, Web & Apps for Growing Businesses',
    template: '%s | ClickOps',
  },
  description:
    'ClickOps is an agency for business automation, web development, and app development. We work with growing, tech-aware mid-sized businesses.',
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
    url: siteUrl,
    siteName: 'ClickOps',
    title: 'ClickOps — Automation, Web & Apps for Growing Businesses',
    description:
      'Business automation, web development, and app development for growing, tech-aware mid-sized businesses.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ClickOps — Automation, Web & Apps for Growing Businesses',
    description:
      'Business automation, web development, and app development for growing, tech-aware mid-sized businesses.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={`h-full antialiased ${inter.variable}`}>
      <body className="min-h-full flex flex-col font-sans type-base text-theme-text">
        <a
          href="#main-content"
          className="sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-[#2e4a73] focus:text-white focus:rounded-full focus:w-auto focus:h-auto focus:overflow-visible focus:whitespace-normal"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}