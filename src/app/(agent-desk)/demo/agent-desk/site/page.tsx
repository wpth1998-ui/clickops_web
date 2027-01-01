import { Cormorant_Garamond, Noto_Serif_Myanmar } from 'next/font/google';
import { demoMeta } from '@/demo/agent-desk/meta';
import { PublicSite } from '@/demo/agent-desk/screens/public-site';
import './site.css';

const display = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-lux-serif',
  display: 'swap',
});

const displayMy = Noto_Serif_Myanmar({
  subsets: ['myanmar'],
  weight: ['500', '600', '700'],
  variable: '--font-lux-serif-my',
  display: 'swap',
});

export const metadata = demoMeta('Public listings');

export default function Page() {
  return <PublicSite fontClass={`${display.variable} ${displayMy.variable}`} />;
}
