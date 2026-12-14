import { Cormorant_Garamond, Noto_Sans_Myanmar, Outfit } from 'next/font/google';
import { DeskFrame } from '@/demo/agent-desk/frame';
import { DeskProvider } from '@/demo/agent-desk/store';
import { demoLayoutMeta } from '@/demo/agent-desk/meta';
import './desk.css';

const display = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['500', '600'],
  variable: '--font-desk-display',
  display: 'swap',
});

const ui = Outfit({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-desk-ui',
  display: 'swap',
});

const myanmar = Noto_Sans_Myanmar({
  subsets: ['myanmar'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-desk-my',
  display: 'swap',
});

export const metadata = demoLayoutMeta;

export default function AgentDeskLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${display.variable} ${ui.variable} ${myanmar.variable} flex flex-1 flex-col`}>
      <DeskProvider>
        <DeskFrame>{children}</DeskFrame>
      </DeskProvider>
    </div>
  );
}
