import ServicePage from '@/components/frontend/Flow/page/ServicePage';
import { getService } from '@/content/services';

export default function DigitalMarketingContentMarketingPage() {
  return <ServicePage doc={getService('digital-marketing/content-marketing')} />;
}
