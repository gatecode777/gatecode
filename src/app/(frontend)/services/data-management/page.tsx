import ServicePage from '@/components/frontend/Flow/page/ServicePage';
import { getService } from '@/content/services';

export default function DataManagementPage() {
  return <ServicePage doc={getService('data-management')} />;
}
