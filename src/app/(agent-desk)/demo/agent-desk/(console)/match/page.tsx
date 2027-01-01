import { demoMeta } from '@/demo/agent-desk/meta';
import { MatchScreen } from '@/demo/agent-desk/screens/match-screen';

export const metadata = demoMeta('Auto-match');

export default function Page() {
  return <MatchScreen />;
}
