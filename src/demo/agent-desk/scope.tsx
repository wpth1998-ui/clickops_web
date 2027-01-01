'use client';

import { byAgent } from './logic';
import { CONTRACTS, THREADS } from './seed';
import { useDeskState } from './store';

export function useScope() {
  const state = useDeskState();
  const { assignee } = state;
  return {
    state,
    leads: byAgent(state.leads, assignee),
    listings: byAgent(state.listings, assignee),
    appointments: byAgent(state.appointments, assignee),
    ownerChecks: byAgent(state.ownerChecks, assignee),
    contracts: byAgent(CONTRACTS, assignee),
    threads: byAgent(THREADS, assignee),
    commissions: state.commissions.filter(
      (item) => assignee === 'all' || item.agentId === assignee || item.coAgentId === assignee,
    ),
  };
}
