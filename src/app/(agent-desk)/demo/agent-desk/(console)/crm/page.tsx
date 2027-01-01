import { demoMeta } from '@/demo/agent-desk/meta';
import { CrmScreen } from '@/demo/agent-desk/screens/crm-screen';

export const metadata = demoMeta('Pipeline');

export default function Page() {
  return <CrmScreen />;
}
