export interface Service {
  index: string;
  title: string;
  problem: string;
  outcome: string;
}

export const services: Service[] = [
  {
    index: '01',
    title: 'Business Automation',
    problem:
      'The same customer questions, handoffs, and records are still done by hand.',
    outcome:
      'We connect the tools you already use so routine replies and records move without someone copying them.',
  },
  {
    index: '02',
    title: 'Web Development',
    problem:
      'The website, or the tools behind it, does not match how the business sells and operates.',
    outcome:
      'We design and build a site or web app that customers can use and your team can actually run.',
  },
  {
    index: '03',
    title: 'App Development',
    problem:
      'A job your staff or customers repeat still lives in chat threads and spreadsheets.',
    outcome:
      'We build a focused app for that job, on the phones and computers people already have.',
  },
];
