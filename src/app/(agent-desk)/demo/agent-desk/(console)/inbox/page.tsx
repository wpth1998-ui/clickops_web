import { demoMeta } from '@/demo/agent-desk/meta';
import { InboxScreen } from '@/demo/agent-desk/screens/inbox-screen';

export const metadata = demoMeta('Messenger');

export default function Page() {
  return <InboxScreen channel="messenger" />;
}
