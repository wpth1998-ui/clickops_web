export interface CaseStudy {
  id: string;
  client: string;
  logo: string;
  logoWidth: number;
  logoHeight: number;
  title: string;
  problem: string;
  solution: string;
  /** Set to a public image path to replace the placeholder frame. */
  screenshot: string;
  screenshotAlt: string;
  tags: readonly string[];
}

/**
 * Rendered case studies. Only work we can describe without invented results.
 */
export const caseStudies: CaseStudy[] = [
  {
    id: 'maths-for-you',
    client: 'Maths For You',
    logo: '/clients/maths-for-you.png',
    logoWidth: 258,
    logoHeight: 227,
    title: 'Messenger AI auto-reply system',
    problem:
      'Questions about courses arrived on Messenger, and each one needed a person to type a reply.',
    solution:
      'We built a Messenger AI auto-reply system that responds to those questions for the team.',
    screenshot: '/work/maths-for-you.webp',
    screenshotAlt: 'Maths For You dashboard for courses, FAQs and leads',
    tags: ['Messenger', 'AI auto-reply'],
  },
  {
    id: 'light-computer',
    client: 'Light Computer',
    logo: '/clients/light-computer.jpg',
    logoWidth: 900,
    logoHeight: 600,
    title: 'AI customer service',
    problem:
      'Customer questions waited until someone on the team was free to answer them in chat.',
    solution:
      'We built an AI customer-service system that answers those questions for the business.',
    screenshot: '/work/light-computer.webp',
    screenshotAlt: 'Light Computer dashboard for inquiries and the assistant',
    tags: ['Customer chat', 'AI replies'],
  },
];

/**
 * NOT RENDERED. Do not import this into a page component.
 *
 * Wai: fill a field only when you have a figure or a sentence you are
 * willing to publish. Leave it blank to keep it off the site.
 */
export const caseStudyPlaceholders = {
  'maths-for-you': {
    // TODO(wai): a real number, such as conversations handled. Do not estimate.
    metricLabel: '',
    metricValue: '',
    // TODO(wai): a client quote, and the name and role of the person who said it.
    quote: '',
    quoteAttribution: '',
  },
  'light-computer': {
    // TODO(wai): a real number you can stand behind. Do not estimate.
    metricLabel: '',
    metricValue: '',
    // TODO(wai): a client quote, and the name and role of the person who said it.
    quote: '',
    quoteAttribution: '',
  },
} as const;
