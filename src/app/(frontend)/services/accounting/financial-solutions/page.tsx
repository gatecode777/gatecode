import ServicePage from '@/components/frontend/Flow/page/ServicePage';
import { getService } from '@/content/services';

export default function AccountingFinancialSolutionsPage() {
  return <ServicePage doc={getService('accounting/financial-solutions')} />;
}
