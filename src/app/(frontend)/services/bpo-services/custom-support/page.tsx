import ServicePage from '@/components/frontend/Flow/page/ServicePage';
import { getService } from '@/content/services';

export default function BpoServicesCustomSupportPage() {
  return <ServicePage doc={getService('bpo-services/custom-support')} />;
}
