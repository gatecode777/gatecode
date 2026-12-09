import ServicePage from '@/components/frontend/Flow/page/ServicePage';
import { getService } from '@/content/services';

export default function DataManagementDocumentDigitizationPage() {
  return <ServicePage doc={getService('data-management/document-digitization')} />;
}
