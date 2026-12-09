import ServicePage from '@/components/frontend/Flow/page/ServicePage';
import { getService } from '@/content/services';

export default function DataManagementCrmDataPage() {
  return <ServicePage doc={getService('data-management/crm-data')} />;
}
