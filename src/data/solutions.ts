/**
 * Solution pages.
 *
 * PLACEHOLDER — Wai will replace these sentences with his own.
 * Do not add clients, metrics, or testimonials.
 * Clinic has no case study. Do not invent one.
 * The `placeholder` flags are for editors. They are not rendered.
 */

export interface SolutionPage {
  index: string;
  title: string;
  slug: string;
  href: string;
  description: string;
  placeholder: true;
  seo: {
    title: string;
    description: string;
  };
  h1: string;
  problem: string;
  build: string;
  messenger: string;
  cta: string;
  /** Published work that belongs on this page. Clinic stays null. */
  relatedWork: {
    href: string;
    label: string;
    note: string;
  } | null;
}

export const solutionPages: SolutionPage[] = [
  {
    index: '01',
    title: 'Real Estate',
    slug: 'real-estate',
    href: '/solutions/real-estate',
    description: 'Capture leads, follow up on enquiries, and keep property listings current.',
    placeholder: true,
    seo: {
      title: 'Automation for real estate agencies',
      description:
        'ClickOps builds automation for real estate agencies: enquiry follow-up, current listings, and replies on Messenger. Book a consultation.',
    },
    h1: 'Automation for real estate agencies.',
    problem:
      'Property enquiries arrive one by one, and a listing stays current only if someone remembers to update it.',
    build:
      'We build a workflow that records the enquiry, keeps the follow-up, and matches the listing to the property.',
    messenger:
      'The first reply can go out on Messenger, and the conversation stays with the agency instead of a separate inbox.',
    cta: 'Book a consultation',
    relatedWork: null,
  },
  {
    index: '02',
    title: 'Schools',
    slug: 'schools',
    href: '/solutions/schools',
    description: 'Run enrolment, parent communication, and the admin work that repeats each term.',
    placeholder: true,
    seo: {
      title: 'Automation for schools',
      description:
        'ClickOps builds automation for schools: enrolment, parent questions on Messenger, and the admin that repeats each term. Book a consultation.',
    },
    h1: 'Automation for schools.',
    problem:
      'Enrolment questions and the same term admin land on the office again each week.',
    build:
      'We build the enrolment steps, the parent messages, and the repeating admin into one workflow the office uses.',
    messenger:
      'Parents can ask about enrolment on Messenger and get an answer without a second channel.',
    cta: 'Book a consultation',
    relatedWork: {
      href: '/work/maths-for-you',
      label: 'Course questions on Messenger',
      note: 'A published note about answering course questions on Messenger.',
    },
  },
  {
    index: '03',
    title: 'Shops',
    slug: 'shops',
    href: '/solutions/shops',
    description: 'Take orders, answer customer questions, and keep inventory matched to what sells.',
    placeholder: true,
    seo: {
      title: 'Automation for shops',
      description:
        'ClickOps builds automation for shops: orders, customer questions on Messenger, and inventory matched to what sells. Book a consultation.',
    },
    h1: 'Automation for shops.',
    problem:
      'Orders and product questions arrive while someone is already with a customer.',
    build:
      'We build order taking, replies to product questions, and a stock list that matches what the shop sells.',
    messenger:
      'Those questions can be answered on Messenger without stopping the sale at the counter.',
    cta: 'Book a consultation',
    relatedWork: null,
  },
  {
    index: '04',
    title: 'Clinics',
    slug: 'clinics',
    href: '/solutions/clinics',
    description: 'Book appointments, answer patient inquiries on Messenger, and send reminders.',
    placeholder: true,
    seo: {
      title: 'Automation for clinics',
      description:
        'ClickOps builds automation for clinics: appointment booking, patient inquiries on Messenger, and reminders. Book a consultation.',
    },
    h1: 'Automation for clinics.',
    problem:
      'Appointment requests and patient questions wait until the front desk is free.',
    build:
      'We build appointment booking, a reply to the inquiry, and a reminder before the visit.',
    messenger:
      'Patient inquiries can be answered on Messenger, then confirmed as a time.',
    cta: 'Book a consultation',
    relatedWork: null,
  },
];

export function getSolutionPage(slug: string) {
  return solutionPages.find((page) => page.slug === slug);
}
