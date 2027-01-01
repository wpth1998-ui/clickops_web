import { demoMeta } from '@/demo/agent-desk/meta';
import { ReportScreen } from '@/demo/agent-desk/screens/report-screen';

export const metadata = demoMeta('Weekly report');

export default function Page() {
  return <ReportScreen />;
}
