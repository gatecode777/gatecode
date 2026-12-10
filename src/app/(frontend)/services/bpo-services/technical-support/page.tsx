import ServicePage from '@/components/frontend/Flow/page/ServicePage';
import { getService } from '@/content/services';

export default function BpoServicesTechnicalSupportPage() {
  return <ServicePage doc={getService('bpo-services/technical-support')} />;
}
