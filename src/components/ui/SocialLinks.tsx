import { FACEBOOK_URL, LINKEDIN_URL } from '@/data/site';
import { cn } from '@/lib/utils';

type SocialLink = {
  label: string;
  href: string;
  icon: 'facebook' | 'linkedin';
  ariaLabel: string;
};

const links: SocialLink[] = [
  {
    label: 'Facebook',
    href: FACEBOOK_URL,
    icon: 'facebook',
    ariaLabel: 'ClickOps on Facebook (opens in a new tab)',
  },
  ...(LINKEDIN_URL.trim()
    ? [
        {
          label: 'LinkedIn',
          href: LINKEDIN_URL.trim(),
          icon: 'linkedin' as const,
          ariaLabel: 'Wai Phyo Lin on LinkedIn',
        },
      ]
    : []),
];

export function SocialLinks({ className }: { className?: string }) {
  if (links.length === 0) return null;

  return (
    <ul className={cn('flex items-center gap-1', className)}>
      {links.map((link) => (
        <li key={link.label}>
          <a
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={link.ariaLabel}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-text-secondary transition-colors duration-200 hover:bg-surface-secondary hover:text-text-primary"
          >
            {link.icon === 'facebook' ? <FacebookIcon /> : <LinkedInIcon />}
          </a>
        </li>
      ))}
    </ul>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" aria-hidden="true" fill="currentColor">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" aria-hidden="true" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}
