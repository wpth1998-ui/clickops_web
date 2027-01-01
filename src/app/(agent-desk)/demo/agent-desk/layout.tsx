import { Geist, Geist_Mono, Noto_Sans_Myanmar } from 'next/font/google';
import { DeskFrame } from '@/demo/agent-desk/frame';
import { DeskProvider } from '@/demo/agent-desk/store';
import { demoLayoutMeta } from '@/demo/agent-desk/meta';
import './desk.css';

const sans = Geist({
  subsets: ['latin'],
  variable: '--font-desk-ui',
  display: 'swap',
});

const mono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-desk-mono',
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
    <div className={`${sans.variable} ${mono.variable} ${myanmar.variable} flex flex-1 flex-col`}>
      <DeskProvider>
        <DeskFrame>{children}</DeskFrame>
      </DeskProvider>
    </div>
  );
}
