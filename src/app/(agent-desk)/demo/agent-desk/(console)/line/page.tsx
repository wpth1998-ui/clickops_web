import { demoMeta } from '@/demo/agent-desk/meta';
import { InboxScreen } from '@/demo/agent-desk/screens/inbox-screen';

export const metadata = demoMeta('LINE OA');

export default function Page() {
  return <InboxScreen channel="line" />;
}
