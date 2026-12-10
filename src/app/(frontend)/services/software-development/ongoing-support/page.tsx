import ServicePage from '@/components/frontend/Flow/page/ServicePage';
import { getService } from '@/content/services';

export default function SoftwareDevelopmentOngoingSupportPage() {
  return <ServicePage doc={getService('software-development/ongoing-support')} />;
}
