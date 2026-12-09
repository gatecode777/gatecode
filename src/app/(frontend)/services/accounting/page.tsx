import ServicePage from '@/components/frontend/Flow/page/ServicePage';
import { getService } from '@/content/services';

export default function AccountingPage() {
  return <ServicePage doc={getService('accounting')} />;
}
