import { demoMeta } from '@/demo/agent-desk/meta';
import { FaqScreen } from '@/demo/agent-desk/screens/faq-screen';

export const metadata = demoMeta('FAQ');

export default function Page() {
  return <FaqScreen />;
}
