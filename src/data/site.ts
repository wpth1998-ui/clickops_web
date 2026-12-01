/** Public contact details. Messenger is the secondary CTA. */
export const CONTACT_EMAIL = 'clickops.chat@gmail.com';

/**
 * Facebook Page username is not published on clickops.chat.
 * The domain is used as the m.me slug. Replace this string, or set
 * NEXT_PUBLIC_MESSENGER_URL, if the Page username is different.
 */
export const MESSENGER_URL =
  process.env.NEXT_PUBLIC_MESSENGER_URL?.trim() || 'https://m.me/clickops.chat';

export const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#work' },
  { label: 'Process', href: '#process' },
] as const;
