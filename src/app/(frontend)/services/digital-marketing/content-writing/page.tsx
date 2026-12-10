import ServicePage from '@/components/frontend/Flow/page/ServicePage';
import { getService } from '@/content/services';

export default function DigitalMarketingContentWritingPage() {
  return <ServicePage doc={getService('digital-marketing/content-writing')} />;
}
