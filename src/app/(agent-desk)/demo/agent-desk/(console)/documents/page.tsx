import { demoMeta } from '@/demo/agent-desk/meta';
import { DocumentsScreen } from '@/demo/agent-desk/screens/documents-screen';

export const metadata = demoMeta('Documents');

export default function Page() {
  return <DocumentsScreen />;
}
