export interface CaseStudy {
  id: string;
  href: string;
  /** Used in metadata only. Do not render this as a headline or a logo. */
  client: string;
  /** Short label for nav, footer, and breadcrumbs. */
  navLabel: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  problem: string;
  solution: string;
  /**
   * PLACEHOLDER outcome in words. Wai can replace the sentence.
   * Do not add a number, a quote, or a testimonial here.
   */
  outcome: string;
  outcomePlaceholder: true;
  tags: readonly string[];
  /** A solution page this project can point to without inventing a result. */
  relatedSolution: {
    href: string;
    label: string;
    note: string;
  } | null;
}

/**
 * Rendered case studies. Only work we can describe without invented results.
 */
export const caseStudies: CaseStudy[] = [
  {
    id: 'maths-for-you',
    href: '/work/maths-for-you',
    client: 'Maths For You',
    navLabel: 'Course questions',
    title: 'Messenger AI auto-reply system',
    seoTitle: 'Maths For You Messenger replies',
    seoDescription:
      'The old process for course questions on Messenger at Maths For You, and the auto-reply system ClickOps built.',
    problem:
      'Questions about courses arrived on Messenger, and each one needed a person to type a reply.',
    solution:
      'We built a Messenger AI auto-reply system that responds to those questions for the team.',
    outcome: 'Course questions on Messenger get a reply without a person typing each one.',
    outcomePlaceholder: true,
    tags: ['Messenger', 'AI auto-reply'],
    relatedSolution: {
      href: '/solutions/schools',
      label: 'Schools',
      note: 'Course questions are the kind of work described on the Schools page.',
    },
  },
  {
    id: 'light-computer',
    href: '/work/light-computer',
    client: 'Light Computer',
    navLabel: 'Customer questions',
    title: 'AI customer service',
    seoTitle: 'Light Computer customer questions',
    seoDescription:
      'The old process for customer questions at Light Computer, and the AI replies ClickOps built.',
    problem:
      'Customer questions waited until someone on the team was free to answer them in chat.',
    solution:
      'We built an AI customer-service system that answers those questions for the business.',
    outcome: 'Customer questions in chat get a reply without waiting until someone on the team is free.',
    outcomePlaceholder: true,
    tags: ['Customer chat', 'AI replies'],
    relatedSolution: null,
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((study) => study.id === slug);
}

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
