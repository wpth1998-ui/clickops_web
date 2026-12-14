import { demoMeta } from '@/demo/agent-desk/meta';
import { OwnersScreen } from '@/demo/agent-desk/screens/owners-screen';

export const metadata = demoMeta('Owner check');

export default function Page() {
  return <OwnersScreen />;
}
