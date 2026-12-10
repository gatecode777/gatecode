import ServicePage from '@/components/frontend/Flow/page/ServicePage';
import { getService } from '@/content/services';

export default function DataManagementDataProcessingPage() {
  return <ServicePage doc={getService('data-management/data-processing')} />;
}
