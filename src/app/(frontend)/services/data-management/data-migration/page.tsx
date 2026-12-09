import ServicePage from '@/components/frontend/Flow/page/ServicePage';
import { getService } from '@/content/services';

export default function DataManagementDataMigrationPage() {
  return <ServicePage doc={getService('data-management/data-migration')} />;
}
