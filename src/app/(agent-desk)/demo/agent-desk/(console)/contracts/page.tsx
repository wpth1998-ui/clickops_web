import { demoMeta } from '@/demo/agent-desk/meta';
import { ContractsScreen } from '@/demo/agent-desk/screens/contracts-screen';

export const metadata = demoMeta('Contracts');

export default function Page() {
  return <ContractsScreen />;
}
