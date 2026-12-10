import ServicePage from '@/components/frontend/Flow/page/ServicePage';
import { getService } from '@/content/services';

export default function BpoServicesPage() {
  return <ServicePage doc={getService('bpo-services')} />;
}
