import ServicePage from '@/components/frontend/Flow/page/ServicePage';
import { getService } from '@/content/services';

export default function DigitalMarketingBrandStrategyPage() {
  return <ServicePage doc={getService('digital-marketing/brand-strategy')} />;
}
