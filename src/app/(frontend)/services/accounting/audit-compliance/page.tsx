import ServicePage from '@/components/frontend/Flow/page/ServicePage';
import { getService } from '@/content/services';

export default function AccountingAuditCompliancePage() {
  return <ServicePage doc={getService('accounting/audit-compliance')} />;
}
