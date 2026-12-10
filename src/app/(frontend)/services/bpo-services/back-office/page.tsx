import ServicePage from '@/components/frontend/Flow/page/ServicePage';
import { getService } from '@/content/services';

export default function BpoServicesBackOfficePage() {
  return <ServicePage doc={getService('bpo-services/back-office')} />;
}
