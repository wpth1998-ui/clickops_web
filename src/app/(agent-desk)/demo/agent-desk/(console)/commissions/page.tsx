import { demoMeta } from '@/demo/agent-desk/meta';
import { CommissionsScreen } from '@/demo/agent-desk/screens/commissions-screen';

export const metadata = demoMeta('Commission');

export default function Page() {
  return <CommissionsScreen />;
}
