export interface Solution {
  index: string;
  title: string;
  description: string;
}

export const solutions: Solution[] = [
  {
    index: '01',
    title: 'Real Estate',
    description:
      'Capture leads, follow up on enquiries, and keep property listings current.',
  },
  {
    index: '02',
    title: 'School',
    description:
      'Run enrolment, parent communication, and the admin work that repeats each term.',
  },
  {
    index: '03',
    title: 'Shop',
    description:
      'Take orders, answer customer questions, and keep inventory matched to what sells.',
  },
  {
    index: '04',
    title: 'Clinic',
    description:
      'Book appointments, answer patient inquiries on Messenger, and send reminders.',
  },
];
