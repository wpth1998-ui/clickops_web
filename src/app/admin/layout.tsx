import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Availability',
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: LayoutProps<'/admin'>) {
  return <div className="flex flex-1 flex-col bg-surface-secondary">{children}</div>;
}
