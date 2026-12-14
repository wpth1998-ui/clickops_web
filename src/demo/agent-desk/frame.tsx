'use client';

import { useDeskState } from './store';

export function DeskFrame({ children }: { children: React.ReactNode }) {
  const { lang } = useDeskState();
  return (
    <div className="agent-desk" lang={lang === 'my' ? 'my' : 'en'}>
      {children}
    </div>
  );
}
