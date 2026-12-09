import ServicePage from '@/components/frontend/Flow/page/ServicePage';
import { getService } from '@/content/services';

export default function DigitalMarketingLeadGenerationPage() {
  return <ServicePage doc={getService('digital-marketing/lead-generation')} />;
}
