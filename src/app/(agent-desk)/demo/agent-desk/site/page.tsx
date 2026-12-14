import { demoMeta } from '@/demo/agent-desk/meta';
import { PublicSite } from '@/demo/agent-desk/screens/public-site';

export const metadata = demoMeta('Public listings');

export default function Page() {
  return <PublicSite />;
}
