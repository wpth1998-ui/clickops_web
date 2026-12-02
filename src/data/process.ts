/**
 * PLACEHOLDER durations are intentionally omitted.
 * Wai can add real week counts later. Do not invent them.
 */
export interface ProcessStage {
  index: string;
  title: string;
  description: string;
  youGet: string;
}

export const processStages: ProcessStage[] = [
  {
    index: '01',
    title: 'Discovery',
    description: 'We look at how the team handles the work now, on a real afternoon.',
    youGet: 'A written scope',
  },
  {
    index: '02',
    title: 'Pilot',
    description: 'We build one workflow and use it with you before anything else is added.',
    youGet: 'One workflow in daily use',
  },
  {
    index: '03',
    title: 'Production',
    description: 'We leave that workflow running, and stay for the fixes that show up.',
    youGet: 'The system your team keeps',
  },
];
