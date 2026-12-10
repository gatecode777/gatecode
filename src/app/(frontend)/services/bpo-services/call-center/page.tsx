import ServicePage from '@/components/frontend/Flow/page/ServicePage';
import { getService } from '@/content/services';

export default function BpoServicesCallCenterPage() {
  return <ServicePage doc={getService('bpo-services/call-center')} />;
}
