import ServicePage from '@/components/frontend/Flow/page/ServicePage';
import { getService } from '@/content/services';

export default function AccountingTaxationPage() {
  return <ServicePage doc={getService('accounting/taxation')} />;
}
