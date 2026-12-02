export interface ProcessStage {
  index: string;
  title: string;
  description: string;
  youGet: string;
}

export const processStages: ProcessStage[] = [
  {
    index: '01',
    title: 'Discover',
    description:
      'We learn the work, the tools, and what a useful first version is.',
    youGet: 'A written scope',
  },
  {
    index: '02',
    title: 'Build',
    description:
      'We design and build the automation, site, or app, and review it with you while changes are still easy.',
    youGet: 'A working first version',
  },
  {
    index: '03',
    title: 'Launch',
    description:
      'We put it into daily use and show the people who will run it.',
    youGet: 'Live, with the team shown how to run it',
  },
  {
    index: '04',
    title: 'Support',
    description:
      'We stay available for fixes, content changes, and the next improvement.',
    youGet: 'Fixes and the next improvement',
  },
];
