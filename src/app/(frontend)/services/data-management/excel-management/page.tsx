import ServicePage from '@/components/frontend/Flow/page/ServicePage';
import { getService } from '@/content/services';

export default function DataManagementExcelManagementPage() {
  return <ServicePage doc={getService('data-management/excel-management')} />;
}
