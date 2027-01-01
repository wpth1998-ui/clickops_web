import { demoMeta } from '@/demo/agent-desk/meta';
import { CalendarScreen } from '@/demo/agent-desk/screens/calendar-screen';

export const metadata = demoMeta('Calendar');

export default function Page() {
  return <CalendarScreen />;
}
