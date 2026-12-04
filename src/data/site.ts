/** Public contact details. */
export const CONTACT_EMAIL = 'clickops.chat@gmail.com';

/** Canonical host. Apex clickops.chat 308-redirects here. */
export const SITE_URL = 'https://www.clickops.chat';

/** Content date for sitemap lastmod and article dates. */
export const SITE_UPDATED = '2026-12-02';

export const BOOK_HREF = '/#contact';

export function absoluteUrl(path: string) {
  if (path.startsWith('http')) return path;
  if (path === '/') return SITE_URL;
  return `${SITE_URL}${path}`;
}

export const FACEBOOK_URL = 'https://web.facebook.com/profile.php?id=61588093962638';

/** Messenger for the ClickOps Facebook page above. */
export const MESSENGER_URL = 'https://m.me/61588093962638';

/**
 * LinkedIn profile URL. Leave this empty to hide the icon.
 * Set it to a full https URL to show LinkedIn in the founder section and footer.
 */
export const LINKEDIN_URL = 'https://www.linkedin.com/in/wai-phyo-lin-clickops/';

export const navLinks = [
  { label: 'Services', href: '/#services' },
  { label: 'Solutions', href: '/#solutions' },
  { label: 'Pricing', href: '/#pricing' },
  { label: 'Work', href: '/#work' },
  { label: 'About', href: '/#founder' },
] as const;
