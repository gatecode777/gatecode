import ServicePage from '@/components/frontend/Flow/page/ServicePage';
import { getService } from '@/content/services';

export default function SoftwareDevelopmentSystemIntegrationPage() {
  return <ServicePage doc={getService('software-development/system-integration')} />;
}
