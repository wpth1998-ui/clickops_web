/**
 * Starting prices in USD. These are estimates, not quotes.
 * Do not add THB, metrics, or guarantees.
 */

export type PricingPlan = {
  id: string;
  name: string;
  label: string;
  summary: string;
  price: string;
  period: string;
  timeline: string;
  included: readonly string[];
  cta: string;
  recommended: boolean;
};

export const pricingPlans: readonly PricingPlan[] = [
  {
    id: 'starter',
    name: 'Starter',
    label: 'Launch',
    summary: 'An easy first project: one workflow, or one landing website.',
    price: '$800',
    period: 'USD',
    timeline: 'Typical timeline: 2–3 weeks',
    included: [
      'One automation workflow, or one landing website',
      'Messenger auto-reply or lead capture',
      'A written scope after the discovery call',
    ],
    cta: 'Book a consultation',
    recommended: false,
  },
  {
    id: 'growth',
    name: 'Growth',
    label: 'Recommended',
    summary:
      'A website, booking or CRM automation, and an admin dashboard as one system. For real estate agencies, schools, clinics, and shops.',
    price: '$2,000',
    period: 'USD',
    timeline: 'Typical timeline: 4–6 weeks',
    included: [
      'A website the team can run',
      'Booking or CRM automation',
      'An admin dashboard for that system',
    ],
    cta: 'Book a consultation',
    recommended: true,
  },
  {
    id: 'custom',
    name: 'Custom',
    label: 'Scale',
    summary: 'A custom web app or mobile app, with more than one integration.',
    price: '$4,000',
    period: 'USD',
    timeline: 'Timeline set on the discovery call',
    included: [
      'A custom web app or mobile app',
      'Several integrations, agreed in the scope',
      'The same discovery call before a final quote',
    ],
    cta: "Let's talk",
    recommended: false,
  },
];

export const monthlyCare = {
  name: 'Monthly Care',
  summary: 'Hosting, monitoring, and small changes after the project is live.',
  price: '$150',
  period: 'USD / month',
  from: 'Starting from',
} as const;
