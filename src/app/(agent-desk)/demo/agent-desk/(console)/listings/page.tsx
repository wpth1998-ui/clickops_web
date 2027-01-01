import { demoMeta } from '@/demo/agent-desk/meta';
import { ListingsScreen } from '@/demo/agent-desk/screens/listings-screen';

export const metadata = demoMeta('Listings');

export default function Page() {
  return <ListingsScreen />;
}
